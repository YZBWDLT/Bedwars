// *-*-*-*-*-*-* 石头城堡 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 石头城堡。 */
export const stonekeep: MapData = {
    description: { id: "stonekeep", name: "石头城堡" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 44, y: 39, z: 44 },
                { x: -44, y: 39, z: 44 },
                { x: -44, y: 39, z: -44 },
                { x: 44, y: 39, z: -44 },
            ],
            emeraldSpawner: [
                { x: 0, y: 41, z: 0 },
                { x: 0, y: 51, z: 0 },
            ],
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: 0, y: 40, z: -66 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    chestLocation: { x: 4, y: 41, z: -75 },
                    flagFrom: { x: -12, y: 47, z: -72 },
                    flagTo: { x: 12, y: 81, z: -88 },
                    island: { location: { x: -14, y: 29, z: -90 } },
                    resourceLocation: { x: 0, y: 41, z: -81 },
                    spawnpointLocation: { x: 0, y: 41, z: -77 },
                    trader: [
                        { type: "item", location: { x: 7, y: 41, z: -78 }, rotation: 90 },
                        { type: "teamUpgrade", location: { x: -7, y: 41, z: -78 }, rotation: 270 },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 66, y: 40, z: 0 },
                    chestLocation: { x: 75, y: 41, z: 4 },
                    flagFrom: { x: 72, y: 47, z: -12 },
                    flagTo: { x: 88, y: 81, z: 12 },
                    island: { location: { x: 62, y: 29, z: -14 }, rotation: minecraft.StructureRotation.Rotate90 },
                    resourceLocation: { x: 81, y: 41, z: 0 },
                    spawnpointLocation: { x: 77, y: 41, z: 0 },
                    trader: [
                        { type: "item", location: { x: 78, y: 41, z: 7 }, rotation: 180 },
                        { type: "teamUpgrade", location: { x: 78, y: 41, z: -7 }, rotation: 0 },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: 0, y: 40, z: 66 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    chestLocation: { x: -4, y: 41, z: 75 },
                    flagFrom: { x: 12, y: 47, z: 72 },
                    flagTo: { x: -12, y: 81, z: 88 },
                    island: { location: { x: -14, y: 29, z: 62 }, rotation: minecraft.StructureRotation.Rotate180 },
                    resourceLocation: { x: 0, y: 41, z: 81 },
                    spawnpointLocation: { x: 0, y: 41, z: 77 },
                    trader: [
                        { type: "item", location: { x: -7, y: 41, z: 78 }, rotation: 270 },
                        { type: "teamUpgrade", location: { x: 7, y: 41, z: 78 }, rotation: 90 },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: -66, y: 40, z: 0 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    chestLocation: { x: -75, y: 41, z: -4 },
                    flagFrom: { x: -72, y: 47, z: 12 },
                    flagTo: { x: -88, y: 81, z: -12 },
                    island: { location: { x: -90, y: 29, z: -14 }, rotation: minecraft.StructureRotation.Rotate270 },
                    resourceLocation: { x: -81, y: 41, z: 0 },
                    spawnpointLocation: { x: -77, y: 41, z: 0 },
                    trader: [
                        { type: "item", location: { x: -78, y: 41, z: -7 }, rotation: 0 },
                        { type: "teamUpgrade", location: { x: -78, y: 41, z: 7 }, rotation: 180 },
                    ],
                },
            ],
            islandLoadTime: 4,
            healPoolRadius: 18,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 1,
                islandData: [
                    { location: { x: 34, y: 31, z: -54 } },
                    { location: { x: 34, y: 31, z: 34 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: -54, y: 31, z: 34 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: -54, y: 31, z: -54 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            { id: "center_island", loadTime: 7, islandData: [{ location: { x: -29, y: 31, z: -29 } }] },
        ],
        size: { heightLimitMin: 35, heightLimitMax: 83 },
    },
};
