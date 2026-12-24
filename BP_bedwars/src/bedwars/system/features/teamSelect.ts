// *-*-*-*-*-*-* 起床战争游戏前选队 *-*-*-*-*-*-*
// 控制玩家在游戏前能否自主选队，及其 UI 设计、数据存储。

import * as lib from "../../lib";
import { world, type Entity, type Player } from "@minecraft/server";
import { GameStage, TeamType, informPlayer, warnPlayer } from "../common";
import type { BedwarsGame } from "../game";
import { OptOutSpectateState } from "./optOutSpectate";

// #region 常量定义

/** 选队 NPC 的生成位置。 */
const npcLocation = { x: 4, y: 120, z: 0 };

/** 选队 NPC 的实体动态属性名，值为`true`时代表该实体为选队 NPC。 */
const npcDynamicProperty = "bedwars:playerTeamSelect";

/** 选队物品 ID 的公共前缀。 */
const teamSelectItemPrefix = "bedwars:select_team_";

/** 随机分配队伍物品的 ID，对应选择「无队伍」。 */
const randomTeamItem = "bedwars:select_team_none";

/** 上一局的选队数据，键名为队伍，值为选择的玩家 ID。
 * @remarks 仅在内存中保存，世界重载后将直接丢弃。
 */
const previousTeamSelectData: Map<TeamType, string[]> = new Map();

/** 各个队伍对应的颜色代码。
 * @deprecated // [TODO Later] 之后需要放到语言文件中。
 */
const teamColors: Record<TeamType, string> = {
    [TeamType.Red]: "§c",
    [TeamType.Blue]: "§9",
    [TeamType.Yellow]: "§e",
    [TeamType.Green]: "§a",
    [TeamType.White]: "§f",
    [TeamType.Cyan]: "§3",
    [TeamType.Pink]: "§d",
    [TeamType.Gray]: "§7",
    [TeamType.Orange]: "§6",
    [TeamType.Brown]: "§n",
    [TeamType.Purple]: "§5",
};

/** 各个队伍对应的名称。
 * @deprecated // [TODO Later] 之后需要放到语言文件中。
 */
const teamNames: Record<TeamType, string> = {
    [TeamType.Red]: "红",
    [TeamType.Blue]: "蓝",
    [TeamType.Yellow]: "黄",
    [TeamType.Green]: "绿",
    [TeamType.White]: "白",
    [TeamType.Cyan]: "青",
    [TeamType.Pink]: "粉",
    [TeamType.Gray]: "灰",
    [TeamType.Orange]: "橙",
    [TeamType.Brown]: "棕",
    [TeamType.Purple]: "紫",
};

// #endregion

// #region 类型定义

/** 一个队伍的选队信息。 */
interface TeamSelectData {
    /** 队伍 ID。 */
    team: TeamType;

    /** 物品 ID。 */
    icon: string;

    /** 当前选择该队伍的玩家。 */
    players: Player[];

    /** 当前选择该队伍的玩家数。
     * @remarks 该参数影响物品堆叠数，有多少玩家选择了该队伍，该物品堆叠就有多少物品。特别地，0 人选择该队伍时应显示 1 个物品。
     */
    playerAmount: number;

    /** 该队伍允许的最大玩家数。 */
    maxPlayerAmount: number;

    /** 该队伍是否已满。 */
    isFull: boolean;
}

// #endregion

// #region 自主选队管理器

/** 代表一个玩家自主选队管理器，用于管理游戏前选队的各项事宜。
 * 如果开启玩家自主选队，则会在大厅创建一个 NPC，玩家可以与 NPC 交互并在该 UI 内拿取物品以选择队伍。
 */
export class TeamSelectManager {
    constructor(game: BedwarsGame) {
        this.game = game;

        // 读取保存的选队设置
        this.isEnabled = (world.getDynamicProperty("bedwars:playerTeamSelectEnabled") as boolean | undefined) ?? false;
        this.savePreviousGame = (world.getDynamicProperty("bedwars:playerTeamSelectSavePreviousGame") as boolean | undefined) ?? false;

        // 开启保存上一局选队时，恢复上一局保存的选队数据
        if (this.savePreviousGame) this.loadData();
    }

    /** 此管理器使用的起床战争游戏。 */
    readonly game: BedwarsGame;

    // #region 设置

    /** 是否启用玩家自主选队。 */
    isEnabled: boolean = false;

