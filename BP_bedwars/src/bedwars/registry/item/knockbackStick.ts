// *-*-*-*-*-*-* 击退棒 *-*-*-*-*-*-*
// 击退棒是一根击退效果更强的木棍。

import { ShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 击退棒。 */
export const knockbackStick: BedwarsItemDefinition = {
    description: {
        id: "knockbackStick",
    },
    shopData: {
        category: ShopCategory.Melee,
        iconId: "bedwars:shopitem_knockback_stick",
        price: { resource: ResourceType.Gold, amount: 5 },
        resultId: "bedwars:knockback_stick",
        resultItemOptions: {
            enchantments: [{ id: "knockback", level: 1 }],
        },
    },
    components: {},
};
