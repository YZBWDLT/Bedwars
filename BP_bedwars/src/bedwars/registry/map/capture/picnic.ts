// *-*-*-*-*-*-* 野餐 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 野餐（夺点模式版本）。 */
export const picnicCapture: MapData = {
    description: { id: "picnic_capture", name: "野餐" },
    components: {
        capture: {
            validBeds: [
                { location: { x: 0, y: 64, z: -63 }, teamId: TeamType.Red },
                { location: { x: 0, y: 64, z: 61 }, teamId: TeamType.Blue },
                { location: { x: 48, y: 64, z: 10 } },
                { location: { x: 0, y: 64, z: -1 } },
                { location: { x: -48, y: 64, z: -11 } },
            ],
            score: 1500,
        },
        resource: {
            diamondSpawner: [
                { x: -36, y: 65, z: -38 },
                { x: 36, y: 65, z: -33 },
                { x: 36, y: 65, z: 37 },
                { x: -36, y: 65, z: 32 },
            ],
            emeraldSpawner: [
                { x: -7, y: 69, z: -11 },
                { x: 8, y: 69, z: 12 },
            ],
            distributeResource: false,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: 0, y: 64, z: -63 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 0, y: 63, z: -78 },
                    spawnpointLocation: { x: 0, y: 63, z: -74 },
                    chestLocation: { x: 3, y: 63, z: -73 },
                    island: { location: { x: -12, y: 54, z: -82 } },
                    flagFrom: { x: -5, y: 63, z: -59 },
                    flagTo: { x: 13, y: 80, z: -72 },
                    trader: [
                        { location: { x: 6, y: 63, z: -75.5 }, rotation: 90, type: "item" },
                        { location: { x: -6, y: 63, z: -75.5 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 0, y: 64, z: 61 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 0, y: 63, z: 77 },
                    spawnpointLocation: { x: 0, y: 63, z: 73 },
                    chestLocation: { x: -3, y: 63, z: 72 },
                    island: { location: { x: -16, y: 54, z: 33 }, rotation: minecraft.StructureRotation.Rotate180 },
                    flagFrom: { x: 5, y: 63, z: 58 },
                    flagTo: { x: -13, y: 80, z: 71 },
                    trader: [
                        { location: { x: -6, y: 63, z: 74.5 }, rotation: 270, type: "item" },
                        { location: { x: 6, y: 63, z: 74.5 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
            ],
            healPoolRadius: 19,
            islandLoadTime: 4,
        },
        island: [
            {
                id: "side_island",
                loadTime: 1,
                islandData: [
                    { location: { x: 38, y: 57, z: -5 } },
                    { location: { x: -63, y: 57, z: -23 }, rotation: minecraft.StructureRotation.Rotate180 },
                ],
            },
            {
                id: "diamond_island",
                loadTime: 1,
                islandData: [
                    { location: { x: 29, y: 58, z: -44 } },
                    { location: { x: 29, y: 58, z: 31 }, mirror: minecraft.StructureMirrorAxis.X },
                    { location: { x: -48, y: 58, z: -49 }, mirror: minecraft.StructureMirrorAxis.Z },
                    { location: { x: -48, y: 58, z: 26 }, mirror: minecraft.StructureMirrorAxis.XZ },
                ],
            },
            { id: "center_island", loadTime: 10, islandData: [{ location: { x: -21, y: 48, z: -22 } }] },
        ],
        size: { heightLimitMax: 89, heightLimitMin: 59 },
    },
};
