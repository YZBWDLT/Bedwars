// *-*-*-*-*-*-* 火球 *-*-*-*-*-*-*
// 火球是一种实用道具。
// 掷出后会在命中时爆炸，并令附近的敌方玩家进入受到攻击状态。

import * as lib from "../../lib";
import { ShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 火球。 */
export const fireball: BedwarsItemDefinition = {
    description: {
        id: "fireball",
    },
    shopData: {
        category: ShopCategory.Utility,
        iconId: "bedwars:shopitem_fireball",
        description: [{ text: "右键发射！击飞在桥上行走的敌人！" }],
        price: { resource: ResourceType.Iron, amount: 40 },
        resultId: "bedwars:fireball",
        isQuickBuy: true,
    },
    components: {
        // 火球击中后，令附近的敌方玩家进入受到攻击状态并解除隐身
        projectileHit: {
            triggerIds: ["bedwars:fireball"],
            run: (playerData, item, projectile, hit) => {
                const throwerTeam = playerData.team;
                if (!throwerTeam) return;

                lib.PlayerUtils.getNearby(hit.location, 4, hit.dimension).forEach(player => {
                    const targetData = playerData.game.players.find(candidate => candidate.player.id === player.id);
                    if (!targetData?.team || targetData.team.id === throwerTeam.id) return;
                    targetData.beAttacked(playerData.player);
                });
            },
        },
    },
};
