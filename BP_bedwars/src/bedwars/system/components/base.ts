// *-*-*-*-*-*-* 起床战争基础组件 *-*-*-*-*-*-*
// 组件是游戏可运行功能的最小单元，游戏通过一个个的组件功能堆砌运行。
// 这里储存所有模式均可使用的组件。

import * as minecraft from "@minecraft/server";
import * as lib from "../../lib";
import type { BedwarsGame } from "../game";
import { breakableVanillaBlocks, isCreativeOp, warnPlayer } from "../common";

export class BedwarsBaseComponent {
    /** 饱和组件，用于为玩家添加饱和效果。 */
    static saturation(game: BedwarsGame) {
        lib.gameSystem.subscribeTimeline(
            "saturation",
            () => {
                lib.PlayerUtils.getAll().forEach(player => player.addEffect("saturation", 1, { amplifier: 19, showParticles: false }));
            },
            20 * game.settings.miscellaneous.saturationInterval,
        );
    }

    /** 阻止玩家破坏不该破坏的方块。 */
    static preventPlayerBreakBlock(game: BedwarsGame) {
        lib.gameSystem.subscribeEvent("general", minecraft.world.beforeEvents.playerBreakBlock, event => {
            // 如果玩家破坏的是非原版方块，终止判断
            const block = event.block;
            if (!block.typeId.includes("minecraft:")) return;

            // 如果玩家破坏的是以下原版方块的一种，终止判断
            if (breakableVanillaBlocks.includes(block.typeId)) return;

            // 判断破坏方块的玩家，如果允许创造模式的管理员破坏方块，则在破坏玩家是创造模式的管理员时终止判断
            const breaker = event.player;
            const adminCanBreakBlocks = game.settings.miscellaneous.adminCanBreakBlocks;
            if (adminCanBreakBlocks && isCreativeOp(breaker)) return;

            // 其余情况，阻止玩家破坏方块并警告玩家
            event.cancel = true;
            minecraft.system.run(() => warnPlayer(breaker, { translate: "message.breakingInvalidBlocks" }));
        });
    }
}
