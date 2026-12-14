// *-*-*-*-*-*-* 起床战争设置 *-*-*-*-*-*-*
// 保存起床战争的设置项及相关方法。
// 注：其中的各种设置在未来均有可能进行拆分。

import * as minecraft from "@minecraft/server";
import type { Player } from "@minecraft/server";
import * as lib from "../lib";
import * as data from "../data";
import type { BedwarsSystem } from "../main";

// ===== 常用方法 =====

/** 警告玩家并播放音效（原 BedwarsSystem.warnPlayer） */
function warnPlayer(player: Player, message: string | minecraft.RawMessage): void {
    lib.PlayerUtils.notify(player, {
        message,
        sound: "mob.shulker.teleport",
        soundOptions: { pitch: 0.5, location: player.location },
    });
}

/** 通知玩家并播放音效（原 BedwarsSystem.informPlayer） */
function informPlayer(player: Player, message: string | minecraft.RawMessage): void {
    lib.PlayerUtils.notify(player, {
        message,
        sound: "note.pling",
        soundOptions: { pitch: 2, location: player.location },
    });
}

/** 通知所有玩家并播放音效（原 BedwarsSystem.informAllPlayers） */
function informAllPlayers(message: string | minecraft.RawMessage): void {
    lib.PlayerUtils.getAll().forEach(player => informPlayer(player, message));
}

// ===== 全局设置 =====

/** 等待设置。 */
interface BedwarsWaitingSettings {
    /** 玩家人数下限。 */
    minPlayerCount: number;

    /** 玩家人数上限。 */
    maxPlayerCount: number;

    /** 游戏开始时长，单位：秒。 */
    gameStartWaitingTime: number;
}

/** 重加载设置。 */
interface BedwarsReloadSettings {
    /** 清除地图的速度，`0`：非常慢，`1`：慢，`2`：较慢，`3`：中等，`4`：较快，`5`：快，`6`：非常快。 */
    clearSpeed: 0 | 1 | 2 | 3 | 4 | 5 | 6;

    /** 加载地图的速度，`0`：非常慢，`1`：慢，`2`：较慢，`3`：中等，`4`：较快，`5`：快，`6`：非常快。 */
    loadSpeed: 0 | 1 | 2 | 3 | 4 | 5 | 6;
}

/** 代表队伍分配模式。 */
export enum TeamAssignMode {
    /** 标准组队方法，将所有玩家按照红队、蓝队、绿队、黄队等顺序依次排列完毕，越靠前的队伍人数越多。 */
    Standard = "standard",

    /** 随机组队方法，优势队伍打乱分布。 */
    Random = "random",
}

/** 队伍分配设置。 */
interface BedwarsTeamAssignSettings {
    /** 队伍分配模式。 */
    mode: TeamAssignMode;

    /** 是否启用自由选队。 */
    playerSelectEnabled: boolean;
}

/** 资源设置。 */
interface BedwarsResourceSettings {
    /** 铁生成上限。 */
    ironLimit: number;

    /** 金生成上限。 */
    goldLimit: number;

    /** 钻石生成上限。 */
    diamondLimit: number;

    /** 绿宝石生成上限。 */
    emeraldLimit: number;

    /** 平均每个铁的基准生成间隔，单位：游戏刻。实际生成间隔为（基准间隔*每次生成的铁锭数/(1+速度加成)）。 */
    ironInterval: number;

    /** 金基准生成间隔，单位：游戏刻。实际生成间隔为（基准间隔/(1+速度加成)）。 */
    goldInterval: number;

    /** 钻石基准生成间隔，单位：秒。实际生成间隔为（基准间隔-10*等级）。 */
    diamondInterval: number;

    /** 绿宝石基准生成间隔，单位：秒。实际生成间隔为（基准间隔-10*等级）。 */
    emeraldInterval: number;

    /** 1 个铁价值多少经验。 */
    ironValue: number;

    /** 1 个金锭价值多少经验。 */
    goldValue: number;

    /** 1 个绿宝石价值多少经验。 */
    emeraldValue: number;

    /** 1 个铁在商店中需要花费的经验。 */
    ironPrice: number;

    /** 1 个金锭在商店中需要花费的经验。 */
    goldPrice: number;

    /** 1 个绿宝石在商店中需要花费的经验。 */
    emeraldPrice: number;

    /** 单挑模式下生成资源的速度，影响铁锭和金锭。 */
    soloSpeedMultiplier: number;

    /** 疾速模式下生成资源的速度，影响铁锭和金锭。 */
    rushSpeedMultiplier: number;

    /** 经验模式下生成绿宝石的速度。 */
    experienceEmeraldSpeedMultiplier: number;

    /** 经验模式下生成队伍岛资源的速度。 */
    experienceTeamResourceSpeedMultiplier: number;

    /** 队伍资源生成点共享资源。 */
    allowSharedTeamResourceGenerator: boolean;
}

/** 重生时间设置。 */
interface BedwarsRespawnTimeSettings {
    /** 普通玩家重生的时长，单位：秒。 */
    normalPlayers: number;

    /** 重进玩家重生的时长，单位：秒。 */
    rejoinedPlayers: number;
}

/** 击杀样式设置。 */
interface BedwarsKillStyleSettings {
    /** 是否启用击杀样式。 */
    isEnabled: boolean;

    /** 是否在每局随机玩家的击杀样式。 */
    randomKillStyle: boolean;
}

/** 无效队伍设置。 */
interface BedwarsInvalidTeamSettings {
    /** 是否启用无效队伍检测。 */
    enableTest: boolean;

    /** 是否启用无效队伍的资源池。 */
    spawnResources: boolean;

    /** 是否启用无效队伍的商人。 */
    spawnTraders: boolean;
}

/** 旁观模式设置。 */
interface BedwarsSpectatorModeSettings {
    /** 是否启用主动旁观模式。 */
    spectateActivelyEnabled: boolean;

    /** 是否启用旁观传送功能。 */
    headUpTeleportEnabled: boolean;
}

/** 代表在经验模式中，玩家死亡后如何损失经验。 */
export enum LoseLevelTier {
    /** 玩家死亡后不会损失经验。 */
    Never = "never",

    /** 玩家死亡后只损失一半的经验，另一半归击杀者所有。 */
    LoseHalf = "loseHalf",

    /** 玩家死亡后损失全部的经验，全部归击杀者所有。 */
    LoseAll = "loseAll",
}

/** 击杀奖励设置。 */
interface BedwarsKillBonusSettings {
    /** 是否给予击杀者以击杀奖励。 */
    enabled: boolean;

    /** 经验模式损失资源，损失的资源将给予击杀者，0：不损失，1：损失一半，2：完全损失。 */
    loseLevelTierInExpMode: LoseLevelTier;

    /** 虚空玩家可扔物品。 */
    playerCanThrowItemsInVoid: boolean;
}

/** 地图启用设置。 */
interface BedwarsMapEnabledSettings {
    /** 是否启用经典两队模式。 */
    classicTwoTeamsEnabled: boolean;

    /** 是否启用经典四队模式。 */
    classicFourTeamsEnabled: boolean;

    /** 是否启用经典八队模式。 */
    classicEightTeamsEnabled: boolean;

    /** 是否启用夺点两队模式。 */
    captureTwoTeamsEnabled: boolean;

    /** 是否启用经验两队模式。 */
    experienceTwoTeamsEnabled: boolean;

    /** 是否启用经验四队模式。 */
    experienceFourTeamsEnabled: boolean;

    /** 是否启用经验八队模式。 */
    experienceEightTeamsEnabled: boolean;

    /** 是否启用疾速两队模式。 */
    rushTwoTeamsEnabled: boolean;

    /** 是否启用疾速四队模式。 */
    rushFourTeamsEnabled: boolean;

