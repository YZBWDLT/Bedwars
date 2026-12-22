// *-*-*-*-*-*-* 末影珍珠 *-*-*-*-*-*-*
// 末影珍珠是一种实用道具。
// 掷出后，会在接近地图边界时被移除，防止玩家传送到地图外。

import * as lib from "../../lib";
import { ItemShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 末影珍珠。 */
export const enderPearl: BedwarsItemDefinition = {
    description: {
        id: "enderPearl",
    },
    shopData: {
        category: ItemShopCategory.Utility,
        iconId: "minecraft:ender_pearl",
        description: [{ text: "入侵敌人基地的最快方法。" }],
        price: { resource: ResourceType.Emerald, amount: 4 },
        resultId: "minecraft:ender_pearl",
    },
    components: {
        // 末影珍珠掷出后，每游戏刻检查其是否越过地图边界
        projectileThrown: {
            triggerIds: ["minecraft:ender_pearl"],
            run: playerData => {
                const game = playerData.game;
                lib.gameSystem.subscribeTimeline("bedwars:enderPearlBorderCheck", () => {
                    const enderPearls = lib.EntityUtils.getType("minecraft:ender_pearl");
                    enderPearls.forEach(pearl => game.map.projectileOutOfBorder(pearl, -5, false));
                    return enderPearls.length > 0;
                });
            },
        },
    },
};
