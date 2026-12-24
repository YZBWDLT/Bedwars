// *-*-*-*-*-*-* 水族馆 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 水族馆。 */
export const aquarium: MapData = {
    description: { id: "aquarium", name: "水族馆" },
    components: {
        resource: {
            diamondSpawner: [
                { x: -41, y: 81, z: -39 },
                { x: 39, y: 81, z: -41 },
                { x: 41, y: 81, z: 39 },
                { x: -39, y: 81, z: 41 },
            ],
            emeraldSpawner: [
                { x: -10, y: 94, z: -11 },
                { x: 8, y: 94, z: 11 },
            ],
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: 0, y: 87, z: -48 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 0, y: 87, z: -64 },
                    spawnpointLocation: { x: 0, y: 87, z: -58 },
                    chestLocation: { x: 3, y: 87, z: -55 },
                    island: { location: { x: -17, y: 81, z: -93 } },
                    flagFrom: { x: -13, y: 82, z: -89 },
                    flagTo: { x: 22, y: 104, z: -53 },
                    trader: [
                        { location: { x: 5, y: 87, z: -59.5 }, rotation: 90, type: "item" },
                        { location: { x: 5, y: 87, z: -57.5 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 48, y: 87, z: 0 },
                    resourceLocation: { x: 64, y: 87, z: 0 },
                    spawnpointLocation: { x: 58, y: 87, z: 0 },
                    chestLocation: { x: 55, y: 87, z: 3 },
                    island: { location: { x: 45, y: 81, z: -17 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: 89, y: 82, z: -13 },
                    flagTo: { x: 53, y: 104, z: 22 },
                    trader: [
                        { location: { x: 59.5, y: 87, z: 5 }, rotation: 180, type: "item" },
                        { location: { x: 57.5, y: 87, z: 5 }, rotation: 180, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: 0, y: 87, z: 48 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 0, y: 87, z: 64 },
                    spawnpointLocation: { x: 0, y: 87, z: 58 },
                    chestLocation: { x: -3, y: 87, z: 55 },
                    island: { location: { x: -25, y: 81, z: 45 }, rotation: minecraft.StructureRotation.Rotate180 },
                    flagFrom: { x: 13, y: 82, z: 89 },
                    flagTo: { x: -22, y: 104, z: 53 },
                    trader: [
                        { location: { x: -5, y: 87, z: 59.5 }, rotation: 270, type: "item" },
                        { location: { x: -5, y: 87, z: 57.5 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: -48, y: 87, z: 0 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -64, y: 87, z: 0 },
                    spawnpointLocation: { x: -58, y: 87, z: 0 },
                    chestLocation: { x: -55, y: 87, z: -3 },
                    island: { location: { x: -93, y: 81, z: -25 }, rotation: minecraft.StructureRotation.Rotate270 },
                    flagFrom: { x: -89, y: 82, z: 13 },
                    flagTo: { x: -53, y: 104, z: -22 },
                    trader: [
                        { location: { x: -59.5, y: 87, z: -5 }, rotation: 0, type: "item" },
                        { location: { x: -57.5, y: 87, z: -5 }, rotation: 0, type: "teamUpgrade" },
                    ],
                },
            ],
            islandLoadTime: 4,
            healPoolRadius: 20,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 2,
                islandData: [
                    { location: { x: -54, y: 70, z: -55 } },
                    { location: { x: 31, y: 70, z: -54 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: 31, y: 70, z: 31 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: -55, y: 70, z: 31 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            { id: "center_island", loadTime: 5, islandData: [{ location: { x: -19, y: 66, z: -20 } }] },
        ],
        size: { heightLimitMax: 112, heightLimitMin: 78 },
    },
};
