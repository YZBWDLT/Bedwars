// *-*-*-*-*-*-* 黑曜石 *-*-*-*-*-*-*

import { ItemShopCategory, ModeType, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 黑曜石。 */
export const obsidian: BedwarsItemDefinition = {
    description: {
        id: "obsidian",
    },
    shopData: {
        category: ItemShopCategory.Blocks,
        iconId: "minecraft:obsidian",
        description: [{ text: "百分百保护你的床。" }],
        price: { resource: ResourceType.Emerald, amount: 4 },
        resultId: "bedwars:obsidian",
        amount: 4,
        disabledMode: { [ModeType.Rush]: true },
    },
    components: {},
};
