// *-*-*-*-*-*-* 硬化粘土 *-*-*-*-*-*-*
// 硬化粘土是一种常用的保护床的方块。
// 在购买时，会根据玩家的队伍自动获得对应颜色的羊毛。

import { ShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 硬化粘土（陶瓦）。 */
export const stainedHardenedClay: BedwarsItemDefinition = {
    description: {
        id: "stainedHardenedClay",
    },
    shopData: {
        category: ShopCategory.Blocks,
        iconId: "bedwars:shopitem_stained_hardened_clay",
        description: [{ text: "用于保卫床的基础方块。" }],
        price: { resource: ResourceType.Iron, amount: 12 },
        resultId: purchaser => `bedwars:${purchaser.team?.id ?? "white"}_stained_hardened_clay`,
        amount: 16,
    },
    components: {},
};
