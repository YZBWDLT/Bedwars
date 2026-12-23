// *-*-*-*-*-*-* 失明陷阱 *-*-*-*-*-*-*
// 给予敌人 8 秒的失明与缓慢效果。

import { broadcastTrapMessage } from "../../system/common";
import type { TeamTrapDefinition } from "../../system/team";

/** 失明陷阱。 */
export const blindnessTrap: TeamTrapDefinition = {
    description: {
        id: "blindnessTrap",
    },
    shopData: {
        description: [{ text: "造成失明与缓慢效果，持续8秒。" }],
        iconId: "bedwars:upgrade_blindness_trap",
    },
    components: {
        onEnemyEntered: (enemy, trap) => {
            broadcastTrapMessage(trap.team, "blindness_trap");
            enemy.player.addEffect("blindness", 160);
            enemy.player.addEffect("slowness", 160);
        },
    },
};
