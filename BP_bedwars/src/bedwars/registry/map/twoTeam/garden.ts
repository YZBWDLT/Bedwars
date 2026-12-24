// *-*-*-*-*-*-* 花园 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 花园。 */
export const garden: MapData = {
    description: { id: "garden", name: "花园" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 0, y: 77, z: -52 },
                { x: 0, y: 77, z: 52 },
            ],
            emeraldSpawner: [
                { x: -21, y: 76, z: -21 },
                { x: 21, y: 76, z: 21 },
            ],
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: 79, y: 77, z: 0 },
                    resourceLocation: { x: 98, y: 79, z: 0 },
                    spawnpointLocation: { x: 94, y: 79, z: 0 },
                    chestLocation: { x: 91, y: 79, z: 4 },
                    island: { location: { x: 73, y: 69, z: -15 } },
                    flagFrom: { x: 91, y: 79, z: -8 },
                    flagTo: { x: 91, y: 84, z: 8 },
                    trader: [
                        { location: { x: 94, y: 79, z: 8 }, rotation: 180, type: "item" },
                        { location: { x: 94, y: 79, z: -8 }, rotation: 0, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: -79, y: 77, z: 0 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    resourceLocation: { x: -98, y: 79, z: 0 },
                    spawnpointLocation: { x: -94, y: 79, z: 0 },
                    chestLocation: { x: -91, y: 79, z: 4 },
                    island: { location: { x: -104, y: 69, z: -15 }, mirror: minecraft.StructureMirrorAxis.Z },
                    flagFrom: { x: -91, y: 79, z: 8 },
                    flagTo: { x: -91, y: 84, z: -8 },
                    trader: [
                        { location: { x: -94, y: 79, z: -8 }, rotation: 0, type: "item" },
                        { location: { x: -94, y: 79, z: 8 }, rotation: 180, type: "teamUpgrade" },
                    ],
                },
            ],
            islandLoadTime: 2,
            healPoolRadius: 21,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 2,
                islandData: [
                    { location: { x: -20, y: 64, z: -65 } },
                    { location: { x: -20, y: 64, z: 40 }, mirror: minecraft.StructureMirrorAxis.X },
                ],
            },
            { id: "center_island", loadTime: 12, islandData: [{ location: { x: -30, y: 54, z: -30 } }] },
        ],
        size: { heightLimitMax: 97, heightLimitMin: 67 },
    },
};
