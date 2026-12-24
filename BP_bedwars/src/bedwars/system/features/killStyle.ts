// *-*-*-*-*-*-* 击杀样式 *-*-*-*-*-*-*
// 定义击杀样式，并储存一个玩家的击杀样式管理器。

import { world, type Player, type RawMessage } from "@minecraft/server";
import * as lib from "../../lib";
import type { BedwarsPlayer, BedwarsTeam } from "../../main";
import { killStyles } from "../../registry/killStyle";
import { informPlayer, DeathType } from "../common";
import { TeamType } from "../common";
import type { BedwarsGame } from "../game";

// #region 类型定义

/** 代表击杀样式的数据。 */
export interface KillStyleData {
    /** 击杀样式的 ID。 */
    id: string;

    /** 击杀样式的名称，应指定为语言文件键名。 */
    name: string;
}

/** 默认的击杀样式，为注册表中的第一项。 */
export const defaultKillStyle: KillStyleData = killStyles[0];

// #endregion

// #region 击杀样式

/** 代表一种击杀样式。 */
export class KillStyle {
    constructor(data: KillStyleData) {
        this.id = data.id;
        this.name = data.name;
    }

    /** 击杀样式的 ID。 */
    readonly id: string;

    /** 击杀样式的语言文件键名。 */
    readonly name: string;

    // #region - 击杀玩家的消息

    /** 获取击杀玩家的消息。 */
    getKillPlayerMessage(killerName: string, victimName: string, deathType: DeathType, hasBed = true): RawMessage | RawMessage[] {
        const killMessage: RawMessage = { translate: `message.kill.${deathType}.${this.id}`, with: [victimName, killerName] };
        // 被击杀的队伍已经没有床时，本次击杀为最终击杀
        if (!hasBed) return [killMessage, { translate: "message.finalKill" }];
        return killMessage;
    }

    /** 显示击杀玩家的消息。 */
    showKillPlayerMessage(killer: BedwarsPlayer, victim: BedwarsPlayer, deathType: DeathType): void {
        world.sendMessage(this.getKillPlayerMessage(killer.player.nameTag, victim.player.nameTag, deathType, victim.team?.bedIsExist));
    }

    // #endregion

    // #region - 破坏床的消息

    /** 获取破坏床的消息。
     * @param isSelfBed 是否为该队伍自己的床，如果是的话则返回「你的床 XXX」而非「X 队的床 XXX」。
     */
    getBedDestroyMessage(breakerName: string, team: TeamType, isSelfBed = false): RawMessage {
        if (isSelfBed)
            return {
                translate: `message.bedDestroyed.${this.id}`,
                with: { rawtext: [{ translate: "message.selfBed" }, { text: breakerName }] },
            };
        return {
            translate: `message.bedDestroyed.${this.id}`,
            with: {
                rawtext: [
                    { translate: "message.otherBed", with: { rawtext: [{ translate: `team.${team}` }] } },
                    { text: breakerName },
                ],
            },
        };
    }

    /** 显示破坏床的消息。 */
    showBedDestroyMessage(breaker: BedwarsPlayer, team: BedwarsTeam): void {
        // 对于被破坏床的队伍：提示标题，播放凋灵死亡音效，并显示自己的床被破坏的消息
        team.players.forEach(playerData => {
            const player = playerData.player;
            if (!player.isValid) return;
            lib.PlayerUtils.notify(player, {
                title: { translate: "title.bedDestroyed" },
                subtitle: { translate: "subtitle.bedDestroyed" },
                sound: "mob.wither.death",
                message: ["\n", this.getBedDestroyMessage(breaker.player.nameTag, team.id, true), "\n "],
            });
        });

        // 对于其他队伍和旁观玩家：播放末影龙音效（末影龙的音量很大，因此提高 12 格），并显示其他队伍的床被破坏的消息
        breaker.system.mode.map.getAllPlayerData({ excludeTeams: [team.id] }).forEach(playerData => {
            const player = playerData.player;
            if (!player.isValid) return;
            lib.PlayerUtils.notify(player, {
                sound: "mob.enderdragon.growl",
                soundOptions: { location: lib.Vector3Utils.add(player.location, 0, 12, 0) },
                message: ["\n", this.getBedDestroyMessage(breaker.player.nameTag, team.id), "\n "],
            });
        });
    }

    // #endregion
}

// #endregion

// #region 击杀样式管理器

/** 代表一个起床战争的击杀样式管理器。 */
export class KillStyleManager {
    constructor(game: BedwarsGame) {
        this.game = game;

        // 读取保存的击杀样式设置
        this.isEnabled = (world.getDynamicProperty("bedwars:killStyleEnabled") as boolean | undefined) ?? true;
        this.randomKillStyle = (world.getDynamicProperty("bedwars:killStyleRandom") as boolean | undefined) ?? false;
    }

    /** 此管理器使用的起床战争游戏。 */
    readonly game: BedwarsGame;

    // #region - 设置

    /** 是否启用击杀样式。
     * - 如果启用，玩家可以在开始游戏前获得一个物品以调整自己的击杀样式。
     * - 如果禁用，所有玩家都将使用默认击杀样式。
     */
    isEnabled: boolean = true;

    /** 是否在每局随机玩家的击杀样式。启用后，玩家不再能在开始游戏前设置自己的击杀样式。 */
    randomKillStyle: boolean = false;

