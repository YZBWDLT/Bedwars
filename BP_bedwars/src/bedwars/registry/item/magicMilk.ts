// *-*-*-*-*-*-* 魔法牛奶 *-*-*-*-*-*-*

import { PlayerUtils } from "../../lib";
import { CountdownEndedReason, ItemShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 魔法牛奶。 */
export const magicMilk: BedwarsItemDefinition = {
    description: {
        id: "magicMilk",
        itemId: "bedwars:magic_milk",
        listenItemUseId: ["bedwars:magic_milk"],
    },
    shopData: {
        category: ItemShopCategory.Utility,
        iconId: "minecraft:milk_bucket",
        price: { resource: ResourceType.Gold, amount: 4 },
        description: [{ text: "使用后，30秒内避免触发陷阱。" }], // [TODO Later] 之后加上文本键名
    },
    components: {
        // 使用物品后，获得 30 秒的倒计时
        itemCompleteUse: (playerData, item) => {
            item.setCountdown(playerData, 30);
            playerData.ablilities.canImmuneTrap = true;
        },

        // 倒计时结束后，提示玩家
        countdownEnded: (playerData, _, __, reason) => {
            playerData.ablilities.canImmuneTrap = false;
            if (reason === CountdownEndedReason.TimeUp)
                PlayerUtils.notify(playerData.player, { message: { translate: "message.magicMilkTimeOut" } });
        },
    },
};
