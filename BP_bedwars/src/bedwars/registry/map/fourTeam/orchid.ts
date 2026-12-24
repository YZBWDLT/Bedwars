// *-*-*-*-*-*-* 兰花 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 兰花。 */
export const orchid: MapData = {
    description: { id: "orchid", name: "兰花" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 0, y: 70, z: -76 },
                { x: 56, y: 70, z: 0 },
                { x: 0, y: 70, z: 76 },
                { x: -56, y: 70, z: 0 },
            ],
            emeraldSpawner: [
                { x: 0, y: 70, z: -8 },
                { x: 0, y: 70, z: 8 },
            ],
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: 41, y: 71, z: -50 },
                    resourceLocation: { x: 62, y: 71, z: -50 },
                    spawnpointLocation: { x: 58, y: 71, z: -49 },
                    chestLocation: { x: 55, y: 71, z: -47 },
                    island: { location: { x: 36, y: 61, z: -64 } },
                    flagFrom: { x: 49, y: 82, z: -56 },
                    flagTo: { x: 52, y: 78, z: -45 },
                    trader: [
                        {
                            type: "item",
                            location: { x: 58, y: 71, z: -45 },
                            rotation: 180,
                            teleportNearbyPlayerLocation: { x: 58, y: 71, z: -48 },
                        },
                        {
                            type: "teamUpgrade",
                            location: { x: 55, y: 71, z: -54 },
                            rotation: 270,
                            teleportNearbyPlayerLocation: { x: 58, y: 71, z: -54 },
                        },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 41, y: 71, z: 50 },
                    resourceLocation: { x: 62, y: 71, z: 50 },
                    spawnpointLocation: { x: 58, y: 71, z: 49 },
                    chestLocation: { x: 55, y: 71, z: 47 },
                    island: { location: { x: 36, y: 61, z: 38 }, mirror: minecraft.StructureMirrorAxis.X },
                    flagFrom: { x: 49, y: 82, z: 56 },
                    flagTo: { x: 52, y: 78, z: 45 },
                    trader: [
                        {
                            type: "item",
                            location: { x: 58, y: 71, z: 45 },
                            rotation: 0,
                            teleportNearbyPlayerLocation: { x: 58, y: 71, z: 48 },
                        },
                        {
                            type: "teamUpgrade",
                            location: { x: 55, y: 71, z: 54 },
                            rotation: 270,
                            teleportNearbyPlayerLocation: { x: 58, y: 71, z: 54 },
                        },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: -41, y: 71, z: 50 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -62, y: 71, z: 50 },
                    spawnpointLocation: { x: -58, y: 71, z: 49 },
                    chestLocation: { x: -55, y: 71, z: 47 },
                    island: { location: { x: -67, y: 61, z: 38 }, mirror: minecraft.StructureMirrorAxis.XZ },
                    flagFrom: { x: -49, y: 82, z: 56 },
                    flagTo: { x: -52, y: 78, z: 45 },
                    trader: [
                        {
                            type: "item",
                            location: { x: -58, y: 71, z: 45 },
                            rotation: 0,
                            teleportNearbyPlayerLocation: { x: -58, y: 71, z: 48 },
                        },
                        {
                            type: "teamUpgrade",
                            location: { x: -55, y: 71, z: 54 },
                            rotation: 90,
                            teleportNearbyPlayerLocation: { x: -58, y: 71, z: 54 },
                        },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: -41, y: 71, z: -50 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -62, y: 71, z: -50 },
                    spawnpointLocation: { x: -58, y: 71, z: -49 },
                    chestLocation: { x: -55, y: 71, z: -47 },
                    island: { location: { x: -67, y: 61, z: -64 }, mirror: minecraft.StructureMirrorAxis.Z },
                    flagFrom: { x: -49, y: 82, z: -56 },
                    flagTo: { x: -52, y: 78, z: -45 },
                    trader: [
                        {
                            type: "item",
                            location: { x: -58, y: 71, z: -45 },
                            rotation: 180,
                            teleportNearbyPlayerLocation: { x: -58, y: 71, z: -48 },
                        },
                        {
                            type: "teamUpgrade",
                            location: { x: -55, y: 71, z: -54 },
                            rotation: 90,
                            teleportNearbyPlayerLocation: { x: -58, y: 71, z: -54 },
                        },
                    ],
                },
            ],
            islandLoadTime: 2,
            healPoolRadius: 21,
            playerCouldIntoShop: false,
        },
        island: [
            {
                id: "diamond_island_1",
                loadTime: 4,
                islandData: [
                    { location: { x: 35, y: 59, z: -20 } },
                    { location: { x: -65, y: 59, z: -20 }, mirror: minecraft.StructureMirrorAxis.Z },
                ],
            },
            {
                id: "diamond_island_2",
                loadTime: 2,
                islandData: [
                    { location: { x: -13, y: 59, z: -89 } },
                    { location: { x: -13, y: 59, z: 62 }, mirror: minecraft.StructureMirrorAxis.X },
                ],
            },
            { id: "center_island_1", loadTime: 4, islandData: [{ location: { x: -25, y: 56, z: -16 } }] },
            {
                id: "center_island_2",
                loadTime: 1,
                islandData: [
                    { location: { x: -10, y: 59, z: -56 } },
                    { location: { x: -10, y: 59, z: 17 }, mirror: minecraft.StructureMirrorAxis.X },
                ],
            },
        ],
        size: { heightLimitMax: 95, heightLimitMin: 64 },
    },
};