    /** 是否保存上一局的玩家自主选队信息。 */
    savePreviousGame: boolean = false;

    /** 对玩家展示管理员设置 UI，可调控自主选队设置。 */
    async showAdminSettings(player: Player, back: () => void) {
        // [TODO Later] 之后需要放到语言文件中。
        const form = new lib.CustomForm(player, "玩家自主选队设置", "modal");
        form.header("玩家自主选队设置")
            .label("控制地图是否允许玩家在开始游戏前自主选择队伍。")
            .divider()
            .toggle("启用玩家自主选队", value => (this.isEnabled = value), {
                default: this.isEnabled,
                tooltip: `开始游戏前是否允许玩家自主选择队伍。开启后，会在等待大厅创建一个选队 NPC，玩家可从中选择队伍。当前值：§a${this.isEnabled}`,
            })
            .toggle("保存上一局选队", value => (this.savePreviousGame = value), {
                default: this.savePreviousGame,
                tooltip: `是否保存上一局中玩家的自主选队信息。开启后，新一局开始前玩家仍保留上一局选择的队伍。当前值：§a${this.savePreviousGame}`,
            })
            .toggle(
                "恢复默认设置",
                value => {
                    if (value) {
                        this.isEnabled = false;
                        this.savePreviousGame = false;
                    }
                },
                { tooltip: "将上述选项设置为我们预设的默认设置。", default: false },
            );

        const reason = await form.show();

        if (reason === lib.ScreenClosedReason.ServerClosed) {
            // 保存设置到世界动态属性
            world.setDynamicProperty("bedwars:playerTeamSelectEnabled", this.isEnabled);
            world.setDynamicProperty("bedwars:playerTeamSelectSavePreviousGame", this.savePreviousGame);

            // 同步保存的选队数据（未开启保存上一局选队时会清除已保存的数据）
            this.saveData();

            // 根据是否启用自主选队，创建或移除选队 NPC
            const isGaming = this.game.gameStage === GameStage.GamingStage || this.game.gameStage === GameStage.GameOverStage;
            if (this.isEnabled && !isGaming) {
                this.setNpc();
                this.runNpc();
                this.updateNpcItems();
            } else if (!this.isEnabled) {
                this.removeNpc();
            }
        }
        if (reason !== lib.ScreenClosedReason.UserBusy) back();
    }

    // #endregion

    // #region 选队数据管理

    /** 游戏前玩家自主选队数据，键名为队伍，值为选择的玩家。 */
    private data: Map<TeamType, Player[]> = new Map();

    /** 设置玩家的自主选队数据。
     * @param team 若不指定，则移除玩家的自主选队数据。
     */
    setPlayer(player: Player, team?: TeamType) {
        // 将玩家从所有队伍中移除
        this.data.forEach((players, currentTeam) => {
            this.data.set(
                currentTeam,
                players.filter(currentPlayer => !lib.EntityUtils.isSame(currentPlayer, player)),
            );
        });
        // 若指定了队伍，则将玩家加入该队伍
        if (team !== undefined) this.data.get(team)?.push(player);
        // 保存选队数据并更新设置 UI
        this.saveData();
        this.updateNpcItems();
    }

    /** 获取玩家的自主选队。 */
    getPlayer(player: Player): TeamType | undefined {
        const found = [...this.data.entries()].find(([, players]) =>
            players.some(currentPlayer => lib.EntityUtils.isSame(currentPlayer, player)),
        );
        return found?.[0];
    }

    /** 设置自主选队的可用队伍。若设置的新队伍与原队伍重合，则保留原数据。 */
    setTeam(teams: TeamType[]) {
        /** 新的选队数据，仅保留新队伍中已存在的旧数据。 */
        const newData = new Map<TeamType, Player[]>();
        teams.forEach(team => newData.set(team, this.data.get(team) ?? []));
        this.data = newData;
        // 保存选队数据并更新设置 UI
        this.saveData();
        this.updateNpcItems();
    }

    /** 获取有玩家选择的队伍的自主选队数据。 */
    getTeam(): Map<TeamType, Player[]> {
        /** 全部有玩家选择的队伍的选队数据 */
        const result = new Map<TeamType, Player[]>();
        this.data.forEach((players, team) => {
            if (players.length > 0) result.set(team, players);
        });
        return result;
    }

    /** 将游戏前玩家自主选队数据中所有玩家清空，保留可用队伍。 */
    clearAll() {
        [...this.data.keys()].forEach(team => this.data.set(team, []));
        this.saveData();
    }

