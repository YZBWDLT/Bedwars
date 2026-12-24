// *-*-*-*-*-*-* 起床战争公共资源 *-*-*-*-*-*-*
// 保存起床战争的各种常用函数与变量，在其他起床战争文件中可引用。

import * as lib from "../lib";
import { GameMode, PlayerPermissionLevel, type Player, type RawMessage } from "@minecraft/server";
import { SpeedMode } from "./settings";
import type { BedwarsTeam } from "./team";

// ===== 变量定义 =====

/** 玩家可破坏的方块。 */
export const breakableVanillaBlocks = [
    "minecraft:bed",
    "minecraft:short_grass",
    "minecraft:ladder",
    "minecraft:sponge",
    "minecraft:wet_sponge",
    "minecraft:fern",
];

// ===== 枚举定义 =====

/** 游戏阶段。 */
export enum GameStage {
    /** 清除阶段，是游戏的第一个阶段，清除全地图。 */
    ClearStage = "clearStage",

    /** 加载阶段，是游戏的第二个阶段，加载新地图。 */
    LoadStage = "loadStage",

    /** 等待阶段，是游戏的第三个阶段，等待玩家，在玩家人数足够后开始游戏。 */
    WaitingStage = "waitingStage",

    /** 游戏阶段，是游戏的第四个阶段，执行游戏的主逻辑。 */
    GamingStage = "gamingStage",

    /** 游戏结束阶段，是游戏的第五个阶段，执行游戏结束后的逻辑。 */
    GameOverStage = "gameOverStage",
}

/** 所有起床战争模式。 */
export enum ModeType {
    /** 经典模式 */
    Classic = "classic",

    /** 夺点模式 */
    Capture = "capture",

    /** 经验模式 */
    Experience = "experience",

    /** 疾速模式 */
    Rush = "rush",
}

/** 所有的队伍 ID。 */
export enum TeamType {
    /** 红队。 */
    Red = "red",

    /** 蓝队。 */
    Blue = "blue",

    /** 黄队。 */
    Yellow = "yellow",

    /** 绿队。 */
    Green = "green",

    /** 粉队。 */
    Pink = "pink",

    /** 青队。 */
    Cyan = "cyan",

    /** 白队。 */
    White = "white",

    /** 灰队。 */
    Gray = "gray",

    /** 紫队。 */
    Purple = "purple",

    /** 棕队。 */
    Brown = "brown",

    /** 橙队。 */
    Orange = "orange",
}

/** 代表玩家的死因。 */
export enum DeathType {
    /** 玩家跌入虚空 */
    Void = "void",

    /** 玩家被普通击杀。 */
    BeKilled = "beKilled",

    /** 玩家被击杀者扔进虚空。 */
    BeKilledVoid = "beKilledVoid",

    /** 玩家被射杀。 */
    BeShot = "beShot",

    /** 玩家被击杀者扔下去摔死。 */
    BeKilledFall = "beKilledFall",

    /** 玩家被其他玩家的傀儡击杀。 */
    BeKilledGolem = "beKilledGolem",
}

/** 商店的所有分类。 */
export enum ShopCategory {
    /** 快速购买。 */
    QuickBuy = "quickBuy",

    /** 方块。 */
    Blocks = "blocks",

    /** 近战。 */
    Melee = "melee",

    /** 盔甲。 */
    Armor = "armor",

    /** 工具。 */
    Tools = "tools",

    /** 远程。 */
    Ranged = "ranged",

    /** 药水。 */
    Potions = "potions",

    /** 实用道具。 */
    Utility = "utility",

    /** 轮换物品。 */
    RotatingItems = "rotatingItems",

    /** 团队升级。 */
    TeamUpgrade = "teamUpgrade",

    /** 团队陷阱。 */
    TeamTrap = "teamTrap",

    /** 团队陷阱状况展示。会在商店内展示当前队伍的团队陷阱的队列。
     * @remarks 请为该目录预留出 3 个槽位。
     */
    TeamTrapDisplay = "teamTrapDisplay",
}

/** 所有的资源类型。 */
export enum ResourceType {
    /** 铁锭。 */
    Iron = "iron",

    /** 金锭。 */
    Gold = "gold",

    /** 钻石。 */
    Diamond = "diamond",

    /** 绿宝石。 */
    Emerald = "emerald",

    /** 经验等级。 */
    Level = "level",
}

