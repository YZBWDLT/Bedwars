// *-*-*-*-*-*-* 海盗船 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 海盗船。 */
export const swashbuckle: MapData = {
    description: { id: "swashbuckle", name: "海盗船" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 35, y: 63, z: -35 },
                { x: 35, y: 63, z: 35 },
                { x: -35, y: 63, z: 35 },
                { x: -35, y: 63, z: -35 },
            ],
            emeraldSpawner: [
                { x: -7, y: 63, z: -7 },
                { x: 7, y: 63, z: 7 },
            ],
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: 0, y: 66, z: -70 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 0, y: 64, z: -90 },
                    spawnpointLocation: { x: 0, y: 64, z: -85 },
                    chestLocation: { x: 3, y: 64, z: -83 },
                    island: { location: { x: -14, y: 52, z: -95 } },
                    flagFrom: { x: 8, y: 103, z: -95 },
                    flagTo: { x: -8, y: 64, z: -69 },
                    trader: [
                        { type: "item", location: { x: 5, y: 64, z: -85 }, rotation: 90 },
                        { type: "teamUpgrade", location: { x: -5, y: 64, z: -85 }, rotation: 270 },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 70, y: 66, z: 0 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: 90, y: 64, z: 0 },
                    spawnpointLocation: { x: 85, y: 64, z: 0 },
                    chestLocation: { x: 83, y: 64, z: 3 },
                    island: { location: { x: 55, y: 52, z: -14 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: 95, y: 103, z: 8 },
                    flagTo: { x: 69, y: 64, z: -8 },
                    trader: [
                        { type: "item", location: { x: 85, y: 64, z: 5 }, rotation: 180 },
                        { type: "teamUpgrade", location: { x: 85, y: 64, z: -5 }, rotation: 0 },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: 0, y: 66, z: 70 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 0, y: 64, z: 90 },
                    spawnpointLocation: { x: 0, y: 64, z: 85 },
                    chestLocation: { x: -3, y: 64, z: 83 },
                    island: { location: { x: -14, y: 52, z: 55 }, rotation: minecraft.StructureRotation.Rotate180 },
                    flagFrom: { x: -8, y: 103, z: 95 },
                    flagTo: { x: 8, y: 64, z: 69 },
                    trader: [
                        { type: "item", location: { x: -5, y: 64, z: 85 }, rotation: 270 },
                        { type: "teamUpgrade", location: { x: 5, y: 64, z: 85 }, rotation: 90 },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: -70, y: 66, z: 0 },
                    resourceLocation: { x: -90, y: 64, z: 0 },
                    spawnpointLocation: { x: -85, y: 64, z: 0 },
                    chestLocation: { x: -83, y: 64, z: -3 },
                    island: { location: { x: -95, y: 52, z: -14 }, rotation: minecraft.StructureRotation.Rotate270 },
                    flagFrom: { x: -95, y: 103, z: -8 },
                    flagTo: { x: -69, y: 64, z: 8 },
                    trader: [
                        { type: "item", location: { x: -85, y: 64, z: -5 }, rotation: 0 },
                        { type: "teamUpgrade", location: { x: -85, y: 64, z: 5 }, rotation: 180 },
                    ],
                },
            ],
            healPoolRadius: 22,
            islandLoadTime: 5,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 1,
                islandData: [
                    { location: { x: 27, y: 55, z: -47 } },
                    { location: { x: 27, y: 55, z: 27 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: -47, y: 55, z: 27 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: -47, y: 55, z: -47 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            { id: "center_island", loadTime: 6, islandData: [{ location: { x: -25, y: 57, z: -25 } }] },
        ],
        size: { heightLimitMin: 58, heightLimitMax: 90 },
    },
};
