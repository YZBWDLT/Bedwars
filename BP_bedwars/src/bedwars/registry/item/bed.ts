// *-*-*-*-*-*-* 夺点模式床 *-*-*-*-*-*-*
// 夺点模式床允许为队伍添加更多的床。
// 仅在夺点模式可用。
// 玩家只能在基岩上放置床。放置床后，周围所有可染色的方块均会被改为该队伍的方块的颜色。
// 更多的床会使得对方队伍的分数更快地减少。
// 当该队伍没有床时，放置一张新床将允许所有已被淘汰的玩家复活。

import * as minecraft from "@minecraft/server";
import * as lib from "../../lib";
import { ItemShopCategory, ModeType, ResourceType, TeamType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 获取放置方块的位置。 */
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

/** 夺点模式床。 */
export const bed: BedwarsItemDefinition = {
    description: {
        id: "bed",
    },
    shopData: {
        category: ItemShopCategory.RotatingItems,
        iconId: "bedwars:red_bed",
        description: [{ text: "在基岩上放置床以夺取点位，" }, { text: "使敌方更快地减少分数！" }],
        price: { resource: ResourceType.Diamond, amount: 2 },
        resultId: purchaser => `bedwars:${purchaser.team?.id ?? TeamType.Red}_bed`,
        disabledMode: {
            [ModeType.Classic]: true,
            [ModeType.Experience]: true,
            [ModeType.Rush]: true,
        },
    },
    components: {
        // 玩家放置床后，占领最近的空床位
        interactWithBlock: {
            triggerIds: ["bedwars:red_bed", "bedwars:blue_bed"],
            run: (playerData, _item, block, blockFace) => {
                const team = playerData.team;
                if (!team) return;
                const game = playerData.game;
                const dimensionId = block.dimension.id;
                const placeLocation = getPlaceLocation(block, blockFace);
                const bedData = game.map.validBeds
                    .filter(validBed => !validBed.team)
                    .find(validBed => lib.Vector3Utils.distance(validBed.location, placeLocation) <= 2);
                if (!bedData) return;

                // 将该床标记为该队伍的床
                bedData.team = team;

                // 替换附近方块的颜色为自己队伍的颜色
                const fillArea = (fromId: string, toId: string) => {
                    lib.BlockUtils.fill(
                        {
                            id: toId,
                            from: lib.Vector3Utils.add(bedData.location, -4, -1, -3),
                            to: lib.Vector3Utils.add(bedData.location, 4, 8, 4),
                        },
                        { blockFilter: { includeTypes: [fromId] } },
                        dimensionId,
                    );
                };
                fillArea("minecraft:white_wool", `minecraft:${team.id}_wool`);
                fillArea("bedwars:white_wool", `bedwars:${team.id}_wool`);
                fillArea("bedwars:white_stained_hardened_clay", `bedwars:${team.id}_stained_hardened_clay`);
                fillArea("bedwars:white_blast_proof_glass", `bedwars:${team.id}_blast_proof_glass`);

                // 重新放置一张床
                lib.StructureUtils.placeAsync(`beds:${team.id}_bed`, bedData.location, { rotation: team.bedRotation }, dimensionId);

                // 通报其他队伍，该队伍获得了一张床，以及当前床的总数
                const bedCount = game.map.getBedCount(team.id).this;
                minecraft.world.sendMessage({
                    translate: "message.capture.bedCaptured",
                    with: { rawtext: [{ translate: `team.${team.id}` }, { text: `${bedCount}` }] },
                });

                // 如果该队伍的床数为 1，则尝试复活该队伍的全体成员
                if (bedCount === 1) {
                    minecraft.world.sendMessage({ translate: "message.respawn.newBed" });
                    team.bedIsExist = true;
                    team.isEliminated = false;
                    game.getPlayers({ includeTeams: [team.id] })
                        .filter(playerData => playerData.isEliminated)
                        .forEach(playerData => {
                            playerData.isEliminated = false;
                            playerData.respawnTime = game.settings.respawnTime.normalPlayers;
                        });
                    // [TODO Later] 玩家重生时间线迁移完成后，在此启动被淘汰玩家的重生倒计时。
                }
            },
        },
    },
};
