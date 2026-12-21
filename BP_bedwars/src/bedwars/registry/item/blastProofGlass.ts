// *-*-*-*-*-*-* 防爆玻璃 *-*-*-*-*-*-*
// 防爆玻璃不会在爆炸中被破坏。

import { ItemShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 防爆玻璃。 */
export const blastProofGlass: BedwarsItemDefinition = {
    description: {
        id: "blastProofGlass",
    },
    shopData: {
        category: ItemShopCategory.Blocks,
        iconId: "minecraft:white_stained_glass",
        description: [{ text: "免疫爆炸。" }],
        price: { resource: ResourceType.Iron, amount: 12 },
        resultId: purchaser => `bedwars:${purchaser.team?.id ?? "white"}_blast_proof_glass`,
        amount: 4,
    },
    components: {},
};

// [TODO Later] 目前，防爆玻璃无法防止玻璃后方的方块被炸毁。
//              因此，未来需要添加防爆玻璃的射线检测。
