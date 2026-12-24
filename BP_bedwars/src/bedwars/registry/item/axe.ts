// *-*-*-*-*-*-* 斧头 *-*-*-*-*-*-*
// 斧子用于快速破坏木质方块。
// 斧子是一种具有等级的物品，分别为：I 木斧、II 石斧、III 铁斧、IV 钻石斧。
// 斧子在玩家死亡时会降 1 级。在玩家重生时，会给予对应等级的斧子。
// 斧子必须在商店里逐级提升等级。

import { ItemLockMode } from "@minecraft/server";
import * as lib from "../../lib";
import { ShopCategory, ResourceType, TierChangeReason } from "../../system/common";
import type { BedwarsItem, BedwarsItemDefinition } from "../../system/item";
import type { BedwarsPlayer } from "../../system/player";

/** 移除玩家物品栏中所有等级的斧头。 */
function removeAxeItems(playerData: BedwarsPlayer, item: BedwarsItem) {
    item.getTierResultIds(playerData).forEach(resultId => {
        lib.ItemUtils.removeItem(playerData.player, { includeTypeId: [resultId] });
    });
}

/** 给予玩家指定等级的斧头。 */
function giveAxe(playerData: BedwarsPlayer, item: BedwarsItem, tier: number) {
    const resultId = item.getTierResultId(playerData, tier);
    if (!resultId) return;

    /** 斧头等级的基本附加选项。 */
    const options = item.getTierResultItemOptions(playerData, tier);

    // 斧头等级附魔与团队锋利附魔
    const sharpnessTier = playerData.team?.getTeamUpgrade("sharpenedSwords")?.currentTier ?? 0;
    const enchantments = [...(options?.enchantments ?? []), ...(sharpnessTier > 0 ? [{ id: "sharpness", level: sharpnessTier }] : [])];

    lib.ItemUtils.addItem(playerData.player, lib.InventoryType.Inventory, resultId, {
        amount: item.getTierData(tier)?.amount ?? 1,
        itemLock: ItemLockMode.inventory,
        ...options,
        enchantments,
    });
}

/** 斧头。 */
export const axe: BedwarsItemDefinition = {
    description: {
        id: "axe",
        alwaysLock: true,
    },
    shopData: {
        category: ShopCategory.Tools,
        iconId: "bedwars:shopitem_wooden_axe",
        displayMode: "singleSlot",
        upgradeMode: "sequential",
        tiers: [
            {
                price: { resource: ResourceType.Iron, amount: 10 },
                resultId: "bedwars:wooden_axe",
                resultItemOptions: { enchantments: [{ id: "efficiency", level: 1 }] },
                iconId: "bedwars:shopitem_wooden_axe",
            },
            {
                price: { resource: ResourceType.Iron, amount: 10 },
                resultId: "bedwars:stone_axe",
                resultItemOptions: { enchantments: [{ id: "efficiency", level: 2 }] },
                iconId: "bedwars:shopitem_stone_axe",
            },
            {
                price: { resource: ResourceType.Gold, amount: 3 },
                resultId: "bedwars:iron_axe",
                resultItemOptions: { enchantments: [{ id: "efficiency", level: 2 }] },
                iconId: "bedwars:shopitem_iron_axe",
            },
            {
                price: { resource: ResourceType.Gold, amount: 6 },
                resultId: "bedwars:diamond_axe",
                resultItemOptions: { enchantments: [{ id: "efficiency", level: 3 }] },
                iconId: "bedwars:shopitem_diamond_axe",
            },
        ],
    },
    components: {
        // 购买升级后，替换为当前等级的斧头
        tierChanged: (playerData, item, reason) => {
            if (reason !== TierChangeReason.UpgradeByPurchasingItem) return;
            removeAxeItems(playerData, item);
            giveAxe(playerData, item, item.getTier(playerData));
        },
        // 死亡后降一级，最低保留 1 级
        playerDied: (playerData, item) => {
            const tier = item.getTier(playerData);
            if (tier > 1) item.setTier(playerData, tier - 1, TierChangeReason.DowngradeByDeath);
        },
        // 重生后重新给予当前等级的斧头
        playerRespawned: (playerData, item) => {
            removeAxeItems(playerData, item);
            giveAxe(playerData, item, item.getTier(playerData));
        },
    },
};
