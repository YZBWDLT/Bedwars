// *-*-*-*-*-*-* 盔甲强化 *-*-*-*-*-*-*
// 最高 IV 级，可以为玩家的盔甲提供保护附魔。提供的等级取决于盔甲强化的等级。

import { EnchantmentType } from "@minecraft/server";
import { ResourceType } from "../../system/common";
import type { TeamUpgradeDefinition } from "../../system/team";

/** 盔甲强化。 */
export const reinforcedArmor: TeamUpgradeDefinition = {
    description: {
        id: "reinforcedArmor",
    },
    shopData: {
        iconId: "bedwars:upgrade_reinforced_armor_tier_1",
        description: [{ text: "己方所有成员的盔甲将永久获得保护附魔！" }],
        tiers: [
            {
                iconId: "bedwars:upgrade_reinforced_armor_tier_1",
                price: { resource: ResourceType.Diamond, amount: 5 },
                priceInSolo: { resource: ResourceType.Diamond, amount: 2 },
                tierDescription: [{ text: "保护 I" }],
            },
            {
                iconId: "bedwars:upgrade_reinforced_armor_tier_2",
                price: { resource: ResourceType.Diamond, amount: 10 },
                priceInSolo: { resource: ResourceType.Diamond, amount: 4 },
                tierDescription: [{ text: "保护 II" }],
            },
            {
                iconId: "bedwars:upgrade_reinforced_armor_tier_3",
                price: { resource: ResourceType.Diamond, amount: 20 },
                priceInSolo: { resource: ResourceType.Diamond, amount: 8 },
                tierDescription: [{ text: "保护 III" }],
            },
            {
                iconId: "bedwars:upgrade_reinforced_armor_tier_4",
                price: { resource: ResourceType.Diamond, amount: 30 },
                priceInSolo: { resource: ResourceType.Diamond, amount: 16 },
                tierDescription: [{ text: "保护 IV" }],
            },
        ],
    },
    components: {
        applyEnchantments: upgrade => {
            return { level: upgrade.currentTier, type: new EnchantmentType("protection") };
        },
    },
};
