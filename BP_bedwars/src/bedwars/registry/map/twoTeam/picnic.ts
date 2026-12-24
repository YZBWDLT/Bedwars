// *-*-*-*-*-*-* 野餐 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 野餐。 */
export const picnic: MapData = {
    description: { id: "picnic", name: "野餐" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 48, y: 63, z: 10 },
                { x: -48, y: 63, z: -10 },
            ],
            emeraldSpawner: [
                { x: -7, y: 68, z: -11 },
                { x: 8, y: 68, z: 12 },
            ],
            distributeResource: false,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: 0, y: 65, z: -62 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 0, y: 64, z: -78 },
                    spawnpointLocation: { x: 0, y: 64, z: -74 },
                    chestLocation: { x: 3, y: 64, z: -73 },
                    island: { location: { x: -12, y: 55, z: -82 } },
                    flagFrom: { x: -5, y: 75, z: -72 },
                    flagTo: { x: 13, y: 81, z: -69 },
                    trader: [
                        { location: { x: 6, y: 64, z: -75.5 }, rotation: 90, type: "item" },
                        { location: { x: -6, y: 64, z: -75.5 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 0, y: 65, z: 61 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 0, y: 64, z: 77 },
                    spawnpointLocation: { x: 0, y: 64, z: 73 },
                    chestLocation: { x: -3, y: 64, z: 72 },
                    island: { location: { x: -14, y: 55, z: 55 }, rotation: minecraft.StructureRotation.Rotate180 },
                    flagFrom: { x: 5, y: 75, z: 71 },
                    flagTo: { x: -13, y: 81, z: 68 },
                    trader: [
                        { location: { x: -6, y: 64, z: 74.5 }, rotation: 270, type: "item" },
                        { location: { x: 6, y: 64, z: 74.5 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
            ],
            islandLoadTime: 2,
            healPoolRadius: 19,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 1,
                islandData: [
                    { location: { x: -63, y: 58, z: -24 } },
                    { location: { x: 38, y: 58, z: -5 }, rotation: minecraft.StructureRotation.Rotate180 },
                ],
            },
            { id: "center_island", loadTime: 10, islandData: [{ location: { x: -21, y: 49, z: -22 } }] },
        ],
        size: { heightLimitMax: 90, heightLimitMin: 60 },
    },
};
