// *-*-*-*-*-*-* 海绵 *-*-*-*-*-*-*
// 海绵是一种可用于吸水的方块。
// 会给予原版的海绵，而不是自定义方块。

import { ItemShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 海绵。 */
export const sponge: BedwarsItemDefinition = {
    description: {
        id: "sponge",
    },
    shopData: {
        category: ItemShopCategory.Utility,
        iconId: "minecraft:sponge",
        description: [{ text: "用于吸收水分。" }],
        price: { resource: ResourceType.Gold, amount: 3 },
        priceInSolo: { resource: ResourceType.Gold, amount: 2 },
        resultId: "minecraft:sponge",
        amount: 4,
    },
    components: {},
};
