// *-*-*-*-*-*-* 梯子 *-*-*-*-*-*-*
// 梯子允许玩家爬到更高处。

import { ShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 梯子。 */
export const ladder: BedwarsItemDefinition = {
    description: {
        id: "ladder",
    },
    shopData: {
        category: ShopCategory.Blocks,
        iconId: "bedwars:shopitem_ladder",
        description: [{ text: "可用于救助在树上卡住的猫。" }],
        price: { resource: ResourceType.Iron, amount: 4 },
        resultId: "minecraft:ladder",
        amount: 8,
    },
    components: {},
};
