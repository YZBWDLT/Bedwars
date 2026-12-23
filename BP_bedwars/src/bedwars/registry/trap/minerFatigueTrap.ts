// *-*-*-*-*-*-* 挖掘疲劳陷阱 *-*-*-*-*-*-*
// 给予敌人 8 秒的挖掘疲劳效果。

import { broadcastTrapMessage } from "../../system/common";
import type { TeamTrapDefinition } from "../../system/team";

/** 挖掘疲劳陷阱。 */
export const minerFatigueTrap: TeamTrapDefinition = {
    description: {
        id: "minerFatigueTrap",
    },
    shopData: {
        description: [{ text: "造成挖掘疲劳效果，持续8秒。" }],
        iconId: "bedwars:upgrade_miner_fatigue_trap",
    },
    components: {
        onEnemyEntered: (enemy, trap) => {
            broadcastTrapMessage(trap.team, "miner_fatigue_trap");
            enemy.player.addEffect("mining_fatigue", 160);
        },
    },
};
