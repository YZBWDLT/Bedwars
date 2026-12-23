// *-*-*-*-*-*-* 反击陷阱 *-*-*-*-*-*-*
// 给予基地附近的队友 15 秒的速度 II 与跳跃提升 II 效果。

import * as lib from "../../lib";
import { broadcastTrapMessage } from "../../system/common";
import type { TeamTrapDefinition } from "../../system/team";

/** 反击陷阱。 */
export const counterOffensiveTrap: TeamTrapDefinition = {
    description: {
        id: "counterOffensiveTrap",
    },
    shopData: {
        description: [{ text: "赋予基地附近的队友速度 II 与跳跃提升 II" }, { text: "效果，持续15秒。" }],
        iconId: "bedwars:upgrade_counter_offensive_trap",
    },
    components: {
        onEnemyEntered: (enemy, trap) => {
            const team = trap.team;
            broadcastTrapMessage(team, "counter_offensive_trap");
            // 对在床附近的玩家施加效果
            trap.game
                .getPlayers({ includeTeams: [team.id] })
                .filter(alivePlayer => lib.EntityUtils.isNearby(alivePlayer.player, team.bedLocation, 25))
                .forEach(alivePlayer => {
                    alivePlayer.player.addEffect("jump_boost", 300, { amplifier: 1 });
                    alivePlayer.player.addEffect("speed", 300, { amplifier: 1 });
                });
        },
    },
};
