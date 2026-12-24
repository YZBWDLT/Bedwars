// *-*-*-*-*-*-* 海岸 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 海岸。 */
export const ashore: MapData = {
    description: { id: "ashore", name: "海岸" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 44, y: 63, z: -46 },
                { x: 47, y: 63, z: 45 },
                { x: -44, y: 63, z: 48 },
                { x: -47, y: 63, z: -43 },
            ],
            emeraldSpawner: [
                { x: 0, y: 64, z: 1 },
                { x: 0, y: 83, z: 1 },
            ],
            distributeResource: false,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: 0, y: 64, z: -65 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    chestLocation: { x: 3, y: 63, z: -76 },
                    flagFrom: { x: -10, y: 66, z: -66 },
                    flagTo: { x: 8, y: 78, z: -76 },
                    island: { location: { x: -10, y: 53, z: -85 }, rotation: minecraft.StructureRotation.None },
                    resourceLocation: { x: 0, y: 63, z: -81 },
                    spawnpointLocation: { x: 0, y: 63, z: -78 },
                    trader: [
                        { type: "item", location: { x: 6, y: 63, z: -78.5 }, rotation: 90 },
                        { type: "teamUpgrade", location: { x: -6, y: 63, z: -78.5 }, rotation: 270 },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 66, y: 64, z: 1 },
                    bedRotation: minecraft.StructureRotation.None,
                    chestLocation: { x: 77, y: 63, z: 4 },
                    flagFrom: { x: 67, y: 66, z: -9 },
                    flagTo: { x: 77, y: 78, z: 9 },
                    island: { location: { x: 60, y: 53, z: -9 }, rotation: minecraft.StructureRotation.Rotate90 },
                    resourceLocation: { x: 82, y: 63, z: 1 },
                    spawnpointLocation: { x: 79, y: 63, z: 1 },
                    trader: [
                        { type: "item", location: { x: 79.5, y: 63, z: 7 }, rotation: 180 },
                        { type: "teamUpgrade", location: { x: 79.5, y: 63, z: -5 }, rotation: 0 },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: 0, y: 64, z: 67 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    chestLocation: { x: -3, y: 63, z: 78 },
                    flagFrom: { x: 10, y: 66, z: 68 },
                    flagTo: { x: -8, y: 78, z: 78 },
                    island: { location: { x: -12, y: 53, z: 61 }, rotation: minecraft.StructureRotation.Rotate180 },
                    resourceLocation: { x: 0, y: 63, z: 83 },
                    spawnpointLocation: { x: 0, y: 63, z: 80 },
                    trader: [
                        { type: "item", location: { x: -6, y: 63, z: 80.5 }, rotation: 270 },
                        { type: "teamUpgrade", location: { x: 6, y: 63, z: 80.5 }, rotation: 90 },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: -66, y: 64, z: 1 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    chestLocation: { x: -77, y: 63, z: -2 },
                    flagFrom: { x: -67, y: 66, z: 11 },
                    flagTo: { x: -77, y: 78, z: -7 },
                    island: { location: { x: -86, y: 53, z: -11 }, rotation: minecraft.StructureRotation.Rotate270 },
                    resourceLocation: { x: -82, y: 63, z: 1 },
                    spawnpointLocation: { x: -79, y: 63, z: 1 },
                    trader: [
                        { type: "item", location: { x: -79.5, y: 63, z: -5 }, rotation: 0 },
                        { type: "teamUpgrade", location: { x: -79.5, y: 63, z: 7 }, rotation: 180 },
                    ],
                },
            ],
            islandLoadTime: 1,
            healPoolRadius: 18,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 1,
                islandData: [
                    { location: { x: 38, y: 57, z: -58 }, rotation: minecraft.StructureRotation.None },
                    { location: { x: 41, y: 57, z: 39 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: -58, y: 57, z: 42 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: -59, y: 57, z: -57 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            {
                id: "center_island",
                loadTime: 7,
                islandData: [{ location: { x: -20, y: 45, z: -19 }, rotation: minecraft.StructureRotation.None }],
            },
        ],
        size: { heightLimitMax: 101, heightLimitMin: 57 },
    },
};
