// *-*-*-*-*-*-* 物品商人 *-*-*-*-*-*-*
// 售卖所有物品类道具。

import { ShopCategory } from "../../system/common";
import type { TraderDefinition } from "../../system/shop";

/** 物品商人。 */
export const itemTrader: TraderDefinition = {
    description: {
        id: "item",
        ui: {
            enableCategory: true,
            categories: [
                ShopCategory.QuickBuy,
                ShopCategory.Blocks,
                ShopCategory.Melee,
                ShopCategory.Armor,
                ShopCategory.Tools,
                ShopCategory.Ranged,
                ShopCategory.Potions,
                ShopCategory.Utility,
                ShopCategory.RotatingItems,
            ],
        },
    },
};