    /** 是否启用疾速八队模式。 */
    rushEightTeamsEnabled: boolean;
}

/** 杂项设置。 */
interface BedwarsMiscellaneousSettings {
    /** 创造模式的管理员允许破坏方块。 */
    adminCanBreakBlocks: boolean;

    /** 虚空玩家可扔物品。 */
    playerCanThrowItemsInVoid: boolean;

    /** 恢复饱食度间隔，单位：秒。 */
    saturationInterval: number;

    /** 信息板最后一行的黄字内容。 */
    infoboardLastLine: string;

    /** 购买物品是否通知玩家。 */
    purchaseInformation: boolean;
}

/** 开发者设置。 */
interface BedwarsDeveloperSettings {
    /** 是否开启调试模式，打开它将会：
     *
     * 1. 将地图清除和加载速度调整至最快；
     * 2. 设置为单人可游玩；
     * 3. 自动关闭无效队伍检测；
     * 4. 在游戏重启时将管理员调整为创造模式，并且阻止传送出界的代码执行；
     * 5. 调整开始游戏的速度为 1 秒。
     */
    debugMode: boolean;
}

// ===== 备份与加载 =====

/** 设置所保存到的世界动态属性键。 */
const settingsSaveKey = "bedwars:settings";

/** 将存档中的设置按默认值的结构写回目标对象。
 * @param target 目标设置对象，其内容作为默认值与类型基准。
 * @param source 从存档中解析出的设置对象。
 * @description 仅覆盖 `target` 已经声明的字段：存档里缺少的字段保留默认值，
 * 已废弃的字段被忽略，类型不符的值也会被丢弃。
 */
function applySettings(target: any, source: any): void {
    if (typeof source !== "object" || source === null) return;
    Object.keys(target).forEach(key => {
        const defaultValue = target[key];
        const savedValue = source[key];
        if (savedValue === undefined) return;
        // 如果是对象，则继续向下比对
        if (typeof defaultValue === "object" && defaultValue !== null) applySettings(defaultValue, savedValue);
        // 否则仅在类型一致时覆盖（如枚举与字符串、数字与数字）
        else if (typeof savedValue === typeof defaultValue) target[key] = savedValue;
    });
}

/** 代表一个起床战争的全局设置，可调控整体的设置。 */
export class BedwarsSettings {
    // ===== 设置参数 =====

    /** 等待设置。 */
    waiting: BedwarsWaitingSettings = {
        minPlayerCount: 2,
        maxPlayerCount: 16,
        gameStartWaitingTime: 20,
    };

    /** 重加载设置。 */
    reload: BedwarsReloadSettings = {
        clearSpeed: 3,
        loadSpeed: 3,
    };

    /** 队伍分配设置。 */
    teamAssign: BedwarsTeamAssignSettings = {
        mode: TeamAssignMode.Random,
        playerSelectEnabled: false,
    };
    resource: BedwarsResourceSettings = {
        // ===== 生成上限 =====
        ironLimit: 72,
        goldLimit: 7,
        diamondLimit: 8,
        emeraldLimit: 4,
        // ===== 生成间隔 =====
        ironInterval: 6,
        goldInterval: 75,
        diamondInterval: 40,
        emeraldInterval: 75,
        // ===== 经验模式资源价值 =====
        ironValue: 1,
        goldValue: 10,
        emeraldValue: 100,
        ironPrice: 1,
        goldPrice: 10,
        emeraldPrice: 150,
        // ===== 其他设置 =====
        soloSpeedMultiplier: 0.6,
        rushSpeedMultiplier: 0.5,
        experienceEmeraldSpeedMultiplier: 1.5,
        experienceTeamResourceSpeedMultiplier: 0.5,
        allowSharedTeamResourceGenerator: true,
    };

    /** 重生时间设置。 */
    respawnTime: BedwarsRespawnTimeSettings = {
        normalPlayers: 6,
        rejoinedPlayers: 11,
    };

    /** 击杀样式设置。 */
    killStyle: BedwarsKillStyleSettings = {
        isEnabled: true,
        randomKillStyle: false,
    };

    /** 无效队伍设置。 */
    invalidTeam: BedwarsInvalidTeamSettings = {
        enableTest: true,
        spawnResources: true,
        spawnTraders: true,
    };

    /** 旁观模式设置。 */
    spectatorMode: BedwarsSpectatorModeSettings = {
        spectateActivelyEnabled: false,
        headUpTeleportEnabled: false,
    };

    /** 击杀奖励设置。 */
    killBonus: BedwarsKillBonusSettings = {
        enabled: true,
        loseLevelTierInExpMode: LoseLevelTier.LoseHalf,
        playerCanThrowItemsInVoid: false,
    };

    /** 地图启用设置。 */
    mapEnabled: BedwarsMapEnabledSettings = {
        classicTwoTeamsEnabled: true,
        classicFourTeamsEnabled: true,
        classicEightTeamsEnabled: true,
        captureTwoTeamsEnabled: true,
        experienceTwoTeamsEnabled: true,
        experienceFourTeamsEnabled: true,
        experienceEightTeamsEnabled: true,
        rushTwoTeamsEnabled: true,
        rushFourTeamsEnabled: true,
        rushEightTeamsEnabled: true,
    };

    /** 杂项设置。 */
    miscellaneous: BedwarsMiscellaneousSettings = {
        adminCanBreakBlocks: false,
        playerCanThrowItemsInVoid: false,
        saturationInterval: 3,
        infoboardLastLine: "一只卑微的量筒",
        purchaseInformation: true,
    };

    /** 开发者设置。 */
    developer: BedwarsDeveloperSettings = {
        debugMode: false,
    };

    // ===== 备份与加载 =====

    /** 保存设置，将其序列化后写入世界的动态属性。
     * @remarks 设置被视为强制备份：每次应用设置后都会自动调用本方法，不再提供开关。
     */
    static save() {
        minecraft.world.setDynamicProperty(settingsSaveKey, JSON.stringify(settings));
    }

    /** 恢复设置，将世界动态属性中保存的设置写回 `settings`。
     * @description 存档中缺少的设置项保留默认值，已废弃的设置项被忽略；
     * 若存档不存在或无法解析，则改为备份一次当前设置作为基线。
     */
    static load() {
        const saved = minecraft.world.getDynamicProperty(settingsSaveKey);
        // 首次运行（没有存档）或存档类型异常时，备份一次当前设置并终止
        if (typeof saved !== "string") {
            BedwarsSettings.save();
            return;
        }
        let parsed: unknown;
        try {
            parsed = JSON.parse(saved);
        } catch {
            // 存档损坏时不做任何覆盖，重新备份为合法内容
            BedwarsSettings.save();
            return;
        }
        applySettings(settings, parsed);
    }

    // ===== UI =====

