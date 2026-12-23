// *-*-*-*-*-*-* TNT *-*-*-*-*-*-*
// TNT 是一种实用道具。
// 在玩家放置后，会立即移除放置的方块并在原位置生成已点燃的 TNT 实体。

import * as lib from "../../lib";
import { ShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** TNT。 */
export const tnt: BedwarsItemDefinition = {
    description: {
        id: "tnt",
    },
    shopData: {
        category: ShopCategory.Utility,
        iconId: "bedwars:shopitem_tnt",
        description: [{ text: "瞬间点燃，适用于摧毁沿途防御工事！" }],
        price: { resource: ResourceType.Gold, amount: 8 },
        priceInSolo: { resource: ResourceType.Gold, amount: 4 },
        resultId: "bedwars:tnt",
        isQuickBuy: true,
    },
    components: {
        // 玩家放置 TNT 后，移除放置的方块并立即生成 TNT 实体
        blockPlaced: {
            triggerIds: ["bedwars:tnt"],
            run: (_playerData, _item, block) => {
                lib.BlockUtils.set({ id: "minecraft:air", location: block.location }, block.dimension.id);
                lib.EntityUtils.add("minecraft:tnt", lib.Vector3Utils.center(block.location), block.dimension.id);
            },
        },
    },
};
