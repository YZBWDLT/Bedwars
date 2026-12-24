// *-*-*-*-*-*-* 冰川 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 冰川。 */
export const glacier: MapData = {
    description: { id: "glacier", name: "冰川" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 0, y: 79, z: 50 },
                { x: 0, y: 79, z: -50 },
                { x: 50, y: 79, z: 0 },
                { x: -50, y: 79, z: 0 },
            ],
            emeraldSpawner: [
                { x: 20, y: 78, z: 20 },
                { x: 20, y: 78, z: -20 },
                { x: -20, y: 78, z: 20 },
                { x: -20, y: 78, z: -20 },
            ],
            distributeResource: false,
            ironSpawnTimes: 3,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: -32, y: 81, z: -65 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: -32, y: 81, z: -86 },
                    spawnpointLocation: { x: -32, y: 81, z: -80 },
                    chestLocation: { x: -35, y: 81, z: -76 },
                    island: { location: { x: -44, y: 66, z: -89 }, mirror: minecraft.StructureMirrorAxis.X },
                    flagFrom: { x: -35, y: 81, z: -71 },
                    flagTo: { x: -21, y: 95, z: -79 },
                    trader: [
                        { location: { x: -28.5, y: 81, z: -87 }, rotation: 0, type: "item" },
                        { location: { x: -35.5, y: 81, z: -87 }, rotation: 0, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 32, y: 81, z: -65 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 32, y: 81, z: -86 },
                    spawnpointLocation: { x: 32, y: 81, z: -80 },
                    chestLocation: { x: 35, y: 81, z: -76 },
                    island: { location: { x: 19, y: 66, z: -89 }, mirror: minecraft.StructureMirrorAxis.XZ },
                    flagFrom: { x: 35, y: 81, z: -71 },
                    flagTo: { x: 21, y: 95, z: -79 },
                    trader: [
                        { location: { x: 35.5, y: 81, z: -87 }, rotation: 0, type: "item" },
                        { location: { x: 28.5, y: 81, z: -87 }, rotation: 0, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: 65, y: 81, z: -32 },
                    resourceLocation: { x: 86, y: 81, z: -32 },
                    spawnpointLocation: { x: 80, y: 81, z: -32 },
                    chestLocation: { x: 76, y: 81, z: -35 },
                    island: {
                        location: { x: 62, y: 66, z: -44 },
                        rotation: minecraft.StructureRotation.Rotate90,
                        mirror: minecraft.StructureMirrorAxis.X,
                    },
                    flagFrom: { x: 71, y: 81, z: -35 },
                    flagTo: { x: 79, y: 95, z: -21 },
                    trader: [
                        { location: { x: 87, y: 81, z: -28.5 }, rotation: 90, type: "item" },
                        { location: { x: 87, y: 81, z: -35.5 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: 65, y: 81, z: 32 },
                    resourceLocation: { x: 86, y: 81, z: 32 },
                    spawnpointLocation: { x: 80, y: 81, z: 32 },
                    chestLocation: { x: 76, y: 81, z: 35 },
                    island: {
                        location: { x: 62, y: 66, z: 19 },
                        rotation: minecraft.StructureRotation.Rotate90,
                        mirror: minecraft.StructureMirrorAxis.XZ,
                    },
                    flagFrom: { x: 71, y: 81, z: 35 },
                    flagTo: { x: 79, y: 95, z: 21 },
                    trader: [
                        { location: { x: 87, y: 81, z: 35.5 }, rotation: 90, type: "item" },
                        { location: { x: 87, y: 81, z: 28.5 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Cyan,
                    bedLocation: { x: 32, y: 81, z: 65 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 32, y: 81, z: 86 },
                    spawnpointLocation: { x: 32, y: 81, z: 80 },
                    chestLocation: { x: 35, y: 81, z: 76 },
                    island: { location: { x: 19, y: 66, z: 62 }, mirror: minecraft.StructureMirrorAxis.Z },
                    flagFrom: { x: 35, y: 81, z: 71 },
                    flagTo: { x: 21, y: 95, z: 79 },
                    trader: [
                        { location: { x: 28.5, y: 81, z: 87 }, rotation: 180, type: "item" },
                        { location: { x: 35.5, y: 81, z: 87 }, rotation: 180, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.White,
                    bedLocation: { x: -32, y: 81, z: 65 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: -32, y: 81, z: 86 },
                    spawnpointLocation: { x: -32, y: 81, z: 80 },
                    chestLocation: { x: -35, y: 81, z: 76 },
                    island: { location: { x: -44, y: 66, z: 62 } },
                    trader: [
                        { location: { x: -35.5, y: 81, z: 87 }, rotation: 180, type: "item" },
                        { location: { x: -28.5, y: 81, z: 87 }, rotation: 180, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Pink,
                    bedLocation: { x: -65, y: 81, z: 32 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -86, y: 81, z: 32 },
                    spawnpointLocation: { x: -80, y: 81, z: 32 },
                    chestLocation: { x: -76, y: 81, z: 35 },
                    island: {
                        location: { x: -89, y: 66, z: 19 },
                        rotation: minecraft.StructureRotation.Rotate90,
                        mirror: minecraft.StructureMirrorAxis.Z,
                    },
                    flagFrom: { x: -71, y: 81, z: 35 },
                    flagTo: { x: -79, y: 95, z: 21 },
                    trader: [
                        { location: { x: -87, y: 81, z: 28.5 }, rotation: 270, type: "item" },
                        { location: { x: -87, y: 81, z: 35.5 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Gray,
                    bedLocation: { x: -65, y: 81, z: -32 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -86, y: 81, z: -32 },
                    spawnpointLocation: { x: -80, y: 81, z: -32 },
                    chestLocation: { x: -76, y: 81, z: -35 },
                    island: { location: { x: -89, y: 66, z: -44 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: -71, y: 81, z: -35 },
                    flagTo: { x: -79, y: 95, z: -21 },
                    trader: [
                        { location: { x: -87, y: 81, z: -35.5 }, rotation: 270, type: "item" },
                        { location: { x: -87, y: 81, z: -28.5 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
            ],
            healPoolRadius: 18,
            islandLoadTime: 2,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 1,
                islandData: [
                    { location: { x: -9, y: 75, z: 43 } },
                    { location: { x: -56, y: 75, z: -9 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: -9, y: 75, z: -56 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: 43, y: 75, z: -9 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            { id: "center_island", loadTime: 8, islandData: [{ location: { x: -27, y: 55, z: -27 } }] },
        ],
        size: { heightLimitMax: 106, heightLimitMin: 75 },
    },
};
