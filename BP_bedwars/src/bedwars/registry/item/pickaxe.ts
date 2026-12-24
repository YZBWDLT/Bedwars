// *-*-*-*-*-*-* 镐子 *-*-*-*-*-*-*
// 镐子用于快速破坏石质方块。
// 镐子是一种具有等级的物品，分别为：I 木镐、II 铁镐、III 金镐、IV 钻石镐。
// 镐子在玩家死亡时会降 1 级。在玩家重生时，会给予对应等级的镐子。
// 镐子必须在商店里逐级提升等级。

import { ItemLockMode } from "@minecraft/server";
import * as lib from "../../lib";
import { ShopCategory, ResourceType, TierChangeReason } from "../../system/common";
import type { BedwarsItem, BedwarsItemDefinition } from "../../system/item";
import type { BedwarsPlayer } from "../../system/player";

/** 移除玩家物品栏中所有等级的镐子。 */
function removePickaxeItems(playerData: BedwarsPlayer, item: BedwarsItem) {
    item.getTierResultIds(playerData).forEach(resultId => {
        lib.ItemUtils.removeItem(playerData.player, { includeTypeId: [resultId] });
    });
}

/** 给予玩家指定等级的镐子。 */
function givePickaxe(playerData: BedwarsPlayer, item: BedwarsItem, tier: number) {
    const resultId = item.getTierResultId(playerData, tier);
    if (!resultId) return;
    lib.ItemUtils.addItem(playerData.player, lib.InventoryType.Inventory, resultId, {
        amount: item.getTierData(tier)?.amount ?? 1,
        itemLock: ItemLockMode.inventory,
        ...item.getTierResultItemOptions(playerData, tier),
    });
}

/** 镐子。 */
export const pickaxe: BedwarsItemDefinition = {
    description: {
        id: "pickaxe",
        alwaysLock: true,
    },
    shopData: {
        category: ShopCategory.Tools,
        iconId: "bedwars:shopitem_wooden_pickaxe",
        displayMode: "singleSlot",
        upgradeMode: "sequential",
        tiers: [
            {
                price: { resource: ResourceType.Iron, amount: 10 },
                resultId: "bedwars:wooden_pickaxe",
                resultItemOptions: { enchantments: [{ id: "efficiency", level: 1 }] },
                iconId: "bedwars:shopitem_wooden_pickaxe",
            },
            {
                price: { resource: ResourceType.Iron, amount: 10 },
                resultId: "bedwars:iron_pickaxe",
                resultItemOptions: { enchantments: [{ id: "efficiency", level: 2 }] },
                iconId: "bedwars:shopitem_iron_pickaxe",
            },
            {
                price: { resource: ResourceType.Gold, amount: 3 },
                resultId: "bedwars:golden_pickaxe",
                resultItemOptions: { enchantments: [{ id: "efficiency", level: 3 }] },
                iconId: "bedwars:shopitem_golden_pickaxe",
            },
            {
                price: { resource: ResourceType.Gold, amount: 6 },
                resultId: "bedwars:diamond_pickaxe",
                resultItemOptions: { enchantments: [{ id: "efficiency", level: 3 }] },
                iconId: "bedwars:shopitem_diamond_pickaxe",
            },
        ],
    },
    components: {
        // 购买升级后，替换为当前等级的镐子
        tierChanged: (playerData, item, reason) => {
            if (reason !== TierChangeReason.UpgradeByPurchasingItem) return;
            removePickaxeItems(playerData, item);
            givePickaxe(playerData, item, item.getTier(playerData));
        },

        // 死亡后降一级，最低保留 1 级
        playerDied: (playerData, item) => {
            const tier = item.getTier(playerData);
            if (tier > 1) item.setTier(playerData, tier - 1, TierChangeReason.DowngradeByDeath);
        },

        // 重生后重新给予当前等级的镐子
        playerRespawned: (playerData, item) => {
            removePickaxeItems(playerData, item);
            givePickaxe(playerData, item, item.getTier(playerData));
        },
    },
};