    /** 将当前选队数据同步到上一局的选队数据。
     * @remarks 未开启保存上一局选队时，改为清空上一局的选队数据。
     */
    private saveData() {
        previousTeamSelectData.clear();
        if (!this.savePreviousGame) return;
        /** 仅保存队伍与玩家 ID，玩家实体本身无法被序列化。 */
        this.data.forEach((players, team) =>
            previousTeamSelectData.set(
                team,
                players.map(player => player.id),
            ),
        );
    }

    /** 从上一局的选队数据中还原选队数据，并还原为当前在线的玩家实体。
     * @remarks 已不在线的玩家会被忽略。
     */
    private loadData() {
        /** 当前世界中的全部在线玩家。 */
        const onlinePlayers = world.getAllPlayers();
        previousTeamSelectData.forEach((playerIds, team) => {
            this.data.set(
                team,
                playerIds
                    .map(playerId => onlinePlayers.find(player => player.id === playerId))
                    .filter((player): player is Player => player !== undefined),
            );
        });
    }

    // #endregion

    // #region UI

    /** 自主选队 UI 的类型。
     * @remarks 目前只能使用`npc`，未来可能会增加基于 OreUI 的数据驱动 UI（`ddui`）。
     * @remarks 在虚拟容器正式开放后，可能会开放基于虚拟容器的物品栏 UI（`virtualContainer`）。
     */
    type: "npc" = "npc";

    /** 当前可使用的选队 NPC。 */
    private npc: Entity | undefined;

    /** 生成选队 NPC。
     * @remarks 请同时执行`runNpc`方法以执行主程序。
     */
    setNpc() {
        // [TODO Later] 暂时使用 bedwars:trader 作为 NPC 实体类型，之后会独立出新的实体类型，所以请不要彻底删除此段代码

        // 已有有效的选队 NPC 时，不再重复生成
        if (this.npc?.isValid) return;
        try {
            // 可能会因为初加载而报错，所以检查到报错直接终止程序
            const npc =
                lib.EntityUtils.getNearby("bedwars:trader", npcLocation, 1)[0] ??
                lib.EntityUtils.add("bedwars:trader", lib.Vector3Utils.center(npcLocation), "overworld", {
                    spawnEvent: `skin_${lib.JSUtils.number.randomInt(0, 30)}`,
                });
            npc.nameTag = "§b选择队伍";
            // 为 NPC 安排动态属性以标记其为选队 NPC
            npc.setDynamicProperty(npcDynamicProperty, true);
            this.npc = npc;
        } catch {
            return;
        }
    }

    /** 移除 NPC。 */
    removeNpc() {
        // [TODO Later] 移除全部带有 bedwars:playerTeamSelect 实体动态属性的 NPC。之后独立新的实体类型的时候，该函数也要同步修改，所以请不要彻底删除此段代码
        lib.EntityUtils.get()
            .filter(entity => entity.getDynamicProperty(npcDynamicProperty) === true)
            .forEach(npc => npc.remove());
        this.npc = undefined;
    }

    /** 更新 NPC 的物品。
     * @remarks 当玩家取走了 NPC 的物品、玩家退出等情况时，都需要更新 NPC 的物品栏。
     */
    private updateNpcItems() {
        const npc = this.npc;
        if (!npc) return;

        // 清除原物品
        const container = npc.getComponent("inventory")?.container;
        if (!container) return;
        container.clearAll();

        // 设置每个队伍对应的物品
        const teamSelectData = this.getTeamSelectData();
        // 没有任何可用队伍时，不显示任何物品
        if (teamSelectData.length === 0) return;
        teamSelectData.forEach((selectData, index) => {
            const teamColor = teamColors[selectData.team];
            const teamName = teamNames[selectData.team];
            const lore = [
                // [TODO Later] 之后需要放到语言文件中。
                `§r`,
                `§r§7将此物品放入物品栏以选择${teamColor}${teamName}队§7。`,
                `§r`,
                `§r§7当前选择该队伍的玩家: §a(${selectData.playerAmount}/${selectData.maxPlayerAmount})`,
            ];
            if (selectData.playerAmount === 0) lore.push(`§r§7无玩家`);
            else selectData.players.forEach(player => lore.push(`§r§7- ${teamColor}${player.name}`));
            lib.ItemUtils.setItem(npc, lib.InventoryType.Inventory, index, selectData.icon, {
                amount: selectData.playerAmount || 1,
                lore,
            });
        });

        // 设置随机分配队伍物品
        // [TODO Later] 之后需要放到语言文件中。
        lib.ItemUtils.setItem(npc, lib.InventoryType.Inventory, teamSelectData.length, randomTeamItem, {
            amount: 1,
            lore: [`§r`, `§r§7将此物品放入物品栏以选择随机队伍。`],
            name: "§r§l随机分配队伍",
        });
    }

