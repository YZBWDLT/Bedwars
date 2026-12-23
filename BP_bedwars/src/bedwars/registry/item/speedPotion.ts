// *-*-*-*-*-*-* 速度药水 *-*-*-*-*-*-*
// 速度药水是一种喝下后可给予迅捷效果的药水。

import { ShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 速度药水。 */
export const speedPotion: BedwarsItemDefinition = {
    description: {
        id: "speedPotion",
    },
    shopData: {
        category: ShopCategory.Potions,
        iconId: "bedwars:shopitem_potion_speed",
        description: [{ text: "§9速度 II（0:30）。" }],
        price: { resource: ResourceType.Emerald, amount: 1 },
        resultId: "bedwars:potion_speed",
        resultItemOptions: { lore: ["§r§9迅捷 II (0:30)"] },
    },
    components: {
        // 喝下药水后，获得 45 秒的速度 II 效果
        itemCompleteUse: {
            triggerIds: ["bedwars:potion_speed"],
            run: playerData => {
                playerData.player.addEffect("speed", 900, { amplifier: 1 });
            },
        },
    },
};
