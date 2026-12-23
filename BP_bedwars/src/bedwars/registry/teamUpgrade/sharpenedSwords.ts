// *-*-*-*-*-*-* 锋利附魔 *-*-*-*-*-*-*
// 最高 I 级，可以为玩家的剑和斧提供锋利附魔。

import { EnchantmentType } from "@minecraft/server";
import { ResourceType } from "../../system/common";
import type { TeamUpgradeDefinition } from "../../system/team";

/** 锋利附魔。 */
export const sharpenedSwords: TeamUpgradeDefinition = {
    description: {
        id: "sharpenedSwords",
    },
    shopData: {
        iconId: "bedwars:upgrade_sharpened_swords",
        description: [{ text: "你方所有成员的剑和斧将永久获得锋利I附魔！" }],
        tiers: [
            {
                price: { resource: ResourceType.Diamond, amount: 8 },
                priceInSolo: { resource: ResourceType.Diamond, amount: 4 },
            },
        ],
    },
    components: {
        applyEnchantments: upgrade => {
            return { level: upgrade.currentTier, type: new EnchantmentType("sharpness") };
        },
    },
};
