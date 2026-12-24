// *-*-*-*-*-*-* 灯塔 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 灯塔。 */
export const lighthouse: MapData = {
    description: { id: "lighthouse", name: "灯塔" },
    components: {
        resource: {
            diamondSpawner: [
                { x: -49, y: 66, z: -52 },
                { x: 55, y: 66, z: -52 },
                { x: 55, y: 66, z: 52 },
                { x: -49, y: 66, z: 52 },
            ],
            emeraldSpawner: [
                { x: -7, y: 64, z: 14 },
                { x: 13, y: 64, z: -14 },
                { x: 3, y: 86, z: -7 },
                { x: 3, y: 86, z: 7 },
            ],
            distributeResource: false,
            ironSpawnTimes: 3,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: -23, y: 66, z: -75 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: -23, y: 65, z: -91 },
                    spawnpointLocation: { x: -23, y: 65, z: -87 },
                    chestLocation: { x: -19, y: 65, z: -86 },
                    island: { location: { x: -35, y: 55, z: -95 }, rotation: minecraft.StructureRotation.Rotate180 },
                    flagFrom: { x: -35, y: 81, z: -84 },
                    flagTo: { x: -16, y: 68, z: -76 },
                    trader: [
                        { location: { x: -17, y: 65, z: -88.5 }, rotation: 90, type: "item" },
                        { location: { x: -28, y: 65, z: -88.5 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 29, y: 66, z: -75 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 29, y: 65, z: -91 },
                    spawnpointLocation: { x: 29, y: 65, z: -87 },
                    chestLocation: { x: 33, y: 65, z: -86 },
                    island: { location: { x: 17, y: 55, z: -95 }, rotation: minecraft.StructureRotation.Rotate180 },
                    flagFrom: { x: 17, y: 81, z: -84 },
                    flagTo: { x: 36, y: 68, z: -76 },
                    trader: [
                        { location: { x: 35, y: 65, z: -88.5 }, rotation: 90, type: "item" },
                        { location: { x: 24, y: 65, z: -88.5 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: 78, y: 66, z: -26 },
                    resourceLocation: { x: 94, y: 65, z: -26 },
                    spawnpointLocation: { x: 90, y: 65, z: -26 },
                    chestLocation: { x: 89, y: 65, z: -22 },
                    island: { location: { x: 72, y: 55, z: -38 }, rotation: minecraft.StructureRotation.Rotate270 },
                    flagFrom: { x: 87, y: 81, z: -38 },
                    flagTo: { x: 79, y: 68, z: -19 },
                    trader: [
                        { location: { x: 91.5, y: 65, z: -20 }, rotation: 180, type: "item" },
                        { location: { x: 91.5, y: 65, z: -30.5 }, rotation: 0, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: 78, y: 66, z: 26 },
                    resourceLocation: { x: 94, y: 65, z: 26 },
                    spawnpointLocation: { x: 90, y: 65, z: 26 },
                    chestLocation: { x: 89, y: 65, z: 30 },
                    island: { location: { x: 72, y: 55, z: 14 }, rotation: minecraft.StructureRotation.Rotate270 },
                    flagFrom: { x: 87, y: 81, z: 14 },
                    flagTo: { x: 79, y: 68, z: 33 },
                    trader: [
                        { location: { x: 91.5, y: 65, z: 32 }, rotation: 180, type: "item" },
                        { location: { x: 91.5, y: 65, z: 21 }, rotation: 0, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Cyan,
                    bedLocation: { x: 29, y: 66, z: 75 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 29, y: 65, z: 91 },
                    spawnpointLocation: { x: 29, y: 65, z: 87 },
                    chestLocation: { x: 25, y: 65, z: 86 },
                    island: { location: { x: 19, y: 55, z: 69 } },
                    flagFrom: { x: 41, y: 81, z: 84 },
                    flagTo: { x: 22, y: 68, z: 76 },
                    trader: [
                        { location: { x: 23, y: 65, z: 88.5 }, rotation: 270, type: "item" },
                        { location: { x: 34, y: 65, z: 88.5 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.White,
                    bedLocation: { x: -23, y: 66, z: 75 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: -23, y: 65, z: 91 },
                    spawnpointLocation: { x: -23, y: 65, z: 87 },
                    chestLocation: { x: -27, y: 65, z: 86 },
                    island: { location: { x: -33, y: 55, z: 69 } },
                    trader: [
                        { location: { x: -29, y: 65, z: 88.5 }, rotation: 270, type: "item" },
                        { location: { x: -18, y: 65, z: 88.5 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Pink,
                    bedLocation: { x: -72, y: 66, z: 26 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -88, y: 65, z: 26 },
                    spawnpointLocation: { x: -84, y: 65, z: 26 },
                    chestLocation: { x: -83, y: 65, z: 22 },
                    island: { location: { x: -92, y: 55, z: 16 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: -81, y: 81, z: 38 },
                    flagTo: { x: -73, y: 68, z: 19 },
                    trader: [
                        { location: { x: -85.5, y: 65, z: 20 }, rotation: 0, type: "item" },
                        { location: { x: -85.5, y: 65, z: 31 }, rotation: 180, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Gray,
                    bedLocation: { x: -72, y: 66, z: -26 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -88, y: 65, z: -26 },
                    spawnpointLocation: { x: -84, y: 65, z: -26 },
                    chestLocation: { x: -83, y: 65, z: -30 },
                    island: { location: { x: -92, y: 55, z: -36 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: -81, y: 81, z: -14 },
                    flagTo: { x: -73, y: 68, z: -33 },
                    trader: [
                        { location: { x: -85.5, y: 65, z: -32 }, rotation: 0, type: "item" },
                        { location: { x: -85.5, y: 65, z: -21 }, rotation: 180, type: "teamUpgrade" },
                    ],
                },
            ],
            healPoolRadius: 19,
            islandLoadTime: 1,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 1,
                islandData: [
                    { location: { x: -64, y: 57, z: 44 } },
                    { location: { x: -61, y: 57, z: -67 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: 47, y: 57, z: -64 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: 47, y: 57, z: 44 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            {
                id: "side_island",
                loadTime: 3,
                islandData: [
                    { location: { x: -17, y: 50, z: 25 } },
                    { location: { x: -49, y: 50, z: -20 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: -17, y: 50, z: -52 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: 28, y: 50, z: -20 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            { id: "center_island", loadTime: 8, islandData: [{ location: { x: -17, y: 46, z: -20 } }] },
        ],
        size: { heightLimitMax: 100, heightLimitMin: 62 },
    },
};
