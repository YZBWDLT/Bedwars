// *-*-*-*-*-*-* 末地石 *-*-*-*-*-*-*
// 末地石是一种常用的保护床的方块。

import { ShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 末地石。 */
export const endStone: BedwarsItemDefinition = {
    description: {
        id: "endStone",
    },
    shopData: {
        category: ShopCategory.Blocks,
        iconId: "bedwars:shopitem_end_stone",
        description: [{ text: "用于保卫床的坚固方块。" }],
        price: { resource: ResourceType.Iron, amount: 24 },
        resultId: "bedwars:end_stone",
        amount: 12,
        isQuickBuy: true,
    },
    components: {},
};
