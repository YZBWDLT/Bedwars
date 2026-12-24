// *-*-*-*-*-*-* 神秘 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 神秘。 */
export const cryptic: MapData = {
    description: { id: "cryptic", name: "神秘" },
    components: {
        resource: {
            diamondSpawner: [
                { x: -70, y: 78, z: 0 },
                { x: 70, y: 73, z: 0 },
            ],
            emeraldSpawner: [
                { x: 21, y: 68, z: 0 },
                { x: -25, y: 81, z: 0 },
            ],
            distributeResource: false,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: 2, y: 77, z: 73 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 2, y: 78, z: 90 },
                    spawnpointLocation: { x: 2, y: 78, z: 85 },
                    chestLocation: { x: -1, y: 78, z: 81 },
                    island: { location: { x: -12, y: 61, z: 63 } },
                    flagFrom: { x: 8, y: 84, z: 78 },
                    flagTo: { x: -4, y: 87, z: 92 },
                    trader: [
                        { location: { x: -2, y: 78, z: 86 }, rotation: 270, type: "item" },
                        { location: { x: 6, y: 78, z: 86 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 2, y: 77, z: -73 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 2, y: 78, z: -90 },
                    spawnpointLocation: { x: 2, y: 78, z: -85 },
                    chestLocation: { x: -1, y: 78, z: -81 },
                    island: { location: { x: -12, y: 61, z: -95 }, mirror: minecraft.StructureMirrorAxis.X },
                    flagFrom: { x: -4, y: 84, z: 78 },
                    flagTo: { x: 8, y: 87, z: -92 },
                    trader: [
                        { location: { x: 6, y: 78, z: -86 }, rotation: 90, type: "item" },
                        { location: { x: -3, y: 78, z: -86 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
            ],
            islandLoadTime: 2,
            healPoolRadius: 25,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 2,
                islandData: [
                    { location: { x: 53, y: 49, z: -15 } },
                    { location: { x: -75, y: 54, z: -15 }, mirror: minecraft.StructureMirrorAxis.Z },
                ],
            },
            { id: "center_island_1", loadTime: 17, islandData: [{ location: { x: -33, y: 41, z: -29 } }] },
            { id: "center_island_2", loadTime: 1, islandData: [{ location: { x: 31, y: 41, z: -29 } }] },
        ],
        size: { heightLimitMax: 102, heightLimitMin: 67 },
    },
};