    /** 运行 NPC 模式的自主选队的主程序。
     * @remarks 在取消订阅所有事件后必须重新调用本方法。
     */
    runNpc() {
        // 玩家从选队 NPC 的物品栏中拿取物品时触发
        lib.gameSystem.subscribeEvent("teamSelectContainerItemChange", lib.customEvents.entityContainerItemChange, event => {
            // 如果当前没有 NPC，或打开的不是当前选队 NPC 的容器，终止运行
            const npc = this.npc;
            if (!npc || event.owner.id !== npc.id) return;

            // 若变化后的物品仍与当前应显示的物品一致，则说明是刷新 NPC 物品引起的变化，终止判断
            const teamSelectData = this.getTeamSelectData();
            if (event.slot < teamSelectData.length) {
                const selectData = teamSelectData[event.slot];
                if (
                    event.itemStack &&
                    lib.ItemUtils.match(event.itemStack, {
                        includeTypeId: [selectData.icon],
                        amount: selectData.playerAmount || 1,
                    })
                )
                    return;
            } else if (event.slot === teamSelectData.length) {
                if (event.itemStack && lib.ItemUtils.match(event.itemStack, { includeTypeId: [randomTeamItem], amount: 1 })) return;
            }

            // 刷新 NPC 物品栏
            this.updateNpcItems();

            // 如果无法获取玩家，或玩家变动的物品，则终止运行
            const player = event.player;
            if (!player) return;
            const iconItem = event.beforeItemStack;
            if (!iconItem) return;

            // 清除玩家物品栏与光标中的选队物品，并清除掉落出的选队物品
            player.runCommand(`clear @s ${iconItem.typeId}`);
            lib.ItemUtils.removeEntity(iconItem.typeId);
            this.handlePlayerSelect(player, teamSelectData, this.getTeamByIcon(iconItem.typeId));
        });

        // 玩家离开事件：玩家退出游戏后移除其选队数据
        lib.gameSystem.subscribeEvent("teamSelectPlayerLeave", world.afterEvents.playerLeave, event => {
            let changed = false;
            this.data.forEach((players, team) => {
                const remainingPlayers = players.filter(player => player.id !== event.playerId);
                if (remainingPlayers.length !== players.length) {
                    this.data.set(team, remainingPlayers);
                    changed = true;
                }
            });
            if (changed) {
                this.saveData();
                this.updateNpcItems();
            }
        });
    }

    /** 根据选队物品的 ID 获取对应的队伍。
     * @returns 若为随机分配队伍物品，则返回`undefined`。
     */
    private getTeamByIcon(icon: string): TeamType | undefined {
        if (!icon.startsWith(teamSelectItemPrefix)) return undefined;
        const team = icon.slice(teamSelectItemPrefix.length) as TeamType;
        return this.data.has(team) ? team : undefined;
    }

    /** 在游戏开始前，获取全部将加入进游戏的玩家。 */
    private getPlayersBeforeGame(): Player[] {
        return lib.PlayerUtils.getAll().filter(player => this.game.optOutSpectateManager.get(player) === OptOutSpectateState.None);
    }

