// *-*-*-*-*-*-* 疯狂矿工 *-*-*-*-*-*-*
// 最高 II 级，为队伍成员提供急迫效果。提供的等级取决于疯狂矿工的等级。

import { ResourceType } from "../../system/common";
import type { TeamUpgradeDefinition } from "../../system/team";

/** 疯狂矿工。 */
export const maniacMiner: TeamUpgradeDefinition = {
    description: {
        id: "maniacMiner",
    },
    shopData: {
        iconId: "bedwars:upgrade_maniac_miner_tier_1",
        description: [{ text: "己方所有成员获得永久急迫效果！" }],
        tiers: [
            {
                iconId: "bedwars:upgrade_maniac_miner_tier_1",
                price: { resource: ResourceType.Diamond, amount: 4 },
                priceInSolo: { resource: ResourceType.Diamond, amount: 2 },
                tierDescription: [{ text: "急迫 I" }],
            },
            {
                iconId: "bedwars:upgrade_maniac_miner_tier_2",
                price: { resource: ResourceType.Diamond, amount: 6 },
                priceInSolo: { resource: ResourceType.Diamond, amount: 4 },
                tierDescription: [{ text: "急迫 II" }],
            },
        ],
    },
    components: {
        applyEffect: upgrade => {
            return { effectId: "haste", amplifier: upgrade.currentTier - 1 };
        },
    },
};
