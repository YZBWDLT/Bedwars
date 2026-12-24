// *-*-*-*-*-*-* 水桶 *-*-*-*-*-*-*
// 水桶是一种实用道具。
// 会在使用后清除掉空桶。

import * as lib from "../../lib";
import { ShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 水桶。 */
export const waterBucket: BedwarsItemDefinition = {
    description: {
        id: "waterBucket",
    },
    shopData: {
        category: ShopCategory.Utility,
        iconId: "bedwars:shopitem_water_bucket",
        description: [{ text: "能很好地降低来犯敌人的速度。" }, { text: "也可以抵御来自TNT的伤害。" }],
        price: { resource: ResourceType.Gold, amount: 3 },
        priceInSolo: { resource: ResourceType.Gold, amount: 2 },
        resultId: "minecraft:water_bucket",
    },
    components: {
        // 使用水桶放置水后，移除留下的空桶
        blockPlaced: {
            triggerIds: ["minecraft:water", "minecraft:flowing_water"],
            run: playerData => {
                lib.ItemUtils.removeItem(playerData.player, { includeTypeId: ["minecraft:bucket"] });
            },
        },
    },
};
