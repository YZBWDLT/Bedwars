// *-*-*-*-*-*-* 隐身药水 *-*-*-*-*-*-*
// 隐身药水是一种喝下后可给予跳跃效果的药水。
// 隐身的玩家也会同时隐藏盔甲，但被其他玩家攻击时、或药效结束时，盔甲会显形。

import { ShopCategory, ModeType, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 隐身药水。 */
export const invisibilityPotion: BedwarsItemDefinition = {
    description: {
        id: "invisibilityPotion",
    },
    shopData: {
        category: ShopCategory.Potions,
        iconId: "bedwars:shopitem_potion_invisibility",
        description: [{ text: "§9完全隐身（0:30）。" }],
        price: { resource: ResourceType.Emerald, amount: 2 },
        resultId: "bedwars:potion_invisibility",
        resultItemOptions: { lore: ["§r§9隐身 (0:30)"] },
        isQuickBuy: true,
        disabledMode: { [ModeType.Experience]: true },
    },
    components: {
        // 喝下药水后，获得 30 秒的隐身效果并隐藏盔甲
        itemCompleteUse: {
            triggerIds: ["bedwars:potion_invisibility"],
            run: playerData => {
                playerData.player.addEffect("invisibility", 600, { amplifier: 0 });
                playerData.player.triggerEvent("hide_armor");
            },
        },
    },
};
