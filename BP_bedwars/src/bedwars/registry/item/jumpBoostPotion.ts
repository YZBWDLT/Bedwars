// *-*-*-*-*-*-* 跳跃药水 *-*-*-*-*-*-*
// 速度药水是一种喝下后可给予跳跃效果的药水。

import { ShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 跳跃药水。 */
export const jumpBoostPotion: BedwarsItemDefinition = {
    description: {
        id: "jumpBoostPotion",
    },
    shopData: {
        category: ShopCategory.Potions,
        iconId: "bedwars:shopitem_potion_jump_boost",
        description: [{ text: "§9跳跃提升 V（0:45）。" }],
        price: { resource: ResourceType.Emerald, amount: 1 },
        resultId: "bedwars:potion_jump_boost",
        resultItemOptions: { lore: ["§r§9跳跃提升 V (0:45)"] },
    },
    components: {
        // 喝下药水后，获得 45 秒的跳跃提升 V 效果
        itemCompleteUse: {
            triggerIds: ["bedwars:potion_jump_boost"],
            run: playerData => {
                playerData.player.addEffect("jump_boost", 900, { amplifier: 4 });
            },
        },
    },
};
