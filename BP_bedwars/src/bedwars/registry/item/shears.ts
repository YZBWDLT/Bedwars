// *-*-*-*-*-*-* 剪刀 *-*-*-*-*-*-*
// 剪刀用于快速破坏羊毛。
// 剪刀是一种具有等级的物品，分别为：I 剪刀。
// 剪刀在玩家死亡时不会降级。在玩家重生时，会给予对应等级的剪刀。
// 剪刀必须逐级提升等级。

import { ItemLockMode } from "@minecraft/server";
import * as lib from "../../lib";
import { ShopCategory, ResourceType, TierChangeReason } from "../../system/common";
import type { BedwarsItem, BedwarsItemDefinition } from "../../system/item";
import type { BedwarsPlayer } from "../../system/player";

/** 移除玩家原有的剪刀，并重新给予当前等级的剪刀。 */
function refreshShears(playerData: BedwarsPlayer, item: BedwarsItem) {
    const resultId = item.getTierResultId(playerData, item.getTier(playerData));
    if (!resultId) return;
    item.getTierResultIds(playerData).forEach(tierResultId => {
        lib.ItemUtils.removeItem(playerData.player, { includeTypeId: [tierResultId] });
    });
    lib.ItemUtils.addItem(playerData.player, lib.InventoryType.Inventory, resultId, { itemLock: ItemLockMode.inventory });
}

/** 剪刀。 */
export const shears: BedwarsItemDefinition = {
    description: {
        id: "shears",
        alwaysLock: true,
    },
    shopData: {
        category: ShopCategory.Tools,
        iconId: "bedwars:shopitem_shears",
        displayMode: "singleSlot",
        upgradeMode: "sequential",
        tiers: [
            {
                price: { resource: ResourceType.Iron, amount: 20 },
                resultId: "bedwars:shears",
                description: [{ text: "适用于破坏羊毛，每次重生时会获得剪刀。" }],
            },
        ],
    },
    components: {
        // 购买后给予剪刀
        tierChanged: (playerData, item, reason) => {
            if (reason !== TierChangeReason.UpgradeByPurchasingItem) return;
            refreshShears(playerData, item);
        },

        // 重生后重新给予剪刀
        playerRespawned: (playerData, item) => refreshShears(playerData, item),
    },
};
