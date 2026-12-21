// *-*-*-*-*-*-* 防爆玻璃 *-*-*-*-*-*-*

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

// [TODO Later] 之后需要进一步优化防爆玻璃的表现。
