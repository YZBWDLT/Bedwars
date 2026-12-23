// *-*-*-*-*-*-* 力量弓 *-*-*-*-*-*-*
// 呃 。_。 还要我对这东西写介绍吗。

import { ShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 力量弓。 */
export const bowPower: BedwarsItemDefinition = {
    description: {
        id: "bowPower",
    },
    shopData: {
        category: ShopCategory.Ranged,
        iconId: "bedwars:shopitem_bow_power",
        description: [{ text: "力量 I。" }],
        price: { resource: ResourceType.Gold, amount: 20 },
        resultId: "minecraft:bow",
        resultItemOptions: {
            enchantments: [{ id: "power", level: 1 }],
        },
        isQuickBuy: true,
    },
    components: {},
};
