// *-*-*-*-*-*-* 屋顶 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 屋顶。 */
export const rooftop: MapData = {
    description: { id: "rooftop", name: "屋顶" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 39, y: 70, z: 39 },
                { x: -39, y: 70, z: 39 },
                { x: 39, y: 70, z: -39 },
                { x: -39, y: 70, z: -39 },
            ],
            emeraldSpawner: [
                { x: 11, y: 79, z: 11 },
                { x: -11, y: 79, z: -11 },
                { x: 11, y: 70, z: 13 },
                { x: -11, y: 70, z: -13 },
            ],
            distributeResource: false,
            ironSpawnTimes: 3,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: -34, y: 66, z: -79 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: -34, y: 66, z: -96 },
                    spawnpointLocation: { x: -34, y: 66, z: -89 },
                    chestLocation: { x: -38, y: 66, z: -85 },
                    island: { location: { x: -47, y: 20, z: -100 }, mirror: minecraft.StructureMirrorAxis.X },
                    flagFrom: { x: -42, y: 66, z: -83 },
                    flagTo: { x: -40, y: 81, z: -87 },
                    trader: [
                        { location: { x: -28, y: 66, z: -90.5 }, rotation: 90, type: "item" },
                        { location: { x: -40, y: 66, z: -90.5 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 34, y: 66, z: -79 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 34, y: 66, z: -96 },
                    spawnpointLocation: { x: 34, y: 66, z: -89 },
                    chestLocation: { x: 38, y: 66, z: -85 },
                    island: { location: { x: 21, y: 20, z: -100 }, mirror: minecraft.StructureMirrorAxis.XZ },
                    flagFrom: { x: 42, y: 66, z: -83 },
                    flagTo: { x: 40, y: 81, z: -87 },
                    trader: [
                        { location: { x: 40, y: 66, z: -90.5 }, rotation: 90, type: "item" },
                        { location: { x: 28, y: 66, z: -90.5 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: 79, y: 66, z: -34 },
                    resourceLocation: { x: 96, y: 66, z: -34 },
                    spawnpointLocation: { x: 89, y: 66, z: -34 },
                    chestLocation: { x: 85, y: 66, z: -38 },
                    island: {
                        location: { x: 75, y: 20, z: -47 },
                        rotation: minecraft.StructureRotation.Rotate90,
                        mirror: minecraft.StructureMirrorAxis.X,
                    },
                    flagFrom: { x: 83, y: 66, z: -42 },
                    flagTo: { x: 87, y: 81, z: -40 },
                    trader: [
                        { location: { x: 90.5, y: 66, z: -28 }, rotation: 180, type: "item" },
                        { location: { x: 90.5, y: 66, z: -40 }, rotation: 0, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: 79, y: 66, z: 34 },
                    resourceLocation: { x: 96, y: 66, z: 34 },
                    spawnpointLocation: { x: 89, y: 66, z: 34 },
                    chestLocation: { x: 85, y: 66, z: 38 },
                    island: {
                        location: { x: 75, y: 20, z: 21 },
                        rotation: minecraft.StructureRotation.Rotate90,
                        mirror: minecraft.StructureMirrorAxis.XZ,
                    },
                    flagFrom: { x: 83, y: 66, z: 42 },
                    flagTo: { x: 87, y: 81, z: 40 },
                    trader: [
                        { location: { x: 90.5, y: 66, z: 40 }, rotation: 180, type: "item" },
                        { location: { x: 90.5, y: 66, z: 28 }, rotation: 0, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Cyan,
                    bedLocation: { x: 34, y: 66, z: 79 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 34, y: 66, z: 96 },
                    spawnpointLocation: { x: 34, y: 66, z: 89 },
                    chestLocation: { x: 38, y: 66, z: 85 },
                    island: { location: { x: 21, y: 20, z: 75 }, mirror: minecraft.StructureMirrorAxis.Z },
                    flagFrom: { x: 42, y: 66, z: 83 },
                    flagTo: { x: 40, y: 81, z: 87 },
                    trader: [
                        { location: { x: 28, y: 66, z: 90.5 }, rotation: 270, type: "item" },
                        { location: { x: 40, y: 66, z: 90.5 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.White,
                    bedLocation: { x: -34, y: 66, z: 79 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: -34, y: 66, z: 96 },
                    spawnpointLocation: { x: -34, y: 66, z: 89 },
                    chestLocation: { x: -38, y: 66, z: 85 },
                    island: { location: { x: -47, y: 20, z: 75 } },
                    trader: [
                        { location: { x: -40, y: 66, z: 90.5 }, rotation: 270, type: "item" },
                        { location: { x: -28, y: 66, z: 90.5 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Pink,
                    bedLocation: { x: -79, y: 66, z: 34 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -96, y: 66, z: 34 },
                    spawnpointLocation: { x: -89, y: 66, z: 34 },
                    chestLocation: { x: -85, y: 66, z: 38 },
                    island: {
                        location: { x: -100, y: 20, z: 21 },
                        rotation: minecraft.StructureRotation.Rotate90,
                        mirror: minecraft.StructureMirrorAxis.Z,
                    },
                    flagFrom: { x: -83, y: 66, z: 42 },
                    flagTo: { x: -87, y: 81, z: 40 },
                    trader: [
                        { location: { x: -90.5, y: 66, z: 28 }, rotation: 0, type: "item" },
                        { location: { x: -90.5, y: 66, z: 40 }, rotation: 180, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Gray,
                    bedLocation: { x: -79, y: 66, z: -34 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -96, y: 66, z: -34 },
                    spawnpointLocation: { x: -89, y: 66, z: -34 },
                    chestLocation: { x: -85, y: 66, z: -38 },
                    island: { location: { x: -100, y: 20, z: -47 }, rotation: minecraft.StructureRotation.Rotate90 },
                    flagFrom: { x: -83, y: 66, z: -42 },
                    flagTo: { x: -87, y: 81, z: -40 },
                    trader: [
                        { location: { x: -90.5, y: 66, z: -40 }, rotation: 0, type: "item" },
                        { location: { x: -90.5, y: 66, z: -28 }, rotation: 180, type: "teamUpgrade" },
                    ],
                },
            ],
            healPoolRadius: 14,
            islandLoadTime: 4,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 2,
                islandData: [
                    { location: { x: -49, y: 20, z: -49 } },
                    { location: { x: 29, y: 20, z: -49 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: 29, y: 20, z: 29 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: -49, y: 20, z: 29 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            {
                id: "center_island_1",
                loadTime: 9,
                islandData: [
                    { location: { x: -22, y: 20, z: 24 } },
                    { location: { x: -70, y: 20, z: -18 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: -18, y: 20, z: -70 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: 24, y: 20, z: -22 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            { id: "center_island_2", loadTime: 11, islandData: [{ location: { x: -22, y: 20, z: -22 } }] },
        ],
        size: { heightLimitMax: 91, heightLimitMin: 62 },
        removeItemEntity: ["minecraft:white_carpet", "minecraft:rail", "minecraft:detector_rail", "minecraft:flower_pot"],
    },
};
