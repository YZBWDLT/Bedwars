// *-*-*-*-*-*-* 搭桥蛋 *-*-*-*-*-*-*
// 搭桥蛋是一种实用道具。
// 掷出后，会沿飞行轨迹在下方生成投掷者队伍颜色的羊毛桥。

import * as lib from "../../lib";
import { ShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";
import type { BedwarsGame } from "../../system/game";

/** 构成桥面的水平偏移量。 */
const bridgeOffsets = [-1, 0, 1];

/** 每游戏刻更新一次所有飞行中的搭桥蛋，并在其下方生成桥面。 */
function buildBridge(game: BedwarsGame): boolean {
    const bridgeEggs = lib.EntityUtils.getType("bedwars:bridge_egg");
    bridgeEggs.forEach(bridgeEgg => {
        // 获取搭桥蛋的掷出者
        const thrower = bridgeEgg.getComponent("minecraft:projectile")?.owner;
        if (!thrower || thrower.typeId !== "minecraft:player") {
            bridgeEgg.remove();
            return;
        }

        // 获取掷出者的起床战争信息与队伍
        const throwerData = game.players.find(playerData => playerData.player.id === thrower.id);
        const team = throwerData?.team;
        if (!team) {
            bridgeEgg.remove();
            return;
        }

        // 如果超界，则直接移除搭桥蛋
        if (game.map.projectileOutOfBorder(bridgeEgg, -5)) return;

        // 每游戏刻在搭桥蛋下方生成 3×3 的羊毛桥面，每个位置有 60% 的概率放置
        bridgeOffsets.forEach(offsetX =>
            bridgeOffsets.forEach(offsetZ => {
                const placingLocation = lib.Vector3Utils.add(bridgeEgg.location, offsetX, -2, offsetZ);
                if (placingLocation.y < game.map.heightLimitMin) return; // 不放置在最低限度之下
                if (Math.random() > 0.6) return; // 按照 60% 的完整度放置
                if (game.map.locationInSafeArea(placingLocation)) return; // 不放置在安全区
                lib.BlockUtils.fill(
                    { id: `bedwars:${team.id}_wool`, from: placingLocation, to: placingLocation },
                    { blockFilter: { includeTypes: ["minecraft:air"] } },
                    bridgeEgg.dimension.id,
                );
            }),
        );

        lib.PlayerUtils.getAll().forEach(player => player.playSound("random.pop", { location: bridgeEgg.location }));
    });
    return bridgeEggs.length > 0;
}

/** 搭桥蛋。 */
export const bridgeEgg: BedwarsItemDefinition = {
    description: {
        id: "bridgeEgg",
    },
    shopData: {
        category: ShopCategory.Utility,
        iconId: "bedwars:shopitem_bridge_egg",
        description: [{ text: "扔出蛋后，会在其飞行轨迹上生成一座桥。" }],
        price: { resource: ResourceType.Emerald, amount: 1 },
        resultId: "bedwars:bridge_egg",
    },
    components: {
        // 搭桥蛋掷出后，每游戏刻为其生成桥面
        projectileThrown: {
            triggerIds: ["bedwars:bridge_egg"],
            run: playerData => {
                const game = playerData.game;
                lib.gameSystem.subscribeTimeline("bedwars:bridgeEggBridgeBuilder", () => buildBridge(game));
            },
        },
    },
};
