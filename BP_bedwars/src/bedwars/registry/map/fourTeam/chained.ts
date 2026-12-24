// *-*-*-*-*-*-* 铁索连环 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 铁索连环。 */
export const chained: MapData = {
    description: { id: "chained", name: "铁索连环" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 36, y: 65, z: 34 },
                { x: -34, y: 65, z: 36 },
                { x: -36, y: 65, z: -34 },
                { x: 34, y: 65, z: -36 },
            ],
            emeraldSpawner: [
                { x: -11, y: 65, z: 0 },
                { x: 11, y: 65, z: 0 },
            ],
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: 69, y: 65, z: 0 },
                    resourceLocation: { x: 86, y: 64, z: 0 },
                    spawnpointLocation: { x: 81, y: 64, z: 0 },
                    chestLocation: { x: 80, y: 64, z: 5 },
                    island: { location: { x: 63, y: 55, z: -12 } },
                    flagFrom: { x: 76, y: 70, z: -7 },
                    flagTo: { x: 88, y: 79, z: 7 },
                    trader: [
                        { type: "item", location: { x: 83, y: 64, z: 8 }, rotation: 180 },
                        { type: "teamUpgrade", location: { x: 83, y: 64, z: -8 }, rotation: 0 },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 0, y: 65, z: 69 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 0, y: 64, z: 86 },
                    spawnpointLocation: { x: 0, y: 64, z: 81 },
                    chestLocation: { x: -5, y: 64, z: 80 },
                    island: { location: { x: -11, y: 55, z: 63 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: 7, y: 70, z: 76 },
                    flagTo: { x: -7, y: 79, z: 88 },
                    trader: [
                        { type: "item", location: { x: -8, y: 64, z: 83 }, rotation: 270 },
                        { type: "teamUpgrade", location: { x: 8, y: 64, z: 83 }, rotation: 90 },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: -69, y: 65, z: 0 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -86, y: 64, z: 0 },
                    spawnpointLocation: { x: -81, y: 64, z: 0 },
                    chestLocation: { x: -80, y: 64, z: -5 },
                    island: { location: { x: -89, y: 55, z: -11 }, rotation: minecraft.StructureRotation.Rotate180 },
                    flagFrom: { x: -76, y: 70, z: 7 },
                    flagTo: { x: -88, y: 79, z: -7 },
                    trader: [
                        { type: "item", location: { x: -83, y: 64, z: -8 }, rotation: 0 },
                        { type: "teamUpgrade", location: { x: -83, y: 64, z: 8 }, rotation: 180 },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: 0, y: 65, z: -69 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 0, y: 64, z: -86 },
                    spawnpointLocation: { x: 0, y: 64, z: -81 },
                    chestLocation: { x: 5, y: 64, z: -80 },
                    island: { location: { x: -12, y: 55, z: -89 }, rotation: minecraft.StructureRotation.Rotate270 },
                    flagFrom: { x: -7, y: 70, z: -76 },
                    flagTo: { x: 7, y: 79, z: -88 },
                    trader: [
                        { type: "item", location: { x: 8, y: 64, z: -83 }, rotation: 90 },
                        { type: "teamUpgrade", location: { x: -8, y: 64, z: -83 }, rotation: 270 },
                    ],
                },
            ],
            islandLoadTime: 1,
            healPoolRadius: 20,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 2,
                islandData: [
                    { location: { x: 16, y: 53, z: -50 } },
                    { location: { x: 28, y: 53, z: 16 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: -46, y: 53, z: 28 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: -50, y: 53, z: -46 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            { id: "center_island", loadTime: 9, islandData: [{ location: { x: -27, y: 46, z: -27 } }] },
        ],
        size: { heightLimitMax: 90, heightLimitMin: 59 },
    },
};
