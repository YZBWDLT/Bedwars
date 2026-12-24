// *-*-*-*-*-*-* 拱形廊道 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 拱形廊道。 */
export const archway: MapData = {
    description: { id: "archway", name: "拱形廊道" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 34, y: 65, z: -49 },
                { x: 49, y: 65, z: 34 },
                { x: -34, y: 65, z: 49 },
                { x: -49, y: 65, z: -34 },
            ],
            emeraldSpawner: [
                { x: 0, y: 64, z: 0 },
                { x: 0, y: 74, z: 0 },
            ],
            distributeResource: false,
            ironSpawnTimes: 1,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: -15, y: 66, z: -66 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: -14, y: 65, z: -79 },
                    spawnpointLocation: { x: -14, y: 65, z: -75 },
                    chestLocation: { x: -11, y: 65, z: -73 },
                    island: { location: { x: -22, y: 62, z: -83 } },
                    flagFrom: { x: -19, y: 70, z: -70 },
                    flagTo: { x: -9, y: 83, z: -78 },
                    trader: [
                        { type: "item", location: { x: -9, y: 65, z: -75.5 }, rotation: 90 },
                        { type: "teamUpgrade", location: { x: -19, y: 65, z: -75.5 }, rotation: 270 },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 66, y: 66, z: -15 },
                    resourceLocation: { x: 79, y: 65, z: -14 },
                    spawnpointLocation: { x: 75, y: 65, z: -14 },
                    chestLocation: { x: 73, y: 65, z: -11 },
                    island: { location: { x: 62, y: 62, z: -22 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: 70, y: 70, z: -19 },
                    flagTo: { x: 78, y: 83, z: -9 },
                    trader: [
                        { type: "item", location: { x: 75.5, y: 65, z: -9 }, rotation: 180 },
                        { type: "teamUpgrade", location: { x: 75.5, y: 65, z: -19 }, rotation: 90 },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: 15, y: 66, z: 66 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 14, y: 65, z: 79 },
                    spawnpointLocation: { x: 14, y: 65, z: 75 },
                    chestLocation: { x: 11, y: 65, z: 73 },
                    island: { location: { x: 4, y: 62, z: 62 }, rotation: minecraft.StructureRotation.Rotate180 },
                    flagFrom: { x: 19, y: 70, z: 70 },
                    flagTo: { x: 9, y: 83, z: 78 },
                    trader: [
                        { type: "item", location: { x: 9, y: 65, z: 75.5 }, rotation: 270 },
                        { type: "teamUpgrade", location: { x: 19, y: 65, z: 75.5 }, rotation: 90 },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: -66, y: 66, z: 15 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -79, y: 65, z: 14 },
                    spawnpointLocation: { x: -75, y: 65, z: 14 },
                    chestLocation: { x: -73, y: 65, z: 11 },
                    island: { location: { x: -83, y: 62, z: 4 }, rotation: minecraft.StructureRotation.Rotate270 },
                    flagFrom: { x: -70, y: 70, z: 19 },
                    flagTo: { x: -78, y: 83, z: 9 },
                    trader: [
                        { type: "item", location: { x: -75.5, y: 65, z: 9 }, rotation: 90 },
                        { type: "teamUpgrade", location: { x: -75.5, y: 65, z: 19 }, rotation: 180 },
                    ],
                },
            ],
            islandLoadTime: 1,
            healPoolRadius: 12,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 1,
                islandData: [
                    { location: { x: 29, y: 61, z: -59 } },
                    { location: { x: 44, y: 61, z: 29 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: -44, y: 61, z: 44 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: -59, y: 61, z: -44 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            { id: "center_island", loadTime: 6, islandData: [{ location: { x: -26, y: 58, z: -27 } }] },
        ],
        size: { heightLimitMax: 91, heightLimitMin: 63 },
    },
};
