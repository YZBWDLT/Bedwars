// *-*-*-*-*-*-* 团队升级商人 *-*-*-*-*-*-*
// 售卖所有团队升级。

import { ShopCategory } from "../../system/common";
import type { TraderDefinition } from "../../system/shop";

/** 物品商人。 */
export const teamUpgradeTrader: TraderDefinition = {
    description: {
        id: "teamUpgrade",
        ui: {
            enableCategory: false,
            categories: {
                // 团队升级类别：
                // X O O O X X X X X
                // X O O O X X X X X
                // X X X X X X X X X
                [ShopCategory.TeamUpgrade]: [1, 2, 3, 10, 11, 12],

                // 陷阱类别：
                // X X X X X O O O X
                // X X X X X O O O X
                // X X X X X X X X X
                [ShopCategory.TeamTrap]: [5, 6, 7, 14, 15, 16],

                // 陷阱展示类别：
                // X X X X X X X X X
                // X X X X X X X X X
                // X X X O O O X X X
                [ShopCategory.TeamTrapDisplay]: [21, 22, 23],
            },
        },
    },
};
