// *-*-*-*-*-*-* 瀑布 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 瀑布。 */
export const waterfall: MapData = {
    description: { id: "waterfall", name: "瀑布" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 0, y: 63, z: -52 },
                { x: 52, y: 63, z: 0 },
                { x: 0, y: 63, z: 52 },
                { x: -52, y: 63, z: 0 },
            ],
            emeraldSpawner: [
                { x: 12, y: 77, z: 12 },
                { x: 12, y: 77, z: -12 },
                { x: -12, y: 77, z: 12 },
                { x: -12, y: 77, z: -12 },
            ],
            distributeResource: false,
            ironSpawnTimes: 3,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: -33, y: 66, z: -64 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: -34, y: 66, z: -77 },
                    spawnpointLocation: { x: -34, y: 66, z: -74 },
                    chestLocation: { x: -31, y: 66, z: -71 },
                    island: { location: { x: -45, y: 57, z: -84 }, rotation: minecraft.StructureRotation.Rotate180 },
                    flagFrom: { x: -28, y: 86, z: -72 },
                    flagTo: { x: -22, y: 79, z: -74 },
                    trader: [
                        { location: { x: -29, y: 66, z: -73.5 }, rotation: 90, type: "item" },
                        { location: { x: -39, y: 66, z: -73.5 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 33, y: 66, z: -64 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 32, y: 66, z: -77 },
                    spawnpointLocation: { x: 32, y: 66, z: -74 },
                    chestLocation: { x: 35, y: 66, z: -71 },
                    island: { location: { x: 21, y: 57, z: -84 }, rotation: minecraft.StructureRotation.Rotate180 },
                    flagFrom: { x: 38, y: 86, z: -72 },
                    flagTo: { x: 44, y: 79, z: -74 },
                    trader: [
                        { location: { x: 37, y: 66, z: -73.5 }, rotation: 90, type: "item" },
                        { location: { x: 27, y: 66, z: -73.5 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: 64, y: 66, z: -33 },
                    resourceLocation: { x: 77, y: 66, z: -34 },
                    spawnpointLocation: { x: 74, y: 66, z: -34 },
                    chestLocation: { x: 71, y: 66, z: -31 },
                    island: { location: { x: 60, y: 57, z: -45 }, rotation: minecraft.StructureRotation.Rotate270 },
                    flagFrom: { x: 72, y: 86, z: -28 },
                    flagTo: { x: 74, y: 79, z: -22 },
                    trader: [
                        { location: { x: 73.5, y: 66, z: -29 }, rotation: 180, type: "item" },
                        { location: { x: 73.5, y: 66, z: -39 }, rotation: 0, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: 64, y: 66, z: 33 },
                    resourceLocation: { x: 77, y: 66, z: 32 },
                    spawnpointLocation: { x: 74, y: 66, z: 32 },
                    chestLocation: { x: 71, y: 66, z: 35 },
                    island: { location: { x: 60, y: 57, z: 21 }, rotation: minecraft.StructureRotation.Rotate270 },
                    flagFrom: { x: 72, y: 86, z: 38 },
                    flagTo: { x: 74, y: 79, z: 44 },
                    trader: [
                        { location: { x: 73.5, y: 66, z: 37 }, rotation: 180, type: "item" },
                        { location: { x: 73.5, y: 66, z: 27 }, rotation: 0, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Cyan,
                    bedLocation: { x: 33, y: 66, z: 64 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 34, y: 66, z: 77 },
                    spawnpointLocation: { x: 34, y: 66, z: 74 },
                    chestLocation: { x: 31, y: 66, z: 71 },
                    island: { location: { x: 22, y: 57, z: 60 } },
                    flagFrom: { x: 28, y: 86, z: 72 },
                    flagTo: { x: 22, y: 79, z: 74 },
                    trader: [
                        { location: { x: 29, y: 66, z: 73.5 }, rotation: 270, type: "item" },
                        { location: { x: 39, y: 66, z: 73.5 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.White,
                    bedLocation: { x: -33, y: 66, z: 64 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: -32, y: 66, z: 77 },
                    spawnpointLocation: { x: -32, y: 66, z: 74 },
                    chestLocation: { x: -35, y: 66, z: 71 },
                    island: { location: { x: -44, y: 57, z: 60 } },
                    trader: [
                        { location: { x: -37, y: 66, z: 73.5 }, rotation: 270, type: "item" },
                        { location: { x: -27, y: 66, z: 73.5 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Pink,
                    bedLocation: { x: -64, y: 66, z: 33 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -77, y: 66, z: 34 },
                    spawnpointLocation: { x: -74, y: 66, z: 34 },
                    chestLocation: { x: -71, y: 66, z: 31 },
                    island: { location: { x: -84, y: 57, z: 22 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: -72, y: 86, z: 28 },
                    flagTo: { x: -74, y: 79, z: 22 },
                    trader: [
                        { location: { x: -73.5, y: 66, z: 29 }, rotation: 0, type: "item" },
                        { location: { x: -73.5, y: 66, z: 39 }, rotation: 180, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Gray,
                    bedLocation: { x: -64, y: 66, z: -33 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -77, y: 66, z: -32 },
                    spawnpointLocation: { x: -74, y: 66, z: -32 },
                    chestLocation: { x: -71, y: 66, z: -35 },
                    island: { location: { x: -84, y: 57, z: -44 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: -72, y: 86, z: -38 },
                    flagTo: { x: -74, y: 79, z: -44 },
                    trader: [
                        { location: { x: -73.5, y: 66, z: -37 }, rotation: 0, type: "item" },
                        { location: { x: -73.5, y: 66, z: -27 }, rotation: 180, type: "teamUpgrade" },
                    ],
                },
            ],
            healPoolRadius: 12,
            islandLoadTime: 2,
        },
        island: [
            { id: "center_island_1", loadTime: 15, islandData: [{ location: { x: -58, y: 45, z: -58 } }] },
            { id: "center_island_2", loadTime: 16, islandData: [{ location: { x: -58, y: 45, z: 0 } }] },
            { id: "center_island_3", loadTime: 15, islandData: [{ location: { x: 1, y: 45, z: 0 } }] },
            { id: "center_island_4", loadTime: 15, islandData: [{ location: { x: 1, y: 45, z: -58 } }] },
        ],
        size: { heightLimitMax: 102, heightLimitMin: 57 },
    },
};