    /** 向玩家展示设置 UI。 */
    static showSettings(player: Player, system: BedwarsSystem) {
        /** 游戏前设置 - 地图重置设置
         * @param player 要显示设置的玩家
         * @param back 返回上一页的回调
         */
        const reloadSettings = async (player: Player, back: () => void) => {
            const reload = settings.reload;
            /** 下拉栏的七个速度档位 */
            const speedLabels = ["非常慢", "慢", "较慢", "中等", "较快", "快", "非常快"];
            const speedItems = (current: number) =>
                speedLabels.map((label, value) => ({ label, value, isDefault: value === current }));

            const form = new lib.CustomForm(player, "地图重置设置", "modal");
            form.header("地图重置设置")
                .label("控制地图的清空速度和加载速度。")
                .label("§7按下右上角的「x」以返回上一页。")
                .divider()
                .dropdown(
                    "地图清除速度",
                    value => {
                        reload.clearSpeed = value as 0 | 1 | 2 | 3 | 4 | 5 | 6;
                    },
                    speedItems(reload.clearSpeed),
                    {
                        tooltip: `重置地图时清除地图的速度。§c注意！速度越快对性能的负担越大。如果您的设备性能低，请选择较慢的速度。§f当前值：§a${speedLabels[reload.clearSpeed]}`,
                    },
                )
                .dropdown(
                    "地图加载速度",
                    value => {
                        reload.loadSpeed = value as 0 | 1 | 2 | 3 | 4 | 5 | 6;
                    },
                    speedItems(reload.loadSpeed),
                    {
                        tooltip: `重置地图时加载地图的速度。§c注意！速度越快对性能的负担越大。如果您的设备性能低，请选择较慢的速度。§f当前值：§a${speedLabels[reload.loadSpeed]}`,
                    },
                )
                .toggle(
                    "恢复默认设置",
                    value => {
                        if (value) settings.reload = new BedwarsSettings().reload;
                    },
                    { tooltip: "将上述选项设置为我们预设的默认设置。", default: false },
                );

            const reason = await form.show();

            // 提交后统一处理
            if (reason === lib.ScreenClosedReason.ServerClosed) {
                // 若当前正在清除地图中，重新注册时间线
                if (system.gameStage == 0) {
                    lib.gameSystem.unsubscribeTimeline("clearMap");
                    system.mode.timelineClearMap();
                }
                // 若当前正在加载地图中，提示玩家在下次生效
                if (system.gameStage == 1) {
                    player.sendMessage("地图加载速度的设置将在加载下一个结构时生效，信息板的预计加载时间可能会显示异常");
                }
                // 备份设置
                BedwarsSettings.save();
            }
            // 玩家主动关闭时返回上一页
            if (reason === lib.ScreenClosedReason.ClientClosed) back();
        };

        /** 游戏前设置 - 等待设置
         * @param {Player} player
         * @param {lib.ActionUIData} parentForm
         */
        /** 游戏前设置 - 等待设置
         * @param player 要显示设置的玩家
         * @param back 返回上一页的回调
         */
        const waitingSettings = async (player: Player, back: () => void) => {
            const waiting = settings.waiting;

            const form = new lib.CustomForm(player, "等待设置", "modal");
            form.header("等待设置")
                .label("控制游戏允许的最小人数、最大人数和等待所需的时间。")
                .label("§7按下右上角的「x」以返回上一页。")
                .divider()
                .slider(
                    "玩家人数下限",
                    value => {
                        waiting.minPlayerCount = value;
                    },
                    2,
                    16,
                    {
                        step: 1,
                        default: waiting.minPlayerCount,
                        tooltip: `至少需要多少玩家才可开始游戏。当前值：§a${waiting.minPlayerCount}`,
                    },
                )
                .slider(
                    "玩家人数上限",
                    value => {
                        waiting.maxPlayerCount = value;
                    },
                    8,
                    80,
                    {
                        step: 8,
                        default: waiting.maxPlayerCount,
                        tooltip: `本局至多多少玩家能够参与游戏。当前值：§a${waiting.maxPlayerCount}`,
                    },
                )
                .slider(
                    "开始游戏的等待时间",
                    value => {
                        waiting.gameStartWaitingTime = value;
                    },
                    5,
                    180,
                    {
                        step: 5,
                        default: waiting.gameStartWaitingTime,
                        tooltip: `玩家达到规定数目后，多久后开始游戏。单位：秒。当前值：§a${waiting.gameStartWaitingTime}`,
                    },
                )
                .toggle(
                    "恢复默认设置",
                    value => {
                        if (value) settings.waiting = new BedwarsSettings().waiting;
                    },
                    { tooltip: "将上述选项设置为我们预设的默认设置。", default: false },
                );

            const reason = await form.show();

            if (reason === lib.ScreenClosedReason.ServerClosed) {
                // 同步本局的开始倒计时，使其立即符合新的等待时间
                system.mode.gameStartCountdown = settings.waiting.gameStartWaitingTime;
                BedwarsSettings.save();
            }
            if (reason === lib.ScreenClosedReason.ClientClosed) back();
        };

        /** 游戏前设置 - 组队设置
         * @param player 要显示设置的玩家
         * @param back 返回上一页的回调
         */
        const assignTeamSettings = async (player: Player, back: () => void) => {
            /** 组队模式的可选项，下标即下拉栏返回的值。 */
            const modes = [TeamAssignMode.Standard, TeamAssignMode.Random];
            /** 组队模式对应的显示文本。 */
            const modeLabels: Record<TeamAssignMode, string> = {
                [TeamAssignMode.Standard]: "标准组队（随机平均分队，排列靠前的队伍人多）",
                [TeamAssignMode.Random]: "随机组队（随机平均分队，何队人多不定）",
            };
            const teamAssign = () => settings.teamAssign;

            const form = new lib.CustomForm(player, "组队设置", "modal");
            form.header("组队设置")
                .label("控制开始游戏时系统如何组队，以及是否允许玩家自己选择队伍。")
                .label("§7按下右上角的「x」以返回上一页。")
                .divider()
                .dropdown(
                    "组队模式",
                    value => {
                        teamAssign().mode = modes[value];
                    },
                    modes.map((mode, value) => ({ label: modeLabels[mode], value, isDefault: mode === teamAssign().mode })),
                    {
                        tooltip: `如何为各个队伍分配玩家。§f当前值：§a${modeLabels[teamAssign().mode]}`,
                    },
                )
                .toggle(
                    "玩家自主选队",
                    value => {
                        teamAssign().playerSelectEnabled = value;
                    },
                    {
                        default: teamAssign().playerSelectEnabled,
                        tooltip: `玩家是否能够自主选择队伍。未选择队伍的玩家按照组队模式的方法分配队伍。当前值：§a${teamAssign().playerSelectEnabled}`,
                    },
                )
                .toggle(
                    "恢复默认设置",
                    value => {
                        if (value) settings.teamAssign = new BedwarsSettings().teamAssign;
                    },
                    { tooltip: "将上述选项设置为我们预设的默认设置。", default: false },
                );

            const reason = await form.show();

            if (reason === lib.ScreenClosedReason.ServerClosed) {
                // 根据是否允许自主选队，注册或移除选队时间线与商人实体
                if (settings.teamAssign.playerSelectEnabled) system.mode.timelineSelectTeam();
                else if (system.gameStage <= 2) {
                    lib.gameSystem.unsubscribeTimeline("selectTeam");
                    lib.EntityUtils.getNearby("bedwars:trader", { x: 4, y: 120, z: 0 }, 3).forEach(npc => npc.remove());
                }
                BedwarsSettings.save();
            }
            if (reason === lib.ScreenClosedReason.ClientClosed) back();
        };

        /** 游戏前设置 - 旁观模式设置
         * @param player 要显示设置的玩家
         * @param back 返回上一页的回调
         */
        const spectatorModeSettings = async (player: Player, back: () => void) => {
            /** 始终取当前的旁观模式设置对象，避免「恢复默认」替换对象后写入旧引用 */
            const spectator = () => settings.spectatorMode;

            const form = new lib.CustomForm(player, "旁观模式设置", "modal");
            form.header("旁观模式设置")
                .label("控制开始游戏前是否允许玩家选择主动观战。")
                .label("§7按下右上角的「x」以返回上一页。")
                .divider()
                .toggle(
                    "启用主动旁观",
                    v => {
                        spectator().spectateActivelyEnabled = v;
                    },
                    {
                        default: spectator().spectateActivelyEnabled,
                        tooltip: `开始游戏前是否允许玩家选择主动观战。当前值：§a${spectator().spectateActivelyEnabled}`,
                    },
                )
                .toggle(
                    "启用旁观传送",
                    v => {
                        spectator().headUpTeleportEnabled = v;
                    },
                    {
                        default: spectator().headUpTeleportEnabled,
                        tooltip: `旁观者（包括已被淘汰的玩家）是否可以通过抬头打开传送 UI，并传送到某位玩家附近。当前值：§a${spectator().headUpTeleportEnabled}`,
                    },
                )
                .toggle(
                    "恢复默认设置",
                    v => {
                        if (v) settings.spectatorMode = new BedwarsSettings().spectatorMode;
                    },
                    { tooltip: "将上述选项设置为我们预设的默认设置。", default: false },
                );

            const reason = await form.show();

            if (reason === lib.ScreenClosedReason.ServerClosed) {
                // 如果关闭了主动旁观，移除相关玩家的旁观模式物品并提示
                if (!settings.spectatorMode.spectateActivelyEnabled) {
                    lib.ItemUtils.removeItem(player, "bedwars:spectator_mode");
                    lib.PlayerUtils.getAll({ tags: ["spectatorMode:nextGame"] }).forEach(p =>
                        informPlayer(p, "§c房主已关闭主动旁观。请注意，你将参加下一局的游戏！"),
                    );
                    lib.PlayerUtils.getAll({ tags: ["spectatorMode:always"] }).forEach(p =>
                        informPlayer(p, "§c房主已关闭主动旁观。请注意，你将参加之后的游戏！"),
                    );
                }
                // 根据是否开启旁观传送，注册或移除对应时间线
                if (settings.spectatorMode.headUpTeleportEnabled) system.mode.timelineSpectatorHeadUpTeleport();
                else lib.gameSystem.unsubscribeTimeline("spectatorHeadUpTeleport");
                BedwarsSettings.save();
            }
            if (reason !== lib.ScreenClosedReason.UserBusy) back();
        };
        /** 游戏内设置 - 资源设置
         * @param player 要显示设置的玩家
         * @param back 返回上一页的回调
         */
        const resourceSettings = async (player: Player, back: () => void) => {
            /** 始终取当前的资源设置对象，避免「恢复默认」替换对象后写入旧引用 */
            const resource = () => settings.resource;
            /** 经验损失档位的可选项，下标即下拉栏返回的值。 */
            const loseLevelTiers = [LoseLevelTier.Never, LoseLevelTier.LoseHalf, LoseLevelTier.LoseAll];
            /** 经验损失档位对应的显示文本。 */
            const loseLevelTierLabels: Record<LoseLevelTier, string> = {
                [LoseLevelTier.Never]: "不损失经验",
                [LoseLevelTier.LoseHalf]: "损失一半经验",
                [LoseLevelTier.LoseAll]: "损失全部经验",
            };

            const form = new lib.CustomForm(player, "资源设置", "modal");
            form.header("资源设置")
                .label("控制各类资源在游戏内的表现。")
                .label("§7按下右上角的「x」以返回上一页。")
                .divider()
                .label("§l资源设置")
                .slider(
                    "铁锭上限",
                    v => {
                        resource().ironLimit = v;
                    },
                    8,
                    400,
                    { step: 8, default: resource().ironLimit, tooltip: `当前值：§a${resource().ironLimit}` },
                )
                .slider(
                    "金锭上限",
                    v => {
                        resource().goldLimit = v;
                    },
                    1,
                    50,
                    { step: 1, default: resource().goldLimit, tooltip: `当前值：§a${resource().goldLimit}` },
                )
                .slider(
                    "钻石上限",
                    v => {
                        resource().diamondLimit = v;
                    },
                    1,
                    50,
                    { step: 1, default: resource().diamondLimit, tooltip: `当前值：§a${resource().diamondLimit}` },
                )
                .slider(
                    "绿宝石上限",
                    v => {
                        resource().emeraldLimit = v;
                    },
                    1,
                    50,
                    { step: 1, default: resource().emeraldLimit, tooltip: `当前值：§a${resource().emeraldLimit}` },
                )
                .divider()
                .label("§l资源生成间隔设置")
                .slider(
                    "铁锭间隔（x0.05秒）",
                    v => {
                        resource().ironInterval = v;
                    },
                    2,
                    40,
                    {
                        step: 2,
                        default: resource().ironInterval,
                        tooltip: `在标准模式没有任何加成时，平均每个铁锭所需要的生成时间，单位：*0.05秒。当前值：§a${resource().ironInterval}`,
                    },
                )
                .label(
                    "§7在不同地图下，一次可能生成多个铁，总时长会成倍延长，但平均生成铁的时间不变。\n例如，该值设置为10时，则平均每10*0.05=0.5秒生成1个铁。",
                )
                .slider(
                    "金锭间隔（x0.05秒）",
                    v => {
                        resource().goldInterval = v;
                    },
                    20,
                    300,
                    {
                        step: 5,
                        default: resource().goldInterval,
                        tooltip: `在标准模式没有任何加成时，每个金锭所需要的生成时间，单位：*0.05秒。当前值：§a${resource().goldInterval}`,
                    },
                )
                // 原始数值是 0 级的数值，但实际最低等级是 1 级，故显示时 -10
                .slider(
                    "钻石间隔（秒）",
                    v => {
                        resource().diamondInterval = v + 10;
                    },
                    25,
                    60,
                    {
                        step: 5,
                        default: resource().diamondInterval - 10,
                        tooltip: `在标准模式没有任何加成时，每个钻石所需要的生成时间，单位：秒。当前值：§a${resource().diamondInterval - 10}`,
                    },
                )
                .slider(
                    "绿宝石间隔（秒）",
                    v => {
                        resource().emeraldInterval = v + 10;
                    },
                    30,
                    90,
                    {
                        step: 5,
                        default: resource().emeraldInterval - 10,
                        tooltip: `在标准模式没有任何加成时，每个绿宝石所需要的生成时间，单位：秒。当前值：§a${resource().emeraldInterval - 10}`,
                    },
                )
                .divider()
                .label("§l经验模式资源价值设置")
                .slider(
                    "铁锭价值",
                    v => {
                        resource().ironValue = v;
                    },
                    1,
                    10,
                    {
                        step: 1,
                        default: resource().ironValue,
                        tooltip: `在经验模式下，获得1个铁锭得到的经验。当前值：§a${resource().ironValue}`,
                    },
                )
                .slider(
                    "金锭价值",
                    v => {
                        resource().goldValue = v;
                    },
                    5,
                    50,
                    {
                        step: 5,
                        default: resource().goldValue,
                        tooltip: `在经验模式下，获得1个金锭得到的经验。当前值：§a${resource().goldValue}`,
                    },
                )
                .slider(
                    "绿宝石价值",
                    v => {
                        resource().emeraldValue = v;
                    },
                    50,
                    500,
                    {
                        step: 50,
                        default: resource().emeraldValue,
                        tooltip: `在经验模式下，获得1个绿宝石得到的经验。当前值：§a${resource().emeraldValue}`,
                    },
                )
                .slider(
                    "铁锭价格",
                    v => {
                        resource().ironPrice = v;
                    },
                    1,
                    10,
                    {
                        step: 1,
                        default: resource().ironPrice,
                        tooltip: `在经验模式下，在经典模式下花费1个铁锭需对应花费的经验。当前值：§a${resource().ironPrice}`,
                    },
                )
                .slider(
                    "金锭价格",
                    v => {
                        resource().goldPrice = v;
                    },
                    5,
                    50,
                    {
                        step: 5,
                        default: resource().goldPrice,
                        tooltip: `在经验模式下，在经典模式下花费1个金锭需对应花费的经验。当前值：§a${resource().goldPrice}`,
                    },
                )
                .slider(
                    "绿宝石价格",
                    v => {
                        resource().emeraldPrice = v;
                    },
                    50,
                    500,
                    {
                        step: 50,
                        default: resource().emeraldPrice,
                        tooltip: `在经验模式下，在经典模式下花费1个绿宝石需对应花费的经验。当前值：§a${resource().emeraldPrice}`,
                    },
                )
                .divider()
                .label("§l资源生成速度设置")
                .slider(
                    "单挑模式生成速度倍率（x0.1）",
                    v => {
                        resource().soloSpeedMultiplier = lib.JSUtils.number.limitDecimal(v / 10, 1);
                    },
                    1,
                    20,
                    {
                        step: 1,
                        default: resource().soloSpeedMultiplier * 10,
                        tooltip: `在单挑模式下相比于非单挑模式的生成速率，只影响铁锭和金锭的生成，单位：*0.1。当前值：§a${resource().soloSpeedMultiplier * 10}`,
                    },
                )
                .label("§7例如，该值设置为6时，则铁锭和金锭的生成速度只有非单挑模式下的0.1*6*100%%=60%%。")
                .slider(
                    "疾速模式生成速度倍率（x0.1）",
                    v => {
                        resource().rushSpeedMultiplier = lib.JSUtils.number.limitDecimal(v / 10, 1);
                    },
                    1,
                    20,
                    {
                        step: 1,
                        default: resource().rushSpeedMultiplier * 10,
                        tooltip: `在疾速模式下相比于经典模式的生成速率，只影响铁锭和金锭的生成，单位：*0.1。当前值：§a${resource().rushSpeedMultiplier * 10}`,
                    },
                )
                .slider(
                    "经验模式生成队伍岛资源速度倍率（x0.1）",
                    v => {
                        resource().experienceTeamResourceSpeedMultiplier = lib.JSUtils.number.limitDecimal(v / 10, 1);
                    },
                    1,
                    20,
                    {
                        step: 1,
                        default: resource().experienceTeamResourceSpeedMultiplier * 10,
                        tooltip: `在经验模式下相比于经典模式的生成速率，只影响铁锭和金锭的生成，单位：*0.1。当前值：§a${resource().experienceTeamResourceSpeedMultiplier * 10}`,
                    },
                )
                .slider(
                    "经验模式生成绿宝石速度倍率（x0.1）",
                    v => {
                        resource().experienceEmeraldSpeedMultiplier = lib.JSUtils.number.limitDecimal(v / 10, 1);
                    },
                    5,
                    100,
                    {
                        step: 5,
                        default: resource().experienceEmeraldSpeedMultiplier * 10,
                        tooltip: `在经验模式下相比于经典模式的生成速率，只影响绿宝石的生成，单位：*0.1。当前值：§a${resource().experienceEmeraldSpeedMultiplier * 10}`,
                    },
                )
                .divider()
                .label("§l其他设置")
                .toggle(
                    "队伍资源生成点共享资源",
                    v => {
                        resource().allowSharedTeamResourceGenerator = v;
                    },
                    {
                        default: resource().allowSharedTeamResourceGenerator,
                        tooltip: `若启用，则在队伍资源生成点的所有玩家都能获得资源，否则所有玩家需相互抢夺资源。§c目前未实装。§r当前值：§a${resource().allowSharedTeamResourceGenerator}`,
                    },
                )
                .dropdown(
                    "经验模式损失资源",
                    v => {
                        settings.killBonus.loseLevelTierInExpMode = loseLevelTiers[v];
                    },
                    loseLevelTiers.map((tier, value) => ({
                        label: loseLevelTierLabels[tier],
                        value,
                        isDefault: tier === settings.killBonus.loseLevelTierInExpMode,
                    })),
                    { tooltip: `在经验模式下，玩家死亡后损失多少经验，损失的经验将给予击杀者。当前值：§a${loseLevelTierLabels[settings.killBonus.loseLevelTierInExpMode]}` },
                )
                .toggle(
                    "恢复默认设置",
                    v => {
                        if (!v) return;
                        settings.resource = new BedwarsSettings().resource;
                        // 「经验模式损失资源」存放在击杀奖励设置中，一并恢复其默认值
                        settings.killBonus.loseLevelTierInExpMode = new BedwarsSettings().killBonus.loseLevelTierInExpMode;
                    },
                    { tooltip: "将上述选项设置为我们预设的默认设置。", default: false },
                );

            const reason = await form.show();

            if (reason === lib.ScreenClosedReason.ServerClosed) {
                // 重新应用资源生成速度到当前地图
                const map = system.mode.map;
                map.teamResourceSpawnSpeed = (() => {
                    let result = 1;
                    if (map.isSolo) result *= settings.resource.soloSpeedMultiplier;
                    if (map.mode == data.BedwarsModeType.Experience) result *= settings.resource.experienceTeamResourceSpeedMultiplier;
                    if (map.mode == data.BedwarsModeType.Rush) result *= settings.resource.rushSpeedMultiplier;
                    return result;
                })();
                map.emeraldSpawnerInfo.speed = (() => {
                    let result = 1;
                    if (map.mode == data.BedwarsModeType.Experience) result *= settings.resource.experienceEmeraldSpeedMultiplier;
                    return result;
                })();
                BedwarsSettings.save();
            }
            if (reason === lib.ScreenClosedReason.ClientClosed) back();
        };

        /** 游戏内设置 - 重生时间设置
         * @param player 要显示设置的玩家
         * @param back 返回上一页的回调
         */
        const respawnTimeSettings = async (player: Player, back: () => void) => {
            /** 始终取当前的重生时间设置对象 */
            const respawn = () => settings.respawnTime;

            const form = new lib.CustomForm(player, "重生时间设置", "modal");
            form.header("重生时间设置")
                .label("控制普通玩家和重新进入游戏的玩家的重生时间。")
                .label("§7按下右上角的「x」以返回上一页。")
                .divider()
                // 显示值比实际值少 1，避免玩家一开始就看到 4 秒倒计时
                .slider(
                    "普通玩家",
                    v => {
                        respawn().normalPlayers = v + 1;
                    },
                    0,
                    30,
                    {
                        step: 1,
                        default: respawn().normalPlayers - 1,
                        tooltip: `当玩家死亡后，需要多长时间重生。单位：秒。当前值：§a${respawn().normalPlayers - 1}`,
                    },
                )
                .slider(
                    "退出重进玩家",
                    v => {
                        respawn().rejoinedPlayers = v + 1;
                    },
                    0,
                    30,
                    {
                        step: 1,
                        default: respawn().rejoinedPlayers - 1,
                        tooltip: `当玩家退出重进后，需要多长时间重生。单位：秒。当前值：§a${respawn().rejoinedPlayers - 1}`,
                    },
                )
                .toggle(
                    "恢复默认设置",
                    v => {
                        if (v) settings.respawnTime = new BedwarsSettings().respawnTime;
                    },
                    { tooltip: "将上述选项设置为我们预设的默认设置。", default: false },
                );

            const reason = await form.show();

            if (reason === lib.ScreenClosedReason.ServerClosed) BedwarsSettings.save();
            if (reason !== lib.ScreenClosedReason.UserBusy) back();
        };
        /** 游戏内设置 - 击杀样式设置
         * @param player 要显示设置的玩家
         * @param back 返回上一页的回调
         */
        const killStyleSettings = async (player: Player, back: () => void) => {
            /** 始终取当前的击杀样式设置对象 */
            const killStyle = () => settings.killStyle;

            const form = new lib.CustomForm(player, "击杀样式设置", "modal");
            form.header("击杀样式设置")
                .label("控制玩家在击杀玩家和破坏床后的设置。")
                .label("§7按下右上角的「x」以返回上一页。")
                .divider()
                .toggle(
                    "启用击杀样式",
                    v => {
                        killStyle().isEnabled = v;
                    },
                    {
                        default: killStyle().isEnabled,
                        tooltip: `启用后，在击杀玩家、破坏床后能够使用不同的击杀样式。玩家能够在开始游戏前获得一个物品以调整自己的击杀样式。当前值：§a${killStyle().isEnabled}`,
                    },
                )
                .toggle(
                    "随机击杀样式",
                    v => {
                        killStyle().randomKillStyle = v;
                    },
                    {
                        default: killStyle().randomKillStyle,
                        tooltip: `启用后，每局将为所有玩家随机分配击杀样式。启用后，玩家不再能在开始游戏前设置自己的击杀样式。当前值：§a${killStyle().randomKillStyle}`,
                    },
                )
                .toggle(
                    "恢复默认设置",
                    v => {
                        if (v) settings.killStyle = new BedwarsSettings().killStyle;
                    },
                    { tooltip: "将上述选项设置为我们预设的默认设置。", default: false },
                );

            const reason = await form.show();

            if (reason === lib.ScreenClosedReason.ServerClosed) {
                // 关闭击杀样式或启用随机样式后，收回玩家手中的样式物品
                if (!settings.killStyle.isEnabled || settings.killStyle.randomKillStyle) {
                    lib.ItemUtils.removeItem(player, "bedwars:kill_style");
                }
                BedwarsSettings.save();
            }
            if (reason !== lib.ScreenClosedReason.UserBusy) back();
        };
        /** 游戏内设置 - 无效队伍设置
         * @param player 要显示设置的玩家
         * @param back 返回上一页的回调
         */
        const invalidTeamSettings = async (player: Player, back: () => void) => {
            /** 始终取当前的无效队伍设置对象 */
            const invalidTeam = () => settings.invalidTeam;

            const form = new lib.CustomForm(player, "无效队伍设置", "modal");
            form.header("无效队伍设置")
                .label("控制一开始未分配到玩家的队伍如何运行。")
                .label("§7按下右上角的「x」以返回上一页。")
                .divider()
                .toggle(
                    "无效队伍检测",
                    v => {
                        invalidTeam().enableTest = v;
                    },
                    {
                        default: invalidTeam().enableTest,
                        tooltip: `启用后，若在开始游戏后队伍未分配到玩家，则淘汰该队伍并设置为无效队伍。当前值：§a${invalidTeam().enableTest}`,
                    },
                )
                .toggle(
                    "无效队伍生成资源",
                    v => {
                        invalidTeam().spawnResources = v;
                    },
                    {
                        default: invalidTeam().spawnResources,
                        tooltip: `启用后，若该队伍为无效队伍，是否在该队伍岛屿生成资源。当前值：§a${invalidTeam().spawnResources}`,
                    },
                )
                .toggle(
                    "无效队伍生成商人",
                    v => {
                        invalidTeam().spawnTraders = v;
                    },
                    {
                        default: invalidTeam().spawnTraders,
                        tooltip: `启用后，若该队伍为无效队伍，是否在该队伍岛屿生成商人。§c目前未实装功能。§f当前值：§a${invalidTeam().spawnTraders}`,
                    },
                )
                .toggle(
                    "恢复默认设置",
                    v => {
                        if (v) settings.invalidTeam = new BedwarsSettings().invalidTeam;
                    },
                    { tooltip: "将上述选项设置为我们预设的默认设置。", default: false },
                );

            const reason = await form.show();

            if (reason === lib.ScreenClosedReason.ServerClosed) BedwarsSettings.save();
            if (reason !== lib.ScreenClosedReason.UserBusy) back();
        };
        /** 地图启用设置
         * @param player 要显示设置的玩家
         * @param back 返回上一页的回调
         */
        const mapEnabledSettings = async (player: Player, back: () => void) => {
            /** 始终取当前的地图启用设置对象 */
            const mapEnabled = () => settings.mapEnabled;
            /** 各模式地图的启用开关描述 */
            const switches: { key: keyof BedwarsSettings["mapEnabled"]; label: string }[] = [
                { key: "classicTwoTeamsEnabled", label: "启用经典2队模式地图" },
                { key: "classicFourTeamsEnabled", label: "启用经典4队模式地图" },
                { key: "classicEightTeamsEnabled", label: "启用经典8队模式地图" },
                { key: "experienceTwoTeamsEnabled", label: "启用经验2队模式地图" },
                { key: "experienceFourTeamsEnabled", label: "启用经验4队模式地图" },
                { key: "experienceEightTeamsEnabled", label: "启用经验8队模式地图" },
                { key: "rushTwoTeamsEnabled", label: "启用疾速2队模式地图" },
                { key: "rushFourTeamsEnabled", label: "启用疾速4队模式地图" },
                { key: "rushEightTeamsEnabled", label: "启用疾速8队模式地图" },
                { key: "captureTwoTeamsEnabled", label: "启用夺点2队模式地图" },
            ];

            const form = new lib.CustomForm(player, "地图启用设置", "modal");
            form.header("地图启用设置").label("控制系统启用何种模式的地图。").label("§7按下右上角的「x」以返回上一页。").divider();

            for (const item of switches) {
                form.toggle(
                    item.label,
                    v => {
                        (settings.mapEnabled as any)[item.key] = v;
                    },
                    {
                        default: settings.mapEnabled[item.key] as boolean,
                        tooltip: `当前值：§a${settings.mapEnabled[item.key]}`,
                    },
                );
            }

            form.toggle(
                "恢复默认设置",
                v => {
                    if (v) settings.mapEnabled = new BedwarsSettings().mapEnabled;
                },
                { tooltip: "将上述选项设置为我们预设的默认设置。", default: false },
            );

            const reason = await form.show();

            if (reason === lib.ScreenClosedReason.ServerClosed) {
                // 所有模式都被禁用时，提示并回滚为默认启用状态
                const flags = switches.map(item => settings.mapEnabled[item.key] as boolean);
                if (flags.every(flag => flag === false)) {
                    warnPlayer(player, { translate: "message.settings.warning.allModesDisabled" });
                    settings.mapEnabled = new BedwarsSettings().mapEnabled;
                    return;
                }
                BedwarsSettings.save();
            }
            if (reason !== lib.ScreenClosedReason.UserBusy) back();
        };
        /** 杂项设置
         * @param player 要显示设置的玩家
         * @param back 返回上一页的回调
         */
        const miscellaneousSettings = async (player: Player, back: () => void) => {
            /** 始终取当前的杂项设置对象 */
            const misc = () => settings.miscellaneous;

            const form = new lib.CustomForm(player, "杂项设置", "modal");
            form.header("杂项设置")
                .label("控制一些杂项设置。")
                .label("§7按下右上角的「x」以返回上一页。")
                .divider()
                .toggle(
                    "破坏原版方块",
                    v => {
                        misc().adminCanBreakBlocks = v;
                    },
                    {
                        default: misc().adminCanBreakBlocks,
                        tooltip: `创造模式的管理员玩家能否破坏原版方块。当前值：§a${misc().adminCanBreakBlocks}`,
                    },
                )
                .toggle(
                    "虚空可扔物品",
                    v => {
                        misc().playerCanThrowItemsInVoid = v;
                    },
                    {
                        default: misc().playerCanThrowItemsInVoid,
                        tooltip: `在虚空中掉落的玩家是否允许扔出物品。当前值：§a${misc().playerCanThrowItemsInVoid}`,
                    },
                )
                .slider(
                    "恢复饥饿值间隔",
                    v => {
                        misc().saturationInterval = v;
                    },
                    1,
                    10,
                    {
                        step: 1,
                        default: misc().saturationInterval,
                        tooltip: `每隔多久尝试恢复一次饥饿值。单位：秒。当前值：§a${misc().saturationInterval}`,
                    },
                )
                .textField(
                    "信息板末行信息",
                    v => {
                        misc().infoboardLastLine = v;
                    },
                    {
                        default: misc().infoboardLastLine,
                        tooltip: `在右侧信息板的最后一行显示的内容。当前值：§a${misc().infoboardLastLine}`,
                    },
                )
                .toggle(
                    "购买物品通知",
                    v => {
                        misc().purchaseInformation = v;
                    },
                    {
                        default: misc().purchaseInformation,
                        tooltip: `在购买物品类物品后，是否通知玩家。当前值：§a${misc().purchaseInformation}`,
                    },
                )
                .toggle(
                    "恢复默认设置",
                    v => {
                        if (v) settings.miscellaneous = new BedwarsSettings().miscellaneous;
                    },
                    { tooltip: "将上述选项设置为我们预设的默认设置。", default: false },
                );

            const reason = await form.show();

            if (reason === lib.ScreenClosedReason.ServerClosed) {
                // 根据虚空可扔物品开关，注册或移除对应时间线
                if (settings.miscellaneous.playerCanThrowItemsInVoid) system.mode.timelineStopPlayerThrowItemInVoid();
                else lib.gameSystem.unsubscribeTimeline("stopPlayerThrowItemInVoid");
                // 饥饿值间隔变化后重建通用时间线
                lib.gameSystem.unsubscribeTimeline("general");
                system.mode.functionGeneral();
                BedwarsSettings.save();
            }
            if (reason !== lib.ScreenClosedReason.UserBusy) back();
        };
        /** 开发者设置
         * @param player 要显示设置的玩家
         * @param back 返回上一页的回调
         */
        const developerSettings = async (player: Player, back: () => void) => {
            const form = new lib.CustomForm(player, "开发者设置", "modal");
            form.header("开发者设置")
                .label("快速设置一些开发者内容。当心！它们可能会很危险！")
                .label("§7按下右上角的「x」以返回上一页。")
                .divider()
                .toggle(
                    "开启调试模式",
                    v => {
                        settings.developer.debugMode = v;
                    },
                    {
                        default: settings.developer.debugMode,
                        tooltip: `启用调试模式，这将包括：单人模式、最快的地图清除和加载速度、关闭无效队伍检测等。§c如果你不清楚这在做什么，请勿开启！§f当前值：§a${settings.developer.debugMode}`,
                    },
                );

            const reason = await form.show();

            if (reason === lib.ScreenClosedReason.ServerClosed) {
                // 开启调试模式时，一并放宽各项限制
                if (settings.developer.debugMode === true) {
                    settings.waiting.minPlayerCount = 1;
                    settings.reload.clearSpeed = 6;
                    settings.reload.loadSpeed = 6;
                    settings.invalidTeam.enableTest = false;
                    settings.waiting.gameStartWaitingTime = 0;
                }
                // 若当前正在清除地图中，重新注册时间线
                if (system.gameStage == 0) {
                    lib.gameSystem.unsubscribeTimeline("clearMap");
                    system.mode.timelineClearMap();
                }
                BedwarsSettings.save();
            }
            if (reason !== lib.ScreenClosedReason.UserBusy) back();
        };

        /** 关于页面
         * @param player 要显示的玩家
         * @param back 返回上一页的回调
         */
        const aboutPage = async (player: Player, back: () => void) => {
            const form = new lib.CustomForm(player, "关于", "action");
            form.header("关于")
                .label("§7按下右上角的「x」以返回上一页。")
                .divider()
                .label("§l作者")
                .label("一只卑微的量筒")
                .divider()
                .label("§l出品")
                .label("极筑工坊")
                .divider()
                .label("§l版本")
                .label(`${system.version}`)
                .divider()
                .label("§l测试员（1.0版本）")
                .label(
                    "巴豆、星辰、龙龙、烟雨、小飞侠、文雨、火卫三、鸽子、月、硫化银、鱼周、白洲梓、lanos、Dull、小意、辉金、十三酱、小面包、鱼、虾皮、小鼠、蒙德人、祉语、帕、吴鸡哥、星空、基岩、沫尘、创哲宇、牢土、玖、小鸟、书豪、擺给、千里、han、条形马、laolu、墨、怡柔、star、闲鱼",
                )
                .divider()
                .label("§l测试员（1.1版本）")
                .label(
                    "巴豆、硫化银、文雨、小飞侠、鸽子、绿叶、橘子、火卫三、祉语、南瓜汁、小鼠、lanos、比翼鸟、蒙德人、星辰、抖抖抖、烟雨、龙龙、Panda、十三酱、帕、塞拉、海王星、鱼周、基岩、xsg、Cuzy、千里、墨",
                )
                .divider()
                .label("§l特别鸣谢")
                .label("祉语（感谢提供服务器！）")
                .label("辉金（为我们提供了远古的测试素材！）")
                .label(`还有正在玩游戏的你 —— ${player.name}，感谢你的游玩！`);

            const reason = await form.show();
            if (reason !== lib.ScreenClosedReason.UserBusy) back();
        };

        /** 更新日志页面
         * @param player 要显示的玩家
         * @param back 返回上一页的回调
         */
        const updateLogPage = async (player: Player, back: () => void) => {
            /** 显示某个版本的更新日志
             * @param title 页面标题
             * @param entries 该版本的日志条目
             */
            const showVersion = (title: string, entries: string[]) => {
                const page = new lib.CustomForm(player, title, "action");
                page.header(title).label("§7按下右上角的「x」以返回上一页。").divider();
                entries.forEach(text => page.label(text));
                page.show().then(reason => {
                    if (reason !== lib.ScreenClosedReason.UserBusy) updateLogPage(player, back);
                });
            };

            const form = new lib.CustomForm(player, "更新日志", "action");
            form.header("更新日志")
                .label("查看本附加包的更新内容。")
                .label("§7按下右上角的「x」以返回上一页。")
                .divider()
                .button("1.0版本", () => {
                    form.close();
                    showVersion("1.0版本更新日志", data.updateLog.version1_0);
                })
                .button("1.1版本", () => {
                    form.close();
                    showVersion("1.1版本更新日志", data.updateLog.version1_1);
                })
                .button(
                    `§c${system.version}（最新测试版）`,
                    () => {
                        form.close();
                        showVersion(`${system.version}（最新测试版）更新日志`, data.updateLog.versionTest);
                    },
                    { visible: !system.isReleaseVersion },
                );

            const reason = await form.show();
            if (reason !== lib.ScreenClosedReason.UserBusy) back();
        };

        /** 游戏前设置菜单
         * @param player 要显示的玩家
         * @param back 返回上一页的回调
         */
        const beforeGamingMenu = async (player: Player, back: () => void) => {
            const form = new lib.CustomForm(player, "游戏前设置", "action");
            form.header("游戏前设置")
                .label("控制游戏开始前的运行逻辑。")
                .label("§7按下右上角的「x」以返回上一页。")
                .divider()
                .button(
                    "地图重置设置...",
                    () => {
                        form.close();
                        reloadSettings(player, () => beforeGamingMenu(player, back));
                    },
                    { imageDetails: { imageSrc: "textures/ui/world_glyph_color" } },
                )
                .label("§7控制地图的清空速度和加载速度。")
                .button(
                    "等待设置...",
                    () => {
                        form.close();
                        waitingSettings(player, () => beforeGamingMenu(player, back));
                    },
                    { imageDetails: { imageSrc: "textures/items/clock_item" } },
                )
                .label("§7控制游戏允许的最小人数、最大人数和等待所需的时间。")
                .button(
                    "组队设置...",
                    () => {
                        form.close();
                        assignTeamSettings(player, () => beforeGamingMenu(player, back));
                    },
                    { imageDetails: { imageSrc: "textures/ui/multiplayer_glyph_color" } },
                )
                .label("§7控制开始游戏时系统如何组队，以及是否允许玩家自己选择队伍。");

            const reason = await form.show();
            if (reason !== lib.ScreenClosedReason.UserBusy) back();
        };

        /** 游戏内设置菜单
         * @param player 要显示的玩家
         * @param back 返回上一页的回调
         */
        const gamingMenu = async (player: Player, back: () => void) => {
            const form = new lib.CustomForm(player, "游戏内设置", "action");
            form.header("游戏内设置")
                .label("控制游戏开始后的运行逻辑。")
                .label("§7按下右上角的「x」以返回上一页。")
                .divider()
                .button(
                    "资源设置...",
                    () => {
                        form.close();
                        resourceSettings(player, () => gamingMenu(player, back));
                    },
                    { imageDetails: { imageSrc: "textures/items/iron_ingot" } },
                )
                .label("§7控制各类资源在游戏内的表现。")
                .button(
                    "重生时间设置...",
                    () => {
                        form.close();
                        respawnTimeSettings(player, () => gamingMenu(player, back));
                    },
                    { imageDetails: { imageSrc: "textures/items/clock_item" } },
                )
                .label("§7控制普通玩家和重新进入游戏的玩家的重生时间。")
                .button(
                    "击杀样式设置...",
                    () => {
                        form.close();
                        killStyleSettings(player, () => gamingMenu(player, back));
                    },
                    { imageDetails: { imageSrc: "textures/items/iron_sword" } },
                )
                .label("§7控制玩家在击杀玩家和破坏床后的设置。")
                .button(
                    "无效队伍设置...",
                    () => {
                        form.close();
                        invalidTeamSettings(player, () => gamingMenu(player, back));
                    },
                    { imageDetails: { imageSrc: "textures/blocks/barrier" } },
                )
                .label("§7控制一开始未分配到玩家的队伍如何运行。")
                .button(
                    "旁观模式设置...",
                    () => {
                        form.close();
                        spectatorModeSettings(player, () => gamingMenu(player, back));
                    },
                    { imageDetails: { imageSrc: "textures/items/ender_eye" } },
                )
                .label("§7控制开始游戏前是否允许玩家选择主动观战。");

            const reason = await form.show();
            if (reason !== lib.ScreenClosedReason.UserBusy) back();
        };

        /** 系统设置主菜单
         * @param player 要显示的玩家
         */
        const mainSettingsMenu = async (player: Player) => {
            /** 重新打开主菜单，供子页面返回时调用 */
            const reopen = () => {
                mainSettingsMenu(player);
            };

            const form = new lib.CustomForm(player, "系统设置", "action");
            form.header("系统设置")
                .label(
                    "欢迎来到设置！你可以在这里设置这个附加包的方方面面，例如立刻生成一张特定地图、更改资源生成上限等。来试试吧！>wO",
                )
                .label("§7· 更改完成后，请点击窗口下面的「确认」按钮，按右上角的「x」会使您返回上一页而不作任何更改。")
                .label("§7· 如果您需要调整回默认设置，您可以打开默认设置的开关，然后确认。")
                .label("§7· 设置物品仅限管理员可获取。请确保将您信任的玩家设置为管理员。")
                .divider()
                .button(
                    "游戏前设置...",
                    () => {
                        form.close();
                        beforeGamingMenu(player, reopen);
                    },
                    { imageDetails: { imageSrc: "textures/items/clock_item" } },
                )
                .label("§7控制游戏开始前的运行逻辑，包括地图重置、等待、组队设置。")
                .button(
                    "游戏内设置...",
                    () => {
                        form.close();
                        gamingMenu(player, reopen);
                    },
                    { imageDetails: { imageSrc: "textures/items/bed_red" } },
                )
                .label("§7控制游戏开始后的运行逻辑，包括资源生成、资源生成间隔、重生时间、击杀样式、无效队伍相关设置。")
                .button(
                    "地图启用设置...",
                    () => {
                        form.close();
                        mapEnabledSettings(player, reopen);
                    },
                    { imageDetails: { imageSrc: "textures/items/map_filled" } },
                )
                .label("§7控制系统启用何种模式的地图。")
                .button(
                    "生成地图",
                    () => {
                        form.close();
                        system.showMapGenerateUI(player, reopen);
                    },
                    { imageDetails: { imageSrc: "textures/items/map_empty" } },
                )
                .label("§7立刻生成一张确定的、或随机的新地图。")
                .button(
                    "杂项设置...",
                    () => {
                        form.close();
                        miscellaneousSettings(player, reopen);
                    },
                    { imageDetails: { imageSrc: "textures/items/diamond_pickaxe" } },
                )
                .label("§7控制一些杂项设置。")
                .button(
                    "关于...",
                    () => {
                        form.close();
                        aboutPage(player, reopen);
                    },
                    { imageDetails: { imageSrc: "textures/items/spyglass" } },
                )
                .label("§7查看关于我们的信息。")
                .button(
                    "更新日志...",
                    () => {
                        form.close();
                        updateLogPage(player, reopen);
                    },
                    { imageDetails: { imageSrc: "textures/items/book_writable" } },
                )
                .button(
                    "开发者设置...",
                    () => {
                        form.close();
                        developerSettings(player, reopen);
                    },
                    { imageDetails: { imageSrc: "textures/items/map_settings" }, visible: !system.isReleaseVersion },
                )
                .label("§7快速设置一些开发者内容。当心！它们可能会很危险！", { visible: !system.isReleaseVersion });

            await form.show();
        };

        mainSettingsMenu(player);
    }
}

