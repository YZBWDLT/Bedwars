// *-*-*-*-*-*-* 狮庙 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 狮庙。 */
export const lionTemple: MapData = {
    description: { id: "lion_temple", name: "狮庙" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 53, y: 83, z: 0 },
                { x: -58, y: 83, z: 0 },
            ],
            emeraldSpawner: [
                { x: -20, y: 77, z: 0 },
                { x: 17, y: 82, z: 0 },
            ],
            distributeResource: false,
            ironSpawnTimes: 1,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: -2, y: 73, z: 58 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: -2, y: 75, z: 78 },
                    spawnpointLocation: { x: -2, y: 75, z: 73 },
                    chestLocation: { x: 2, y: 75, z: 68 },
                    island: { location: { x: -13, y: 61, z: 53 } },
                    flagFrom: { x: 6, y: 74, z: 65 },
                    flagTo: { x: -10, y: 86, z: 81 },
                    trader: [
                        { location: { x: -7, y: 75, z: 72 }, rotation: 270, type: "item" },
                        { location: { x: 3, y: 75, z: 72 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: -2, y: 73, z: -58 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: -2, y: 75, z: -78 },
                    spawnpointLocation: { x: -2, y: 75, z: -73 },
                    chestLocation: { x: 2, y: 75, z: -68 },
                    island: { location: { x: -13, y: 61, z: -84 }, mirror: minecraft.StructureMirrorAxis.X },
                    flagFrom: { x: -10, y: 74, z: -65 },
                    flagTo: { x: 6, y: 86, z: -81 },
                    trader: [
                        { location: { x: 3, y: 75, z: -72 }, rotation: 90, type: "item" },
                        { location: { x: -7, y: 75, z: -72 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
            ],
            islandLoadTime: 2,
            healPoolRadius: 18,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 2,
                islandData: [
                    { location: { x: -69, y: 66, z: -13 } },
                    { location: { x: 43, y: 66, z: -13 }, rotation: minecraft.StructureRotation.Rotate180 },
                ],
            },
            { id: "center_island", loadTime: 11, islandData: [{ location: { x: -34, y: 55, z: -25 } }] },
        ],
        size: { heightLimitMax: 100, heightLimitMin: 69 },
    },
};
