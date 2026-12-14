// *-*-*-*-*-*-* 起床战争库文件 *-*-*-*-*-*-*
// 保存起床战争的各种常用函数。

import * as lib from "../lib";
import type { Player, RawMessage } from "@minecraft/server";

/** 通知玩家并播放音效。 */
export function informPlayer(player: Player, message: string | RawMessage): void {
    lib.PlayerUtils.notify(player, {
        message,
        sound: "note.pling",
        soundOptions: { pitch: 2, location: player.location },
    });
}
