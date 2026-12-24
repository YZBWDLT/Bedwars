// *-*-*-*-*-*-* 亚马逊 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 亚马逊。 */
export const amazon: MapData = {
    description: { id: "amazon", name: "亚马逊" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 76, y: 61, z: 75 },
                { x: -75, y: 61, z: 76 },
                { x: 75, y: 61, z: -76 },
                { x: -76, y: 61, z: -75 },
            ],
            emeraldSpawner: [
                { x: 0, y: 78, z: 33 },
                { x: 0, y: 78, z: -33 },
                { x: 33, y: 78, z: 0 },
                { x: -33, y: 78, z: 0 },
            ],
            distributeResource: false,
            ironSpawnTimes: 3,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: -33, y: 65, z: -80 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: -33, y: 65, z: -100 },
                    spawnpointLocation: { x: -33, y: 65, z: -95 },
                    chestLocation: { x: -36, y: 66, z: -93 },
                    island: { location: { x: -54, y: 53, z: -102 }, mirror: minecraft.StructureMirrorAxis.X },
                    flagFrom: { x: -47, y: 68, z: -86 },
                    flagTo: { x: -25, y: 83, z: -98 },
                    trader: [
                        { location: { x: -26, y: 65, z: -95.5 }, rotation: 90, type: "item" },
                        { location: { x: -39, y: 65, z: -95.5 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 33, y: 65, z: -80 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 33, y: 65, z: -100 },
                    spawnpointLocation: { x: 33, y: 65, z: -95 },
                    chestLocation: { x: 36, y: 66, z: -93 },
                    island: { location: { x: 20, y: 53, z: -102 }, mirror: minecraft.StructureMirrorAxis.XZ },
                    flagFrom: { x: 47, y: 68, z: -86 },
                    flagTo: { x: 25, y: 83, z: -98 },
                    trader: [
                        { location: { x: 39, y: 65, z: -95.5 }, rotation: 90, type: "item" },
                        { location: { x: 26, y: 65, z: -95.5 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: 80, y: 65, z: -33 },
                    resourceLocation: { x: 100, y: 65, z: -33 },
                    spawnpointLocation: { x: 95, y: 65, z: -33 },
                    chestLocation: { x: 93, y: 66, z: -36 },
                    island: {
                        location: { x: 75, y: 53, z: -54 },
                        rotation: minecraft.StructureRotation.Rotate90,
                        mirror: minecraft.StructureMirrorAxis.X,
                    },
                    flagFrom: { x: 86, y: 68, z: -47 },
                    flagTo: { x: 98, y: 83, z: -25 },
                    trader: [
                        { location: { x: 95.5, y: 65, z: -26 }, rotation: 180, type: "item" },
                        { location: { x: 95.5, y: 65, z: -39 }, rotation: 0, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: 80, y: 65, z: 33 },
                    resourceLocation: { x: 100, y: 65, z: 33 },
                    spawnpointLocation: { x: 95, y: 65, z: 33 },
                    chestLocation: { x: 93, y: 66, z: 36 },
                    island: {
                        location: { x: 75, y: 53, z: 20 },
                        rotation: minecraft.StructureRotation.Rotate90,
                        mirror: minecraft.StructureMirrorAxis.XZ,
                    },
                    flagFrom: { x: 86, y: 68, z: 47 },
                    flagTo: { x: 98, y: 83, z: 25 },
                    trader: [
                        { location: { x: 95.5, y: 65, z: 39 }, rotation: 180, type: "item" },
                        { location: { x: 95.5, y: 65, z: 26 }, rotation: 0, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Cyan,
                    bedLocation: { x: 33, y: 65, z: 80 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 33, y: 65, z: 100 },
                    spawnpointLocation: { x: 33, y: 65, z: 95 },
                    chestLocation: { x: 36, y: 66, z: 93 },
                    island: { location: { x: 20, y: 53, z: 75 }, mirror: minecraft.StructureMirrorAxis.Z },
                    flagFrom: { x: 47, y: 68, z: 86 },
                    flagTo: { x: 25, y: 83, z: 98 },
                    trader: [
                        { location: { x: 26, y: 65, z: 95.5 }, rotation: 270, type: "item" },
                        { location: { x: 39, y: 65, z: 95.5 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.White,
                    bedLocation: { x: -33, y: 65, z: 80 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: -33, y: 65, z: 100 },
                    spawnpointLocation: { x: -33, y: 65, z: 95 },
                    chestLocation: { x: -36, y: 66, z: 93 },
                    island: { location: { x: -54, y: 53, z: 75 } },
                    trader: [
                        { location: { x: -39, y: 65, z: 95.5 }, rotation: 270, type: "item" },
                        { location: { x: -26, y: 65, z: 95.5 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Pink,
                    bedLocation: { x: -80, y: 65, z: 33 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -100, y: 65, z: 33 },
                    spawnpointLocation: { x: -95, y: 65, z: 33 },
                    chestLocation: { x: -93, y: 66, z: 36 },
                    island: {
                        location: { x: -102, y: 53, z: 20 },
                        rotation: minecraft.StructureRotation.Rotate90,
                        mirror: minecraft.StructureMirrorAxis.Z,
                    },
                    flagFrom: { x: -86, y: 68, z: 47 },
                    flagTo: { x: -98, y: 83, z: 25 },
                    trader: [
                        { location: { x: -95.5, y: 65, z: 26 }, rotation: 0, type: "item" },
                        { location: { x: -95.5, y: 65, z: 39 }, rotation: 180, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Gray,
                    bedLocation: { x: -80, y: 65, z: -33 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -100, y: 65, z: -33 },
                    spawnpointLocation: { x: -95, y: 65, z: -33 },
                    chestLocation: { x: -93, y: 66, z: -36 },
                    island: { location: { x: -102, y: 53, z: -54 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: -86, y: 68, z: -47 },
                    flagTo: { x: -98, y: 83, z: -25 },
                    trader: [
                        { location: { x: -95.5, y: 65, z: -39 }, rotation: 0, type: "item" },
                        { location: { x: -95.5, y: 65, z: -26 }, rotation: 180, type: "teamUpgrade" },
                    ],
                },
            ],
            islandLoadTime: 3,
            healPoolRadius: 19,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 1,
                islandData: [
                    { location: { x: -83, y: 56, z: 69 } },
                    { location: { x: -84, y: 56, z: -83 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: 68, y: 56, z: -84 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: 69, y: 56, z: 68 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            { id: "center_island_1", loadTime: 11, islandData: [{ location: { x: -62, y: 45, z: -62 } }] },
            { id: "center_island_2", loadTime: 10, islandData: [{ location: { x: 2, y: 45, z: -62 } }] },
            { id: "center_island_3", loadTime: 11, islandData: [{ location: { x: -62, y: 45, z: 0 } }] },
            { id: "center_island_4", loadTime: 10, islandData: [{ location: { x: 2, y: 45, z: 0 } }] },
        ],
        size: { heightLimitMax: 90, heightLimitMin: 55 },
    },
};
