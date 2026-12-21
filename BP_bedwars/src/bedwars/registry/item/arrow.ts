// *-*-*-*-*-*-* 箭 *-*-*-*-*-*-*

import { ItemShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 箭。 */
export const arrow: BedwarsItemDefinition = {
    description: {
        id: "arrow",
    },
    shopData: {
        category: ItemShopCategory.Ranged,
        iconId: "minecraft:arrow",
        description: [],
        price: { resource: ResourceType.Gold, amount: 2 },
        resultId: "minecraft:arrow",
        amount: 6,
        isQuickBuy: true,
    },
    components: {},
};
