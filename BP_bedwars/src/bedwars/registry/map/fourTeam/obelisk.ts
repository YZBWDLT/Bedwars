// *-*-*-*-*-*-* 方尖碑 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 方尖碑。 */
export const obelisk: MapData = {
    description: { id: "obelisk", name: "方尖碑" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 35, y: 70, z: -35 },
                { x: 35, y: 70, z: 35 },
                { x: -35, y: 70, z: 35 },
                { x: -35, y: 70, z: -35 },
            ],
            emeraldSpawner: [
                { x: 0, y: 69, z: 0 },
                { x: -6, y: 77, z: 6 },
                { x: 6, y: 77, z: -6 },
            ],
            distributeResource: false,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: 0, y: 74, z: -75 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 0, y: 73, z: -88 },
                    spawnpointLocation: { x: 0, y: 74, z: -85 },
                    chestLocation: { x: 4, y: 74, z: -83 },
                    island: { location: { x: -22, y: 60, z: -95 } },
                    flagFrom: { x: -7, y: 80, z: -80 },
                    flagTo: { x: 7, y: 75, z: -90 },
                    trader: [
                        {
                            type: "item",
                            location: { x: 6, y: 74, z: -86 },
                            rotation: 90,
                            teleportNearbyPlayerLocation: { x: 3, y: 74, z: -86 },
                        },
                        {
                            type: "teamUpgrade",
                            location: { x: -6, y: 74, z: -86 },
                            rotation: 270,
                            teleportNearbyPlayerLocation: { x: -3, y: 74, z: -86 },
                        },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 75, y: 74, z: 0 },
                    resourceLocation: { x: 88, y: 73, z: 0 },
                    spawnpointLocation: { x: 85, y: 74, z: 0 },
                    chestLocation: { x: 83, y: 74, z: 4 },
                    island: { location: { x: 59, y: 60, z: -22 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: 80, y: 80, z: -7 },
                    flagTo: { x: 90, y: 75, z: 7 },
                    trader: [
                        {
                            type: "item",
                            location: { x: 86, y: 74, z: 6 },
                            rotation: 180,
                            teleportNearbyPlayerLocation: { x: 86, y: 74, z: 3 },
                        },
                        {
                            type: "teamUpgrade",
                            location: { x: 86, y: 74, z: -6 },
                            rotation: 0,
                            teleportNearbyPlayerLocation: { x: 86, y: 74, z: -3 },
                        },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: 0, y: 74, z: 75 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 0, y: 73, z: 88 },
                    spawnpointLocation: { x: 0, y: 74, z: 85 },
                    chestLocation: { x: -4, y: 74, z: 83 },
                    island: { location: { x: -22, y: 60, z: 59 }, rotation: minecraft.StructureRotation.Rotate180 },
                    flagFrom: { x: 7, y: 80, z: 80 },
                    flagTo: { x: -7, y: 75, z: 90 },
                    trader: [
                        {
                            type: "item",
                            location: { x: -6, y: 74, z: 86 },
                            rotation: 270,
                            teleportNearbyPlayerLocation: { x: -3, y: 74, z: 86 },
                        },
                        {
                            type: "teamUpgrade",
                            location: { x: 6, y: 74, z: 86 },
                            rotation: 90,
                            teleportNearbyPlayerLocation: { x: 3, y: 74, z: 86 },
                        },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: -75, y: 74, z: 0 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -88, y: 73, z: 0 },
                    spawnpointLocation: { x: -85, y: 74, z: 0 },
                    chestLocation: { x: -83, y: 74, z: -4 },
                    island: { location: { x: -95, y: 60, z: -22 }, rotation: minecraft.StructureRotation.Rotate270 },
                    flagFrom: { x: -80, y: 80, z: 7 },
                    flagTo: { x: -90, y: 75, z: -7 },
                    trader: [
                        {
                            type: "item",
                            location: { x: -86, y: 74, z: -6 },
                            rotation: 0,
                            teleportNearbyPlayerLocation: { x: -86, y: 74, z: -3 },
                        },
                        {
                            type: "teamUpgrade",
                            location: { x: -86, y: 74, z: 6 },
                            rotation: 180,
                            teleportNearbyPlayerLocation: { x: -86, y: 74, z: 3 },
                        },
                    ],
                },
            ],
            islandLoadTime: 4,
            healPoolRadius: 15,
            playerCouldIntoShop: false,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 2,
                islandData: [
                    { location: { x: 22, y: 64, z: -53 } },
                    { location: { x: 25, y: 64, z: 22 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: -53, y: 64, z: 25 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: -53, y: 64, z: -53 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            { id: "center_island", loadTime: 15, islandData: [{ location: { x: -30, y: 55, z: -30 } }] },
        ],
        size: { heightLimitMax: 105, heightLimitMin: 67 },
    },
};
