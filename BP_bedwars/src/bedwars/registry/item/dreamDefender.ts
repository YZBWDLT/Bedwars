// *-*-*-*-*-*-* 梦境守护者 *-*-*-*-*-*-*
// 梦境守护者是一种实用道具。
// 使用后，会在目标位置生成一只属于使用者队伍的铁傀儡，持续 4 分钟。

import * as minecraft from "@minecraft/server";
import * as lib from "../../lib";
import { ShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 从交互的方块信息获取放置实体的位置。 */
function getPlaceLocation(block: minecraft.Block, blockFace: minecraft.Direction): minecraft.Vector3 {
    return {
        [minecraft.Direction.Up]: lib.Vector3Utils.up(block.location),
        [minecraft.Direction.Down]: lib.Vector3Utils.down(block.location),
        [minecraft.Direction.North]: lib.Vector3Utils.north(block.location),
        [minecraft.Direction.South]: lib.Vector3Utils.south(block.location),
        [minecraft.Direction.West]: lib.Vector3Utils.west(block.location),
        [minecraft.Direction.East]: lib.Vector3Utils.east(block.location),
    }[blockFace];
}

/** 梦境守护者。 */
export const dreamDefender: BedwarsItemDefinition = {
    description: {
        id: "dreamDefender",
        golemData: {
            entityId: "bedwars:iron_golem",
            maxLifeTime: 240,
            barSegments: 10,
        },
    },
    shopData: {
        category: ShopCategory.Utility,
        iconId: "bedwars:shopitem_dream_defender",
        description: [{ text: "铁傀儡帮你守卫基地，" }, { text: "持续4分钟。" }],
        price: { resource: ResourceType.Iron, amount: 120 },
        resultId: "bedwars:dream_defender",
    },
    components: {
        // 玩家使用梦境守护者后，在目标位置生成傀儡并消耗该物品
        interactWithBlock: {
            triggerIds: ["bedwars:dream_defender"],
            run: (playerData, item, block, blockFace) => {
                if (["minecraft:chest", "minecraft:ender_chest"].includes(block.typeId)) return;

                const spawnLocation = getPlaceLocation(block, blockFace);
                const golem = playerData.game.golemManager.add(item, playerData, spawnLocation);
                if (!golem) return;

                if (playerData.player.getGameMode() !== minecraft.GameMode.Creative) {
                    lib.ItemUtils.removeItem(playerData.player, { includeTypeId: ["bedwars:dream_defender"] }, {}, 1);
                }
            },
        },
    },
};
