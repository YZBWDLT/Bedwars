// *-*-*-*-*-*-* 木板 *-*-*-*-*-*-*
// 木板是一种常用的保护床的方块。

import { ShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 木板。 */
export const planks: BedwarsItemDefinition = {
    description: {
        id: "planks",
    },
    shopData: {
        category: ShopCategory.Blocks,
        iconId: "bedwars:shopitem_oak_planks",
        description: [{ text: "用于保卫床的优质方块。能有效" }, { text: "抵御镐子的破坏。" }],
        price: { resource: ResourceType.Gold, amount: 4 },
        resultId: "bedwars:oak_planks",
        amount: 16,
        isQuickBuy: true,
    },
    components: {},
};
