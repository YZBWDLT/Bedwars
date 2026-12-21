// *-*-*-*-*-*-* 黑曜石 *-*-*-*-*-*-*
// 黑曜石是一种极其坚硬的的保护床的方块。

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

// [TODO Later] 目前，黑曜石无法防止玻璃后方的方块被炸毁。
//              因此，未来需要添加黑曜石的射线检测。对于防爆玻璃也是同理。
