// *-*-*-*-*-*-* 治愈池 *-*-*-*-*-*-*
// 最高 I 级，为队伍基地附近的成员提供生命恢复效果。

import { ResourceType } from "../../system/common";
import type { TeamUpgradeDefinition } from "../../system/team";

/** 治愈池。 */
export const healPool: TeamUpgradeDefinition = {
    description: {
        id: "healPool",
    },
    shopData: {
        iconId: "bedwars:upgrade_heal_pool",
        description: [{ text: "基地附近的队伍成员将获得生命恢复效果！" }],
        tiers: [
            {
                price: { resource: ResourceType.Diamond, amount: 3 },
                priceInSolo: { resource: ResourceType.Diamond, amount: 1 },
            },
        ],
    },
    components: {
        applyEffect: upgrade => {
            return { effectId: "regeneration", amplifier: 0, range: upgrade.game.map.healPoolRadius };
        },
    },
};
