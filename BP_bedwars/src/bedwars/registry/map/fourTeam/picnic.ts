// *-*-*-*-*-*-* 野餐 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 野餐（4 队版本）。 */
export const picnicFourTeam: MapData = {
    description: { id: "picnic_4team", name: "野餐" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 31, y: 66, z: 29 },
                { x: -29, y: 66, z: 31 },
                { x: -31, y: 66, z: -29 },
                { x: 29, y: 66, z: -31 },
            ],
            emeraldSpawner: [
                { x: 8, y: 70, z: 12 },
                { x: -7, y: 70, z: -11 },
            ],
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: 66, y: 67, z: 0 },
                    resourceLocation: { x: 82, y: 66, z: 0 },
                    spawnpointLocation: { x: 78, y: 66, z: 0 },
                    chestLocation: { x: 77, y: 66, z: 3 },
                    island: { location: { x: 60, y: 57, z: -12 } },
                    flagFrom: { x: 75, y: 79, z: -6 },
                    flagTo: { x: 73, y: 83, z: 13 },
                    trader: [
                        { type: "item", location: { x: 79.5, y: 66, z: 6 }, rotation: 180 },
                        { type: "teamUpgrade", location: { x: 79.5, y: 66, z: -6 }, rotation: 0 },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 0, y: 67, z: 66 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 0, y: 66, z: 82 },
                    spawnpointLocation: { x: 0, y: 66, z: 78 },
                    chestLocation: { x: -3, y: 66, z: 77 },
                    island: { location: { x: -14, y: 57, z: 60 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: 6, y: 79, z: 75 },
                    flagTo: { x: -13, y: 83, z: 73 },
                    trader: [
                        { type: "item", location: { x: -6, y: 66, z: 79.5 }, rotation: 270 },
                        { type: "teamUpgrade", location: { x: 6, y: 66, z: 79.5 }, rotation: 90 },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: -66, y: 67, z: 0 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -82, y: 66, z: 0 },
                    spawnpointLocation: { x: -78, y: 66, z: 0 },
                    chestLocation: { x: -77, y: 66, z: -3 },
                    island: { location: { x: -87, y: 57, z: -14 }, rotation: minecraft.StructureRotation.Rotate180 },
                    flagFrom: { x: -75, y: 79, z: 6 },
                    flagTo: { x: -73, y: 83, z: -13 },
                    trader: [
                        { type: "item", location: { x: -79.5, y: 66, z: -6 }, rotation: 0 },
                        { type: "teamUpgrade", location: { x: -79.5, y: 66, z: 6 }, rotation: 180 },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: 0, y: 67, z: -66 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 0, y: 66, z: -82 },
                    spawnpointLocation: { x: 0, y: 66, z: -78 },
                    chestLocation: { x: 3, y: 66, z: -77 },
                    island: { location: { x: -12, y: 57, z: -87 }, rotation: minecraft.StructureRotation.Rotate270 },
                    flagFrom: { x: -6, y: 79, z: -75 },
                    flagTo: { x: 13, y: 83, z: -73 },
                    trader: [
                        { type: "item", location: { x: 6, y: 66, z: -79.5 }, rotation: 90 },
                        { type: "teamUpgrade", location: { x: -6, y: 66, z: -79.5 }, rotation: 270 },
                    ],
                },
            ],
            healPoolRadius: 18,
            islandLoadTime: 2,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 1,
                islandData: [
                    { location: { x: 25, y: 61, z: 23 } },
                    { location: { x: -41, y: 61, z: 25 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: -43, y: 61, z: -41 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: 23, y: 61, z: -43 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            { id: "center_island", loadTime: 10, islandData: [{ location: { x: -21, y: 51, z: -22 } }] },
        ],
        size: { heightLimitMin: 56, heightLimitMax: 97 },
    },
};
