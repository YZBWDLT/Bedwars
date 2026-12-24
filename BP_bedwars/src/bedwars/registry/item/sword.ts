// *-*-*-*-*-*-* 剑 *-*-*-*-*-*-*
// 剑可用于提升玩家的伤害。
// 剑是一种具有等级的物品，分别为：I 木剑、II 石剑、III 铁剑、IV 钻石剑。
// 木剑不可在商店购买。玩家在重生时、或游戏开始时就默认获得木剑。
// 可以在商店购买除木剑外任意等级的剑，并会移除掉木剑。
// 每当玩家购买剑时，都会应用锋利附魔。
// 当团队购买了锋利附魔团队升级时，队内所有玩家都将即刻升级为锋利剑。

import { ItemLockMode } from "@minecraft/server";
import * as lib from "../../lib";
import { ShopCategory, ResourceType, TierChangeReason } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";
import type { BedwarsPlayer } from "../../system/player";

/** 获取玩家的剑的附魔。 */
function getSwordEnchantment(playerData: BedwarsPlayer): lib.EnchantmentInfo[] {
    const sharpnessTier = playerData.team?.getTeamUpgrade("sharpenedSwords")?.currentTier ?? 0;
    return sharpnessTier > 0 ? [{ id: "sharpness", level: sharpnessTier }] : [];
}

/** 移除掉玩家的木剑。 */
function removeWoodenSword(playerData: BedwarsPlayer) {
    const player = playerData.player;
    lib.ItemUtils.removeItem(playerData.player, { includeTypeId: ["bedwars:wooden_sword"] });
}

/** 剑。 */
export const sword: BedwarsItemDefinition = {
    description: {
        id: "sword",
        initialTier: 1,
    },
    shopData: {
        category: ShopCategory.Melee,
        iconId: "bedwars:shopitem_stone_sword",
        displayMode: "perTier",
        upgradeMode: "any",
        tiers: [
            {
                // 木剑为初始等级，不在商店中出售
                resultId: "bedwars:wooden_sword",
                resultItemOptions: purchaser => ({ enchantments: getSwordEnchantment(purchaser) }),
                iconId: "bedwars:wooden_sword",
            },
            {
                price: { resource: ResourceType.Iron, amount: 10 },
                resultId: "bedwars:stone_sword",
                resultItemOptions: purchaser => ({ enchantments: getSwordEnchantment(purchaser) }),
                iconId: "bedwars:shopitem_stone_sword",
                onPurchased: purchaser => removeWoodenSword(purchaser),
            },
            {
                price: { resource: ResourceType.Gold, amount: 7 },
                resultId: "bedwars:iron_sword",
                resultItemOptions: purchaser => ({ enchantments: getSwordEnchantment(purchaser) }),
                iconId: "bedwars:shopitem_iron_sword",
                onPurchased: purchaser => removeWoodenSword(purchaser),
            },
            {
                price: { resource: ResourceType.Emerald, amount: 3 },
                priceInSolo: { resource: ResourceType.Emerald, amount: 4 },
                resultId: "bedwars:diamond_sword",
                resultItemOptions: purchaser => ({ enchantments: getSwordEnchantment(purchaser) }),
                iconId: "bedwars:shopitem_diamond_sword",
                onPurchased: purchaser => removeWoodenSword(purchaser),
            },
        ],
    },
    components: {
        // 重生后给予木剑
        playerRespawned: (playerData, item) => {
            item.setTier(playerData, 1, TierChangeReason.DowngradeByDeath);
            lib.ItemUtils.addItem(playerData.player, lib.InventoryType.Inventory, "bedwars:wooden_sword", {
                amount: 1,
                itemLock: ItemLockMode.inventory,
                enchantments: getSwordEnchantment(playerData),
            });
        },
    },
};
