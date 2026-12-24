// *-*-*-*-*-*-* 蘑菇岛 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 蘑菇岛。 */
export const boletum: MapData = {
    description: { id: "boletum", name: "蘑菇岛" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 43, y: 68, z: -43 },
                { x: 43, y: 68, z: 43 },
                { x: -43, y: 68, z: 43 },
                { x: -43, y: 68, z: -43 },
            ],
            emeraldSpawner: [
                { x: -11, y: 72, z: -12 },
                { x: 9, y: 72, z: 12 },
            ],
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: 0, y: 69, z: 66 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 0, y: 68, z: 82 },
                    spawnpointLocation: { x: 0, y: 68, z: 78 },
                    chestLocation: { x: -3, y: 68, z: 77 },
                    island: { location: { x: -11, y: 61, z: 60 } },
                    flagFrom: { x: 9, y: 82, z: 69 },
                    flagTo: { x: -9, y: 85, z: 74 },
                    trader: [
                        { type: "item", location: { x: -5, y: 68, z: 79.5 }, rotation: 180 },
                        { type: "teamUpgrade", location: { x: 6, y: 68, z: 79.5 }, rotation: 0 },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: -68, y: 69, z: 0 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -84, y: 68, z: 0 },
                    spawnpointLocation: { x: -80, y: 68, z: 0 },
                    chestLocation: { x: -79, y: 68, z: -3 },
                    island: { location: { x: -87, y: 61, z: -11 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: -71, y: 82, z: 9 },
                    flagTo: { x: -76, y: 85, z: -9 },
                    trader: [
                        { type: "item", location: { x: -81.5, y: 68, z: -5 }, rotation: 270 },
                        { type: "teamUpgrade", location: { x: -81.5, y: 68, z: 6 }, rotation: 90 },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: -2, y: 69, z: -68 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: -2, y: 68, z: -84 },
                    spawnpointLocation: { x: -2, y: 68, z: -80 },
                    chestLocation: { x: 1, y: 68, z: -79 },
                    island: { location: { x: -13, y: 61, z: -87 }, rotation: minecraft.StructureRotation.Rotate180 },
                    flagFrom: { x: -11, y: 82, z: -71 },
                    flagTo: { x: 8, y: 85, z: -76 },
                    trader: [
                        { type: "item", location: { x: 3, y: 68, z: -81.5 }, rotation: 0 },
                        { type: "teamUpgrade", location: { x: -8, y: 68, z: -81.5 }, rotation: 180 },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: 66, y: 69, z: -2 },
                    resourceLocation: { x: 82, y: 68, z: -2 },
                    spawnpointLocation: { x: 78, y: 68, z: -2 },
                    chestLocation: { x: 77, y: 68, z: 1 },
                    island: { location: { x: 60, y: 61, z: -13 }, rotation: minecraft.StructureRotation.Rotate270 },
                    flagFrom: { x: 69, y: 82, z: -11 },
                    flagTo: { x: 74, y: 85, z: 7 },
                    trader: [
                        { type: "item", location: { x: 79.5, y: 68, z: 3 }, rotation: 90 },
                        { type: "teamUpgrade", location: { x: 79.5, y: 68, z: -8 }, rotation: 270 },
                    ],
                },
            ],
            islandLoadTime: 1,
            healPoolRadius: 17,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 1,
                islandData: [
                    { location: { x: -55, y: 64, z: 36 } },
                    { location: { x: -55, y: 64, z: -55 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: 36, y: 64, z: -55 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: 36, y: 64, z: 36 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            { id: "center_island", loadTime: 7, islandData: [{ location: { x: -27, y: 56, z: -27 } }] },
        ],
        size: { heightLimitMax: 94, heightLimitMin: 65 },
    },
};