    /** 计算每个队伍的选队信息。 */
    private getTeamSelectData(): TeamSelectData[] {
        /** 队伍数。 */
        const teamCount = this.data.size;
        if (teamCount === 0) return [];

        /** 全部可参与选队的玩家数。 */
        const playerCount = this.getPlayersBeforeGame().length;

        /** 设置的最大允许玩家人数。 */
        const maxPlayerSettings = this.game.settings.waiting.maxPlayerCount;

        /** 游戏内的总玩家人数，如果玩家人数大于设置的最大允许玩家人数，则使用设置值，否则使用玩家值。 */
        const maxPlayerCountInGame = playerCount > maxPlayerSettings ? maxPlayerSettings : playerCount;

        /** 每队允许的最少玩家数。 */
        const minPlayerPerTeam = Math.floor(maxPlayerCountInGame / teamCount);

        /** 每队允许的最多玩家数。 */
        const maxPlayerPerTeam = Math.ceil(maxPlayerCountInGame / teamCount);

        /** 能够拥有最多玩家数的队伍数，如果所有队伍都允许拥有最大玩家数目，则返回队伍数。 */
        const teamCountCouldHaveMaxPlayer = maxPlayerCountInGame % teamCount || teamCount;

        /** 拥有最大玩家数的队伍数。 */
        const teamCountHaveMaxPlayer = [...this.data.values()].filter(
            selectedPlayers => selectedPlayers.length === maxPlayerPerTeam,
        ).length;

        return [...this.data.entries()].map(([team, selectedPlayers]) => {
            // 如果所有队伍都允许拥有最大玩家数目且该队伍尚未达到最大数目，则允许的最少玩家数；否则允许的最大玩家数
            const maxPlayerAmount =
                teamCountHaveMaxPlayer == teamCountCouldHaveMaxPlayer && selectedPlayers.length != maxPlayerPerTeam
                    ? minPlayerPerTeam
                    : maxPlayerPerTeam;
            return {
                team,
                icon: `bedwars:select_team_${team}`,
                players: selectedPlayers,
                playerAmount: selectedPlayers.length,
                maxPlayerAmount,
                isFull: selectedPlayers.length >= maxPlayerAmount,
            };
        });
    }

    /** 处理玩家取走 NPC 物品后的选队逻辑。 */
    private handlePlayerSelect(player: Player, teamSelectData: TeamSelectData[], targetTeam?: TeamType) {
        // 如果玩家开启了主动旁观，阻止之
        if (this.game.optOutSpectateManager.get(player) !== OptOutSpectateState.None) {
            warnPlayer(player, "§c你不能在开启旁观模式的情况下选队！");
            return;
        }

        /** 玩家将要选择的队伍信息。 */
        const targetTeamItem =
            targetTeam === undefined ? undefined : teamSelectData.find(selectData => selectData.team === targetTeam);

        /** 玩家当前选择的队伍信息。 */
        const selectedTeamItem = teamSelectData.find(selectData =>
            selectData.players.some(selectedPlayer => lib.EntityUtils.isSame(selectedPlayer, player)),
        );

        // 如果要选择的队伍为随机分队，则移除玩家已有的选择并终止程序
        if (targetTeam === undefined || targetTeamItem === undefined) {
            this.setPlayer(player);
            informPlayer(player, { translate: "message.selectTeam.successClearTeam" });
            return;
        }

        // 如果要选择的队伍为自己已选择过的队伍，阻止选择并终止程序
        if (targetTeamItem.team === selectedTeamItem?.team) {
            warnPlayer(player, { translate: "message.selectTeam.sameTeam" });
            return;
        }

        // 如果要选择的队伍已满，则继续判断……
        if (targetTeamItem.isFull) {
            // 如果玩家此时仍未选队，阻止其选择已满队伍并终止程序
            // 例：未选队的玩家选择3/3 3/3 2/2 1/2，其只能选择 1/2 的队伍
            if (!selectedTeamItem) {
                warnPlayer(player, { translate: "message.selectTeam.teamIsFull", with: [teamNames[targetTeamItem.team]] });
                return;
            }

            // 如果玩家已选择的队伍未满，阻止其选择已满队伍并终止程序
            if (!selectedTeamItem.isFull) {
                warnPlayer(player, { translate: "message.selectTeam.teamIsFull", with: [teamNames[targetTeamItem.team]] });
                return;
            }

            // 如果玩家已经选择的队伍的人数要小于等于将要选择的队伍，阻止其选择队伍并终止程序
            // 例：
            // - 选择3/3的玩家选择3/3 3/3 2/2 1/2，其可以选择 2/2 和 1/2 的队伍
            // - 选择2/2的玩家选择3/3 3/3 2/2 1/2，其只能选择 1/2 的队伍，不能选择 3/3
            if (selectedTeamItem.maxPlayerAmount <= targetTeamItem.maxPlayerAmount) {
                warnPlayer(player, { translate: "message.selectTeam.teamIsFull", with: [teamNames[targetTeamItem.team]] });
                return;
            }
        }

        // 为玩家选择队伍
        this.setPlayer(player, targetTeamItem.team);
        informPlayer(player, { translate: "message.selectTeam.success", with: [teamNames[targetTeamItem.team]] });
    }

    // #endregion
}

// #endregion
