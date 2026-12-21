// *-*-*-*-*-*-* 力量冲击弓 *-*-*-*-*-*-*
// 呃 。_。 还要我对这东西写介绍吗。

import { ItemShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 力量冲击弓。 */
export const bowPowerPunch: BedwarsItemDefinition = {
    description: {
        id: "bowPowerPunch",
    },
    shopData: {
        category: ItemShopCategory.Ranged,
        iconId: "minecraft:bow",
        price: { resource: ResourceType.Emerald, amount: 6 },
        resultId: "minecraft:bow",
        resultItemOptions: {
            enchantments: [
                { id: "power", level: 1 },
                { id: "punch", level: 1 },
            ],
        },
        isQuickBuy: true,
    },
    components: {},
};
