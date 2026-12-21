// *-*-*-*-*-*-* 末地石 *-*-*-*-*-*-*
// 末地石是一种常用的保护床的方块。

import { ItemShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 末地石。 */
export const endStone: BedwarsItemDefinition = {
    description: {
        id: "endStone",
    },
    shopData: {
        category: ItemShopCategory.Blocks,
        iconId: "minecraft:end_stone",
        description: [{ text: "用于保卫床的坚固方块。" }],
        price: { resource: ResourceType.Iron, amount: 24 },
        resultId: "bedwars:end_stone",
        amount: 12,
        isQuickBuy: true,
    },
    components: {},
};
