// *-*-*-*-*-*-* 金苹果 *-*-*-*-*-*-*
// 金苹果允许玩家快速回血。
// 最多只能提供两颗心的伤害吸收效果，禁止多次叠加。

import { ItemShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 金苹果。 */
export const goldenApple: BedwarsItemDefinition = {
    description: {
        id: "goldenApple",
    },
    shopData: {
        category: ItemShopCategory.Utility,
        iconId: "minecraft:golden_apple",
        description: [{ text: "全面治愈。" }],
        price: { resource: ResourceType.Gold, amount: 3 },
        resultId: "minecraft:golden_apple",
        isQuickBuy: true,
    },
    components: {
        // 吃下金苹果后，控制伤害吸收效果最多维持两颗黄心
        itemCompleteUse: {
            triggerIds: ["minecraft:golden_apple"],
            run: playerData => {
                playerData.player.removeEffect("absorption");
                playerData.player.addEffect("absorption", 2400);
            },
        },
    },
};
