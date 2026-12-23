// *-*-*-*-*-*-* 显影陷阱 *-*-*-*-*-*-*
// 显示隐身敌人的位置、名称与队伍名。

import { Player, system } from "@minecraft/server";
import * as lib from "../../lib";
import { warnPlayer } from "../../system/common";
import type { TeamTrapDefinition } from "../../system/team";

/** 显影陷阱。 */
export const revealTrap: TeamTrapDefinition = {
    description: {
        id: "revealTrap",
    },
    shopData: {
        description: [{ text: "显示隐身的玩家，" }, { text: "及其名称与队伍名。" }],
        iconId: "bedwars:upgrade_reveal_trap",
    },
    components: {
        onEnemyEntered: (enemy, trap) => {
            /** 向玩家播放报警音效 */
            const playsound = async (player: Player) => {
                // 合计播放 28 次循环，每次循环播放 1 低 1 高两种音效
                for (let i = 0; i < 28; i++) {
                    player.playSound("note.pling", { pitch: 1.5, location: player.location });
                    await system.waitTicks(2);
                    player.playSound("note.pling", { pitch: 1.7, location: player.location });
                    await system.waitTicks(2);
                }
            };

            // 对入侵者播放音效，并移除入侵者的隐身效果
            playsound(enemy.player);
            enemy.player.removeEffect("invisibility");

            // 对本队玩家播放音效，设置标题并在聊天栏提醒玩家
            trap.game.getPlayers({ includeTeams: [trap.team.id] }).forEach(player => {
                playsound(player.player);
                lib.PlayerUtils.notify(player.player, {
                    title: { translate: "title.trapTriggered.revealTrap" },
                    subtitle: {
                        translate: "subtitle.trapTriggered.revealTrap",
                        with: [`${enemy.team?.getTeamNameWithColor()}`, `${enemy.player.nameTag}`],
                    },
                });
                warnPlayer(player.player, {
                    translate: "message.trapTriggered.revealTrap",
                    with: [`${enemy.team?.getTeamNameWithColor()}`, `${enemy.player.nameTag}`],
                });
            });
        },
    },
};