/** 代表起床战争的设置项。 */
export let settings: BedwarsSettings = new BedwarsSettings();

// ===== 玩家设置 =====
// 这里管理玩家自身的设置。

/** 代表所有玩家设置的可能类型。 */
enum PlayerSettingsType {
    /** 击杀样式设置。 */
    KillStyle = "bedwars:killStyle",

    /** 主动旁观设置。 */
    OptOutSpectate = "bedwars:optOutSpectate",
}

/** 代表主动旁观的所有可能状态。 */
export enum OptOutSpectateState {
    /** 从不旁观。 */
    None = "none",

    /** 仅下局旁观。 */
    NextGame = "nextGame",

    /** 总是旁观。 */
    Always = "always",
}

/** 代表一个起床战争的玩家设置，只对特定玩家生效。 */
export class BedwarsPlayerSettings {
    constructor(type: PlayerSettingsType) {
        this.type = type;
    }

    readonly type: PlayerSettingsType;

    /** 保存玩家设置。
     * @remarks 使用 player.setDynamicProperty，不再使用记分板。
     */
    save(player: Player, value: string | number | boolean) {
        player.setDynamicProperty(this.type, value);
    }

    /** 获取玩家设置。
     * @returns 该玩家保存的值；从未设置过时返回 undefined。
     */
    get(player: Player): string | number | boolean | undefined {
        return player.getDynamicProperty(this.type) as string | number | boolean | undefined;
    }

    /** 对玩家展示设置 UI。 */
    show(player: Player, system?: BedwarsSystem) {
        // TODO 待实现：按 this.type 分派到击杀样式 / 主动旁观的选择界面，
        // 存储改由 save/get 走动态属性（替换原记分板与 spectatorMode:* 标签）。
    }
}

/** 代表起床战争的击杀样式设置，只对特定玩家生效。 */
export const killStyleSettings = new BedwarsPlayerSettings(PlayerSettingsType.KillStyle);

/** 代表起床战争的主动旁观设置，只对特定玩家生效。 */
export const optOutSpectateSettings = new BedwarsPlayerSettings(PlayerSettingsType.OptOutSpectate);
