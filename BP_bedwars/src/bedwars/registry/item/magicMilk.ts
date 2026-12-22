// *-*-*-*-*-*-* 魔法牛奶 *-*-*-*-*-*-*
// 魔法牛奶是一种实用道具。
// 喝下魔法牛奶后，允许玩家免疫陷阱 30 秒钟。

import { PlayerUtils } from "../../lib";
import { CountdownEndedReason, ItemShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 魔法牛奶。 */
export const magicMilk: BedwarsItemDefinition = {
    description: {
        id: "magicMilk",
    },
    shopData: {
        category: ItemShopCategory.Utility,
        iconId: "minecraft:milk_bucket",
        price: { resource: ResourceType.Gold, amount: 4 },
        resultId: "bedwars:magic_milk",
        description: [{ text: "使用后，30秒内避免触发陷阱。" }],
    },
    components: {
        // 使用物品后，获得 30 秒的倒计时
        itemCompleteUse: {
            triggerIds: ["bedwars:magic_milk"],
            run: (playerData, item) => {
                item.setCountdown(playerData, 30);
                playerData.ablilities.canImmuneTrap = true;
            },
        },

        // 倒计时结束后，提示玩家
        countdownEnded: (playerData, _, reason) => {
            playerData.ablilities.canImmuneTrap = false;
            if (reason === CountdownEndedReason.TimeUp)
                PlayerUtils.notify(playerData.player, { message: { translate: "message.magicMilkTimeOut" } });
        },
    },
};
