// *-*-*-*-*-*-* 弓 *-*-*-*-*-*-*
// 给予玩家一把弓，不附赠箭。

import { ShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 弓。 */
export const bow: BedwarsItemDefinition = {
    description: {
        id: "bow",
    },
    shopData: {
        category: ShopCategory.Ranged,
        iconId: "bedwars:shopitem_bow",
        description: [],
        price: { resource: ResourceType.Gold, amount: 12 },
        resultId: "minecraft:bow",
        isQuickBuy: true,
    },
    components: {},
};
