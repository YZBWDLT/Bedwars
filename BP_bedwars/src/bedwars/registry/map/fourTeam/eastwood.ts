// *-*-*-*-*-*-* 伊斯特伍德 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 伊斯特伍德。 */
export const eastwood: MapData = {
    description: { id: "eastwood", name: "伊斯特伍德" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 40, y: 64, z: 40 },
                { x: -40, y: 64, z: 40 },
                { x: -40, y: 64, z: -40 },
                { x: 40, y: 64, z: -40 },
            ],
            emeraldSpawner: [
                { x: -10, y: 64, z: -10 },
                { x: 10, y: 64, z: 10 },
            ],
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: 55, y: 66, z: 0 },
                    resourceLocation: { x: 70, y: 66, z: 0 },
                    spawnpointLocation: { x: 66, y: 66, z: 0 },
                    chestLocation: { x: 70, y: 66, z: 3 },
                    island: { location: { x: 49, y: 52, z: -11 } },
                    flagFrom: { x: 63, y: 77, z: -3 },
                    flagTo: { x: 69, y: 78, z: 3 },
                    trader: [
                        { type: "item", location: { x: 70, y: 66, z: 6 }, rotation: 90 },
                        { type: "teamUpgrade", location: { x: 70, y: 66, z: -4 }, rotation: 90 },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 0, y: 66, z: 55 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 0, y: 66, z: 70 },
                    spawnpointLocation: { x: 0, y: 66, z: 66 },
                    chestLocation: { x: -3, y: 66, z: 70 },
                    island: { location: { x: -11, y: 52, z: 49 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: 3, y: 77, z: 63 },
                    flagTo: { x: -3, y: 78, z: 69 },
                    trader: [
                        { type: "item", location: { x: -6, y: 66, z: 70 }, rotation: 180 },
                        { type: "teamUpgrade", location: { x: 4, y: 66, z: 70 }, rotation: 180 },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: -55, y: 66, z: 0 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -70, y: 66, z: 0 },
                    spawnpointLocation: { x: -66, y: 66, z: 0 },
                    chestLocation: { x: -70, y: 66, z: -3 },
                    island: { location: { x: -74, y: 52, z: -11 }, rotation: minecraft.StructureRotation.Rotate180 },
                    flagFrom: { x: -63, y: 77, z: 3 },
                    flagTo: { x: -69, y: 78, z: -3 },
                    trader: [
                        { type: "item", location: { x: -70, y: 66, z: -6 }, rotation: 270 },
                        { type: "teamUpgrade", location: { x: -70, y: 66, z: 4 }, rotation: 270 },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: 0, y: 66, z: -55 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 0, y: 66, z: -70 },
                    spawnpointLocation: { x: 0, y: 66, z: -66 },
                    chestLocation: { x: 3, y: 66, z: -70 },
                    island: { location: { x: -11, y: 52, z: -74 }, rotation: minecraft.StructureRotation.Rotate270 },
                    flagFrom: { x: -3, y: 77, z: -63 },
                    flagTo: { x: 3, y: 78, z: -69 },
                    trader: [
                        { type: "item", location: { x: 6, y: 66, z: -70 }, rotation: 0 },
                        { type: "teamUpgrade", location: { x: -4, y: 66, z: -70 }, rotation: 0 },
                    ],
                },
            ],
            healPoolRadius: 17,
            islandLoadTime: 1,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 3,
                islandData: [
                    { location: { x: 18, y: 48, z: 18 } },
                    { location: { x: -53, y: 48, z: 18 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: -50, y: 48, z: -53 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: 18, y: 48, z: -50 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            { id: "center_island", loadTime: 8, islandData: [{ location: { x: -22, y: 51, z: -22 } }] },
        ],
        size: { heightLimitMax: 91, heightLimitMin: 55 },
    },
};
