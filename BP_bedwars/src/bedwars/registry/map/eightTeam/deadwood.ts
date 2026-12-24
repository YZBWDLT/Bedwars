// *-*-*-*-*-*-* 莲叶 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 莲叶。 */
export const deadwood: MapData = {
    description: { id: "deadwood", name: "莲叶" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 55, y: 64, z: 55 },
                { x: -55, y: 64, z: 55 },
                { x: 55, y: 64, z: -55 },
                { x: -55, y: 64, z: -55 },
            ],
            emeraldSpawner: [
                { x: 18, y: 66, z: 18 },
                { x: 18, y: 66, z: -18 },
                { x: -18, y: 66, z: -18 },
                { x: -18, y: 66, z: 18 },
            ],
            ironSpawnTimes: 3,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: -30, y: 64, z: -82 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: -30, y: 66, z: -99 },
                    spawnpointLocation: { x: -30, y: 66, z: -94 },
                    chestLocation: { x: -28, y: 66, z: -92 },
                    island: { location: { x: -41, y: 52, z: -105 }, mirror: minecraft.StructureMirrorAxis.X },
                    flagFrom: { x: -35, y: 68, z: -90 },
                    flagTo: { x: -23, y: 71, z: -93 },
                    trader: [
                        { location: { x: -25, y: 66, z: -93 }, rotation: 90, type: "item" },
                        { location: { x: -34, y: 66, z: -93 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 30, y: 64, z: -82 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 30, y: 66, z: -99 },
                    spawnpointLocation: { x: 30, y: 66, z: -94 },
                    chestLocation: { x: 28, y: 66, z: -92 },
                    island: { location: { x: 19, y: 52, z: -105 }, mirror: minecraft.StructureMirrorAxis.XZ },
                    flagFrom: { x: 35, y: 68, z: -90 },
                    flagTo: { x: 23, y: 71, z: -93 },
                    trader: [
                        { location: { x: 34, y: 66, z: -93 }, rotation: 90, type: "item" },
                        { location: { x: 25, y: 66, z: -93 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: 82, y: 64, z: -30 },
                    resourceLocation: { x: 99, y: 66, z: -30 },
                    spawnpointLocation: { x: 94, y: 66, z: -30 },
                    chestLocation: { x: 92, y: 66, z: -28 },
                    island: {
                        location: { x: 74, y: 52, z: -41 },
                        rotation: minecraft.StructureRotation.Rotate90,
                        mirror: minecraft.StructureMirrorAxis.X,
                    },
                    flagFrom: { x: 90, y: 68, z: -35 },
                    flagTo: { x: 93, y: 71, z: -23 },
                    trader: [
                        { location: { x: 93, y: 66, z: -25 }, rotation: 180, type: "item" },
                        { location: { x: 93, y: 66, z: -34 }, rotation: 0, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: 82, y: 64, z: 30 },
                    resourceLocation: { x: 99, y: 66, z: 30 },
                    spawnpointLocation: { x: 94, y: 66, z: 30 },
                    chestLocation: { x: 92, y: 66, z: 28 },
                    island: {
                        location: { x: 74, y: 52, z: 19 },
                        rotation: minecraft.StructureRotation.Rotate90,
                        mirror: minecraft.StructureMirrorAxis.XZ,
                    },
                    flagFrom: { x: 90, y: 68, z: 35 },
                    flagTo: { x: 93, y: 71, z: 23 },
                    trader: [
                        { location: { x: 93, y: 66, z: 34 }, rotation: 180, type: "item" },
                        { location: { x: 93, y: 66, z: 25 }, rotation: 0, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Cyan,
                    bedLocation: { x: 30, y: 64, z: 82 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 30, y: 66, z: 99 },
                    spawnpointLocation: { x: 30, y: 66, z: 94 },
                    chestLocation: { x: 28, y: 66, z: 92 },
                    island: { location: { x: 19, y: 52, z: 74 }, mirror: minecraft.StructureMirrorAxis.Z },
                    flagFrom: { x: 35, y: 68, z: 90 },
                    flagTo: { x: 23, y: 71, z: 93 },
                    trader: [
                        { location: { x: 25, y: 66, z: 93 }, rotation: 270, type: "item" },
                        { location: { x: 34, y: 66, z: 93 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.White,
                    bedLocation: { x: -30, y: 64, z: 82 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: -30, y: 66, z: 99 },
                    spawnpointLocation: { x: -30, y: 66, z: 94 },
                    chestLocation: { x: -28, y: 66, z: 92 },
                    island: { location: { x: -41, y: 52, z: 74 } },
                    trader: [
                        { location: { x: -34, y: 66, z: 93 }, rotation: 270, type: "item" },
                        { location: { x: -25, y: 66, z: 93 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Pink,
                    bedLocation: { x: -82, y: 64, z: 30 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -99, y: 66, z: 30 },
                    spawnpointLocation: { x: -94, y: 66, z: 30 },
                    chestLocation: { x: -92, y: 66, z: 28 },
                    island: {
                        location: { x: -105, y: 52, z: 19 },
                        rotation: minecraft.StructureRotation.Rotate90,
                        mirror: minecraft.StructureMirrorAxis.Z,
                    },
                    flagFrom: { x: -90, y: 68, z: 35 },
                    flagTo: { x: -93, y: 71, z: 23 },
                    trader: [
                        { location: { x: -93, y: 66, z: 25 }, rotation: 0, type: "item" },
                        { location: { x: -93, y: 66, z: 34 }, rotation: 180, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Gray,
                    bedLocation: { x: -82, y: 64, z: -30 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -99, y: 66, z: -30 },
                    spawnpointLocation: { x: -94, y: 66, z: -30 },
                    chestLocation: { x: -92, y: 66, z: -28 },
                    island: { location: { x: -105, y: 52, z: -41 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: -90, y: 68, z: -35 },
                    flagTo: { x: -93, y: 71, z: -23 },
                    trader: [
                        { location: { x: -93, y: 66, z: -34 }, rotation: 0, type: "item" },
                        { location: { x: -93, y: 66, z: -25 }, rotation: 180, type: "teamUpgrade" },
                    ],
                },
            ],
            healPoolRadius: 20,
            islandLoadTime: 1,
        },
        island: [
            {
                id: "side_island",
                loadTime: 2,
                islandData: [
                    { location: { x: -15, y: 50, z: 50 } },
                    { location: { x: -90, y: 50, z: -15 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: -15, y: 50, z: -90 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: 50, y: 50, z: -15 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            {
                id: "diamond_island",
                loadTime: 2,
                islandData: [
                    { location: { x: -69, y: 57, z: 24 } },
                    { location: { x: -69, y: 57, z: -69 }, mirror: minecraft.StructureMirrorAxis.X },
                    { location: { x: 24, y: 57, z: -69 }, mirror: minecraft.StructureMirrorAxis.XZ },
                    { location: { x: 24, y: 57, z: 24 }, mirror: minecraft.StructureMirrorAxis.Z },
                ],
            },
            { id: "center_island_1", loadTime: 7, islandData: [{ location: { x: -32, y: 50, z: -32 } }] },
            { id: "center_island_2", loadTime: 1, islandData: [{ location: { x: 32, y: 61, z: -5 } }] },
            { id: "center_island_3", loadTime: 1, islandData: [{ location: { x: -5, y: 61, z: 32 } }] },
        ],
        size: { heightLimitMax: 89, heightLimitMin: 62 },
    },
};
