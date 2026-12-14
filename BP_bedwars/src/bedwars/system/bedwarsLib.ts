// *-*-*-*-*-*-* 起床战争库文件 *-*-*-*-*-*-*
// 保存起床战争的各种常用函数。

import * as lib from "../lib";
import type { Player, RawMessage } from "@minecraft/server";

// ===== 死因 =====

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