/** 物品倒计时结束的原因。 */
export enum CountdownEndedReason {
    /** 倒计时时间到。 */
    TimeUp = "timeUp",

    /** 玩家退出。 */
    PlayerLeft = "playerLeft",

    /** 玩家死亡。 */
    PlayerDied = "playerDied",
}

/** 设置物品的物品 ID。 */
export const settingsItemId = "bedwars:map_settings";

/** 所有资源类型对应的物品 ID。经验等级没有对应的物品。 */
export const resourceItemIds: Partial<Record<ResourceType, string>> = {
    [ResourceType.Iron]: "bedwars:iron_ingot",
    [ResourceType.Gold]: "bedwars:gold_ingot",
    [ResourceType.Diamond]: "bedwars:diamond",
    [ResourceType.Emerald]: "bedwars:emerald",
};

/** 获取资源的展示文本。
 * @deprecated [TODO Later] 之后统一改用语言文件处理资源展示，届时移除本方法。
 */
export function getResourceDisplay(resource: ResourceType): RawMessage {
    const displayData: Record<ResourceType, string> = {
        [ResourceType.Iron]: "§f铁锭",
        [ResourceType.Gold]: "§6金锭",
        [ResourceType.Diamond]: "§b钻石",
        [ResourceType.Emerald]: "§2绿宝石",
        [ResourceType.Level]: "§a经验",
    };
    return { text: displayData[resource] };
}

/** 物品的等级变化的原因。 */
export enum TierChangeReason {
    /** 因玩家死亡导致降级。 */
    DowngradeByDeath = "downgradeByDeath",

    /** 因玩家购买物品而升级。 */
    UpgradeByPurchasingItem = "upgradeByPurchasingItem",

    /** 强行更改等级。 */
    Force = "force",
}

// ===== 常用方法 =====

/** 通知玩家并播放音效。 */
export function informPlayer(player: Player, message: string | RawMessage | (string | RawMessage)[]): void {
    lib.PlayerUtils.notify(player, { message, sound: "note.pling", soundOptions: { pitch: 2 } });
}

/** 警告玩家并播放音效。 */
export function warnPlayer(player: Player, message: string | RawMessage | (string | RawMessage)[]) {
    lib.PlayerUtils.notify(player, { message, sound: "mob.shulker.teleport", soundOptions: { pitch: 0.5 } });
}

/** 通知所有玩家并播放音效。 */
export function informAllPlayers(message: string | RawMessage | (string | RawMessage)[]) {
    lib.PlayerUtils.broadcast({ message, sound: "note.pling", soundOptions: { pitch: 2 } });
}

/** 玩家是否为管理员。 */
export function isOp(player: Player): boolean {
    return player.playerPermissionLevel >= PlayerPermissionLevel.Operator;
}

/** 玩家是否为创造模式的管理员。 */
export function isCreativeOp(player: Player): boolean {
    return isOp(player) && player.getGameMode() === GameMode.Creative;
}

/** 获取结构加载速度 */
export function getSpeedMultiplier(speedMode: SpeedMode): number {
    const multipliers: Record<SpeedMode, number> = {
        [SpeedMode.VerySlow]: 0.25,
        [SpeedMode.Slow]: 0.5,
        [SpeedMode.RelativelySlow]: 0.75,
        [SpeedMode.Medium]: 1,
        [SpeedMode.RelativelyFast]: 1.5,
        [SpeedMode.Fast]: 2,
        [SpeedMode.VeryFast]: 4,
    };
    return multipliers[speedMode];
}

/** 对队内的所有玩家广播陷阱消息。
 * @param trapSnakeCaseId 需要输入陷阱 ID 对应的下划线形式，例如：`blindnessTrap` -> `blindness_trap`。
 */
export function broadcastTrapMessage(team: BedwarsTeam, trapSnakeCaseId: string) {
    team.game.getPlayers({ includeTeams: [team.id] }).forEach(playerData => {
        lib.PlayerUtils.notify(playerData.player, {
            title: { translate: "title.trapTriggered" },
            subtitle: {
                translate: "subtitle.trapTriggered",
                with: { rawtext: [{ translate: `message.bedwars:upgrade_${trapSnakeCaseId}` }] },
            },
        });
        warnPlayer(playerData.player, {
            translate: "message.trapTriggered",
            with: { rawtext: [{ translate: `message.bedwars:upgrade_${trapSnakeCaseId}` }] },
        });
    });
}
