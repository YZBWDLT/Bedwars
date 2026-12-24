// *-*-*-*-*-*-* 甲壳 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 甲壳。 */
export const carapace: MapData = {
    description: { id: "carapace", name: "甲壳" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 31, y: 65, z: -30 },
                { x: 30, y: 65, z: 31 },
                { x: -31, y: 65, z: 30 },
                { x: -30, y: 65, z: -31 },
            ],
            emeraldSpawner: [
                { x: 0, y: 65, z: 0 },
                { x: 0, y: 73, z: 0 },
            ],
            distributeResource: false,
            clearVelocity: false,
            ironSpawnTimes: 1,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: 0, y: 66, z: -48 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 0, y: 66, z: -64 },
                    spawnpointLocation: { x: 0, y: 66, z: -58 },
                    chestLocation: { x: 3, y: 66, z: -55 },
                    island: { location: { x: -11, y: 55, z: -67 } },
                    flagFrom: { x: -6, y: 73, z: -45 },
                    flagTo: { x: 7, y: 59, z: -67 },
                    trader: [
                        { type: "item", location: { x: 5, y: 66, z: -58 }, rotation: 180 },
                        { type: "teamUpgrade", location: { x: -5, y: 66, z: -58 }, rotation: 0 },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 48, y: 66, z: 0 },
                    resourceLocation: { x: 64, y: 66, z: 0 },
                    spawnpointLocation: { x: 58, y: 66, z: 0 },
                    chestLocation: { x: 55, y: 66, z: 3 },
                    island: { location: { x: 43, y: 55, z: -11 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: 45, y: 73, z: -6 },
                    flagTo: { x: 67, y: 59, z: 7 },
                    trader: [
                        { type: "item", location: { x: 58, y: 66, z: 5 }, rotation: 270 },
                        { type: "teamUpgrade", location: { x: 58, y: 66, z: -5 }, rotation: 90 },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: 0, y: 66, z: 48 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 0, y: 66, z: 64 },
                    spawnpointLocation: { x: 0, y: 66, z: 58 },
                    chestLocation: { x: -3, y: 66, z: 55 },
                    island: { location: { x: -11, y: 55, z: 43 }, rotation: minecraft.StructureRotation.Rotate180 },
                    flagFrom: { x: 6, y: 73, z: 45 },
                    flagTo: { x: -7, y: 59, z: 67 },
                    trader: [
                        { type: "item", location: { x: -5, y: 66, z: 58 }, rotation: 0 },
                        { type: "teamUpgrade", location: { x: 5, y: 66, z: 58 }, rotation: 180 },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: -48, y: 66, z: 0 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -64, y: 66, z: 0 },
                    spawnpointLocation: { x: -58, y: 66, z: 0 },
                    chestLocation: { x: -55, y: 66, z: -3 },
                    island: { location: { x: -67, y: 55, z: -11 }, rotation: minecraft.StructureRotation.Rotate270 },
                    flagFrom: { x: -45, y: 73, z: 6 },
                    flagTo: { x: -67, y: 59, z: -7 },
                    trader: [
                        { type: "item", location: { x: -58, y: 66, z: -5 }, rotation: 90 },
                        { type: "teamUpgrade", location: { x: -58, y: 66, z: 5 }, rotation: 270 },
                    ],
                },
            ],
            islandLoadTime: 1,
            healPoolRadius: 15,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 1,
                islandData: [
                    { location: { x: 23, y: 55, z: -36 } },
                    { location: { x: 22, y: 55, z: 23 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: -38, y: 55, z: 22 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: -36, y: 55, z: -38 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            { id: "center_island", loadTime: 4, islandData: [{ location: { x: -17, y: 54, z: -17 } }] },
        ],
        size: { heightLimitMax: 91, heightLimitMin: 63 },
    },
};
