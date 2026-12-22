// *-*-*-*-*-*-* 羊毛 *-*-*-*-*-*-*
// 羊毛是一种常见的搭路方块。
// 在购买羊毛时，会根据玩家的队伍自动获得对应颜色的羊毛。
// 在疾速模式下，玩家可以在搭桥模式下快速搭桥。

import { Direction, system } from "@minecraft/server";
import * as lib from "../../lib";
import { ItemShopCategory, ResourceType, TeamType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 羊毛。 */
export const wool: BedwarsItemDefinition = {
    description: {
        id: "wool",
    },
    shopData: {
        category: ItemShopCategory.Blocks,
        iconId: "minecraft:white_wool",
        description: [{ text: "可用于搭桥穿越岛屿。搭出的桥的颜色会对应你的队伍颜色。" }],
        price: { resource: ResourceType.Iron, amount: 4 },
        resultId: purchaser => `bedwars:${purchaser.team?.id ?? "white"}_wool`,
        amount: 16,
        isQuickBuy: true,
    },
    components: {
        // 玩家快速搭桥
        interactWithBlock: {
            triggerIds: Object.values(TeamType).map(teamId => `bedwars:${teamId}_wool`),
            run: (playerData, _, block, blockFace) => {
                // 如果玩家没有快速搭桥能力，终止运行
                if (!playerData.ablilities.canBridge) return;

                (async () => {
                    // 依次沿放置面方向延伸 5 个羊毛
                    for (const offset of [1, 2, 3, 4, 5]) {
                        /** 当前延伸方块的放置位置。 */
                        const placeLocation = {
                            [Direction.Down]: lib.Vector3Utils.down(block.location, offset),
                            [Direction.East]: lib.Vector3Utils.east(block.location, offset),
                            [Direction.North]: lib.Vector3Utils.north(block.location, offset),
                            [Direction.South]: lib.Vector3Utils.south(block.location, offset),
                            [Direction.Up]: lib.Vector3Utils.up(block.location, offset),
                            [Direction.West]: lib.Vector3Utils.west(block.location, offset),
                        }[blockFace];

                        // 如果放置面朝上且有玩家在上方（即玩家竖直上搭），则终止延伸
                        if (
                            blockFace === Direction.Up &&
                            lib.PlayerUtils.getNearby(lib.Vector3Utils.center(placeLocation), 0.5, block.dimension).length > 0
                        )
                            break;

                        // 如果要放置的位置在安全区内，跳过该位置
                        if (playerData.game.map.locationInSafeArea(placeLocation)) continue;

                        // 如果要放置的位置低于高度下限，跳过该位置
                        if (placeLocation.y < playerData.game.map.heightLimitMin) continue;

                        // 否则，开始放置方块
                        lib.BlockUtils.fill(
                            { id: block.typeId, from: placeLocation, to: placeLocation },
                            { blockFilter: { includeTypes: ["minecraft:air"] } },
                            block.dimension.id,
                        );
                        block.dimension.playSound("use.cloth", placeLocation);
                        await system.waitTicks(2);
                    }
                })();
            },
        },
    },
};