    /** 对玩家展示管理员设置 UI，可调控击杀样式设置。 */
    async showAdminSettings(player: Player, back: () => void) {
        const form = new lib.CustomForm(player, "击杀样式设置", "modal");
        form.header("击杀样式设置")
            .label("控制玩家在击杀玩家和破坏床后的设置。")
            .divider()
            .toggle("启用击杀样式", value => (this.isEnabled = value), {
                default: this.isEnabled,
                tooltip: `启用后，在击杀玩家、破坏床后能够使用不同的击杀样式。玩家能够在开始游戏前获得一个物品以调整自己的击杀样式。当前值：§a${this.isEnabled}`,
            })
            .toggle("随机击杀样式", value => (this.randomKillStyle = value), {
                default: this.randomKillStyle,
                tooltip: `启用后，每局将为所有玩家随机分配击杀样式，玩家不再能在开始游戏前设置自己的击杀样式。当前值：§a${this.randomKillStyle}`,
            })
            .toggle(
                "恢复默认设置",
                value => {
                    if (value) {
                        this.isEnabled = true;
                        this.randomKillStyle = false;
                    }
                },
                { tooltip: "将上述选项设置为我们预设的默认设置。", default: false },
            );

        const reason = await form.show();

        if (reason === lib.ScreenClosedReason.ServerClosed) {
            // 保存设置到世界动态属性
            world.setDynamicProperty("bedwars:killStyleEnabled", this.isEnabled);
            world.setDynamicProperty("bedwars:killStyleRandom", this.randomKillStyle);
            // 关闭击杀样式或启用随机样式后，收回玩家手中的样式物品
            if (!this.isEnabled || this.randomKillStyle) {
                lib.ItemUtils.removeItem(player, { includeTypeId: ["bedwars:kill_style"] });
            }
        }
        if (reason !== lib.ScreenClosedReason.UserBusy) back();
    }

    // #endregion

    // #region - 数据管理

    /** 击杀样式数据，键名代表玩家 ID，值为玩家使用的击杀样式。 */
    private readonly currentData: Map<string, KillStyle> = new Map();

    /** 获取击杀样式数据。传入无效 ID 时回退为默认样式。 */
    private getData(killStyleId?: string): KillStyleData {
        return killStyles.find(killStyle => killStyle.id === killStyleId) ?? defaultKillStyle;
    }

    /** 设置玩家的击杀样式。传入无效 ID 时回退为默认样式。 */
    set(player: Player, killStyleId?: string): KillStyle {
        // 校验是否为注册表中的有效设置，无效时使用默认样式
        const killStyleData = this.getData(killStyleId);
        player.setDynamicProperty("bedwars:killStyle", killStyleData.id);
        const killStyle = new KillStyle(killStyleData);
        this.currentData.set(player.id, killStyle);
        return killStyle;
    }

    /** 获取玩家的击杀样式。 */
    get(player: Player): KillStyle {
        // 优先使用已缓存的设置
        const cachedKillStyle = this.currentData.get(player.id);
        if (cachedKillStyle) return cachedKillStyle;

        // 没有缓存时，查询玩家保存的设置，然后直接应用之
        const savedId = player.getDynamicProperty("bedwars:killStyle") as string | undefined;
        return this.set(player, savedId);
    }

    // #endregion

    // #region - 玩家 UI

    /** 对玩家展示设置 UI。 */
    show(player: Player): void {
        /** 当前使用的击杀样式。 */
        const currentStyle = this.get(player);

        /** 显示指定击杀样式的效果预览页。 */
        const previewPage = async (killStyleId: string, killStyleName: string) => {
            const previewForm = new lib.CustomForm(player, `${killStyleName} 效果预览`, "action");
            previewForm
                .header(`${killStyleName} 效果预览`)
                .button(
                    "确认",
                    () => {
                        this.set(player, killStyleId);
                        informPlayer(player, { translate: "message.killStyle.success", with: [killStyleName] });
                    },
                    { imageDetails: { imageSrc: "textures/ui/confirm" } },
                )
                .divider();

            // 挨个预览各类死亡消息
            const killStyle = new KillStyle(this.getData(killStyleId));
            const deathTypes: DeathType[] = [
                DeathType.BeKilled,
                DeathType.BeKilledVoid,
                DeathType.BeShot,
                DeathType.BeKilledFall,
                DeathType.BeKilledGolem,
            ];
            deathTypes.forEach(deathType => {
                previewForm.label(killStyle.getKillPlayerMessage(player.name, "§c玩家", deathType) as RawMessage);
            });
            previewForm.label(killStyle.getBedDestroyMessage(`§9${player.name}`, TeamType.Red));

            const reason = await previewForm.show();
            // 未确认即关闭时，回到样式选择页
            if (reason !== lib.ScreenClosedReason.UserBusy) this.show(player);
        };

        const mainForm = new lib.CustomForm(player, "击杀样式设置", "action");
        mainForm
            .header("击杀样式设置")
            .label("当你击杀玩家或破坏床时，都会显示一条独特的击杀信息！")
            .label("§7点击任意样式，可以预览这些击杀信息。")
            .label(`当前使用的样式：§a${currentStyle.name}`)
            .divider();

        // 每个击杀样式对应一个按钮，点击后进入效果预览页
        killStyles.forEach(style => {
            mainForm.button(style.id === currentStyle.id ? `${style.name}（当前）` : style.name, () => {
                mainForm.close();
                previewPage(style.id, style.name);
            });
        });

        mainForm.show();
    }

    // #endregion
}

// #endregion
