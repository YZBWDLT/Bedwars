// *-*-*-*-*-*-* 缓冲靴子 *-*-*-*-*-*-*
// 最高 II 级，为玩家的靴子提供摔落缓冲附魔。

import { EnchantmentType } from "@minecraft/server";
import { ResourceType } from "../../system/common";
import type { TeamUpgradeDefinition } from "../../system/team";

/** 缓冲靴子。 */
export const cushionedBoots: TeamUpgradeDefinition = {
    description: {
        id: "cushionedBoots",
    },
    shopData: {
        iconId: "bedwars:upgrade_cushioned_boots_tier_1",
        description: [{ text: "你队伍的靴子获得了永久摔落缓冲！" }],
        tiers: [
            {
                iconId: "bedwars:upgrade_cushioned_boots_tier_1",
                price: { resource: ResourceType.Diamond, amount: 2 },
                priceInSolo: { resource: ResourceType.Diamond, amount: 1 },
                tierDescription: [{ text: "摔落缓冲 I" }],
            },
            {
                iconId: "bedwars:upgrade_cushioned_boots_tier_2",
                price: { resource: ResourceType.Diamond, amount: 4 },
                priceInSolo: { resource: ResourceType.Diamond, amount: 2 },
                tierDescription: [{ text: "摔落缓冲 II" }],
            },
        ],
    },
    components: {
        applyEnchantments: upgrade => {
            return { level: upgrade.currentTier, type: new EnchantmentType("feather_falling") };
        },
    },
};
