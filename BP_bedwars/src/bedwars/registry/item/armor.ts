// *-*-*-*-*-*-* 盔甲 *-*-*-*-*-*-*
// 多等级物品示例：同一个物品定义包含多个等级，每个等级在商店中单独占一个槽位，死亡后不降级。

import * as minecraft from "@minecraft/server";
import * as lib from "../../lib";
import { ShopCategory, ResourceType, TierChangeReason } from "../../system/common";
import type { BedwarsItem, BedwarsItemDefinition } from "../../system/item";
import type { BedwarsPlayer } from "../../system/player";

/** 各等级对应的护腿与靴子。等级 1 使用队伍颜色的皮革装备，因此不在此处定义。 */
const armorPiecesByTier: Partial<Record<number, [leggings: string, boots: string]>> = {
    2: ["bedwars:chainmail_leggings", "bedwars:chainmail_boots"],
    3: ["bedwars:iron_leggings", "bedwars:iron_boots"],
    4: ["bedwars:diamond_leggings", "bedwars:diamond_boots"],
};

/** 根据当前等级给予玩家对应的整套盔甲。 */
function applyArmor(playerData: BedwarsPlayer, item: BedwarsItem) {
    const player = playerData.player;
    const teamId = playerData.team?.id ?? "white";

    // 团队升级提供的附魔
    const protectionTier = playerData.team?.getTeamUpgrade("reinforcedArmor")?.currentTier ?? 0;
    const featherFallingTier = playerData.team?.getTeamUpgrade("cushionedBoots")?.currentTier ?? 0;
    const armorEnchantments: lib.EnchantmentInfo[] = protectionTier > 0 ? [{ id: "protection", level: protectionTier }] : [];
    const bootsEnchantments: lib.EnchantmentInfo[] = [
        ...armorEnchantments,
        ...(featherFallingTier > 0 ? [{ id: "feather_falling", level: featherFallingTier }] : []),
    ];

    /** 给予玩家一件装备。 */
    const setEquipment = (itemId: string, slot: minecraft.EquipmentSlot, enchantments: lib.EnchantmentInfo[]) => {
        lib.ItemUtils.equipment.set(player, itemId, slot, {
            itemLock: minecraft.ItemLockMode.slot,
            enchantments,
        });
    };

    // 头盔与胸甲使用队伍颜色
    setEquipment(`bedwars:${teamId}_helmet`, minecraft.EquipmentSlot.Head, armorEnchantments);
    setEquipment(`bedwars:${teamId}_chestplate`, minecraft.EquipmentSlot.Chest, armorEnchantments);

    // 护腿与靴子按照当前等级给予，1 级为队伍颜色的皮革装备
    const [leggingsId, bootsId] = armorPiecesByTier[item.getTier(playerData)] ?? [
        `bedwars:${teamId}_leggings`,
        `bedwars:${teamId}_boots`,
    ];

    setEquipment(leggingsId, minecraft.EquipmentSlot.Legs, armorEnchantments);
    setEquipment(bootsId, minecraft.EquipmentSlot.Feet, bootsEnchantments);
}

/** 盔甲。 */
export const armor: BedwarsItemDefinition = {
    description: {
        id: "armor",
        initialTier: 1,
    },
    shopData: {
        category: ShopCategory.Armor,
        iconId: "bedwars:shopitem_chain_armor",
        displayMode: "perTier",
        upgradeMode: "anyHigher",
        tiers: [
            {
                // 皮革护甲为初始等级，不在商店中出售
                description: [{ text: "每次重生时，会获得皮革护腿和皮革靴子。" }],
                iconId: "bedwars:white_leggings",
            },
            {
                price: { resource: ResourceType.Iron, amount: 24 },
                description: [{ text: "每次重生时，会获得锁链护腿和锁链靴子。" }],
                iconId: "bedwars:shopitem_chain_armor",
            },
            {
                price: { resource: ResourceType.Gold, amount: 12 },
                description: [{ text: "每次重生时，会获得铁护腿和铁靴子。" }],
                iconId: "bedwars:shopitem_iron_armor",
            },
            {
                price: { resource: ResourceType.Emerald, amount: 6 },
                description: [{ text: "每次重生时，会获得钻石护腿和钻石靴子。" }],
                iconId: "bedwars:shopitem_diamond_armor",
            },
        ],
    },
    components: {
        // 升级后立即更新玩家身上的盔甲
        tierChanged: (playerData, item, reason) => {
            if (reason !== TierChangeReason.UpgradeByPurchasingItem && reason !== TierChangeReason.Force) return;
            applyArmor(playerData, item);
        },

        // 重生后重新给予当前等级的盔甲
        playerRespawned: (playerData, item) => applyArmor(playerData, item),
    },
};

// [TODO Later] 之后改用原版的护甲。
