// *-*-*-*-*-*-* 乐园 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 乐园。 */
export const playground: MapData = {
    description: { id: "playground", name: "乐园" },
    components: {
        resource: {
            diamondSpawner: [
                { x: -62, y: 61, z: 0 },
                { x: 0, y: 61, z: -62 },
                { x: 62, y: 61, z: 0 },
                { x: 0, y: 61, z: 62 },
            ],
            emeraldSpawner: [
                { x: 26, y: 70, z: 26 },
                { x: 26, y: 70, z: -26 },
                { x: -26, y: 70, z: 26 },
                { x: -26, y: 70, z: -26 },
            ],
            distributeResource: false,
            ironSpawnTimes: 3,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: -38, y: 62, z: -80 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: -38, y: 62, z: -97 },
                    spawnpointLocation: { x: -38, y: 62, z: -92 },
                    chestLocation: { x: -41, y: 62, z: -89 },
                    island: { location: { x: -51, y: 57, z: -101 }, mirror: minecraft.StructureMirrorAxis.X },
                    flagFrom: { x: -46, y: 58, z: -78 },
                    flagTo: { x: -30, y: 72, z: -99 },
                    trader: [
                        { location: { x: -33, y: 62, z: -93.5 }, rotation: 90, type: "item" },
                        { location: { x: -33, y: 62, z: -90.5 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 38, y: 62, z: -80 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 38, y: 62, z: -97 },
                    spawnpointLocation: { x: 38, y: 62, z: -92 },
                    chestLocation: { x: 41, y: 62, z: -89 },
                    island: { location: { x: 29, y: 57, z: -101 }, mirror: minecraft.StructureMirrorAxis.XZ },
                    flagFrom: { x: 46, y: 58, z: -78 },
                    flagTo: { x: 30, y: 72, z: -99 },
                    trader: [
                        { location: { x: 33, y: 62, z: -90.5 }, rotation: 270, type: "item" },
                        { location: { x: 33, y: 62, z: -93.5 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: 80, y: 62, z: -38 },
                    resourceLocation: { x: 97, y: 62, z: -38 },
                    spawnpointLocation: { x: 92, y: 62, z: -38 },
                    chestLocation: { x: 89, y: 62, z: -41 },
                    island: {
                        location: { x: 76, y: 57, z: -51 },
                        rotation: minecraft.StructureRotation.Rotate90,
                        mirror: minecraft.StructureMirrorAxis.X,
                    },
                    flagFrom: { x: 78, y: 58, z: -46 },
                    flagTo: { x: 99, y: 72, z: -30 },
                    trader: [
                        { location: { x: 93.5, y: 62, z: -33 }, rotation: 180, type: "item" },
                        { location: { x: 90.5, y: 62, z: -33 }, rotation: 180, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: 80, y: 62, z: 38 },
                    resourceLocation: { x: 97, y: 62, z: 38 },
                    spawnpointLocation: { x: 92, y: 62, z: 38 },
                    chestLocation: { x: 89, y: 62, z: 41 },
                    island: {
                        location: { x: 76, y: 57, z: 29 },
                        rotation: minecraft.StructureRotation.Rotate90,
                        mirror: minecraft.StructureMirrorAxis.XZ,
                    },
                    flagFrom: { x: 78, y: 58, z: 46 },
                    flagTo: { x: 99, y: 72, z: 30 },
                    trader: [
                        { location: { x: 90.5, y: 62, z: 33 }, rotation: 0, type: "item" },
                        { location: { x: 93.5, y: 62, z: 33 }, rotation: 0, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Cyan,
                    bedLocation: { x: 38, y: 62, z: 80 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 38, y: 62, z: 97 },
                    spawnpointLocation: { x: 38, y: 62, z: 92 },
                    chestLocation: { x: 41, y: 62, z: 89 },
                    island: { location: { x: 29, y: 57, z: 76 }, mirror: minecraft.StructureMirrorAxis.Z },
                    flagFrom: { x: 46, y: 58, z: 78 },
                    flagTo: { x: 30, y: 72, z: 99 },
                    trader: [
                        { location: { x: 33, y: 62, z: 93.5 }, rotation: 270, type: "item" },
                        { location: { x: 33, y: 62, z: 90.5 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.White,
                    bedLocation: { x: -38, y: 62, z: 80 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: -38, y: 62, z: 97 },
                    spawnpointLocation: { x: -38, y: 62, z: 92 },
                    chestLocation: { x: -41, y: 62, z: 89 },
                    island: { location: { x: -51, y: 57, z: 76 } },
                    trader: [
                        { location: { x: -33, y: 62, z: 90.5 }, rotation: 90, type: "item" },
                        { location: { x: -33, y: 62, z: 93.5 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Pink,
                    bedLocation: { x: -80, y: 62, z: 38 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -97, y: 62, z: 38 },
                    spawnpointLocation: { x: -92, y: 62, z: 38 },
                    chestLocation: { x: -89, y: 62, z: 41 },
                    island: {
                        location: { x: -101, y: 57, z: 29 },
                        rotation: minecraft.StructureRotation.Rotate90,
                        mirror: minecraft.StructureMirrorAxis.Z,
                    },
                    flagFrom: { x: -78, y: 58, z: 46 },
                    flagTo: { x: -99, y: 72, z: 30 },
                    trader: [
                        { location: { x: -93.5, y: 62, z: 33 }, rotation: 0, type: "item" },
                        { location: { x: -90.5, y: 62, z: 33 }, rotation: 0, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Gray,
                    bedLocation: { x: -80, y: 62, z: -38 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -97, y: 62, z: -38 },
                    spawnpointLocation: { x: -92, y: 62, z: -38 },
                    chestLocation: { x: -89, y: 62, z: -41 },
                    island: { location: { x: -101, y: 57, z: -51 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: -78, y: 58, z: -46 },
                    flagTo: { x: -99, y: 72, z: -30 },
                    trader: [
                        { location: { x: -90.5, y: 62, z: -33 }, rotation: 180, type: "item" },
                        { location: { x: -93.5, y: 62, z: -33 }, rotation: 180, type: "teamUpgrade" },
                    ],
                },
            ],
            healPoolRadius: 17,
            islandLoadTime: 1,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 2,
                islandData: [
                    { location: { x: -70, y: 51, z: -26 } },
                    { location: { x: -26, y: 51, z: -70 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: 38, y: 51, z: -26 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: -26, y: 51, z: 38 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            { id: "center_island_1", loadTime: 10, islandData: [{ location: { x: -36, y: 62, z: -36 } }] },
            { id: "center_island_2", loadTime: 1, islandData: [{ location: { x: 28, y: 62, z: -36 } }] },
            { id: "center_island_3", loadTime: 1, islandData: [{ location: { x: -36, y: 62, z: 28 } }] },
            { id: "center_island_4", loadTime: 1, islandData: [{ location: { x: 28, y: 62, z: 28 } }] },
        ],
        size: { heightLimitMax: 87, heightLimitMin: 57 },
        removeItemEntity: ["minecraft:white_carpet"],
    },
};
