// *-*-*-*-*-*-* 极寒 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 极寒。 */
export const frost: MapData = {
    description: { id: "frost", name: "极寒" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 38, y: 75, z: -10 },
                { x: -38, y: 75, z: 10 },
            ],
            emeraldSpawner: [
                { x: 0, y: 76, z: -12 },
                { x: 0, y: 76, z: 12 },
            ],
            distributeResource: false,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: 0, y: 72, z: 59 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 0, y: 72, z: 75 },
                    spawnpointLocation: { x: 0, y: 72, z: 70 },
                    chestLocation: { x: 4, y: 72, z: 68 },
                    island: { location: { x: -13, y: 55, z: 55 } },
                    trader: [
                        { location: { x: -6, y: 72, z: 71 }, rotation: 270, type: "item" },
                        { location: { x: 6, y: 72, z: 71 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 0, y: 72, z: -59 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 0, y: 72, z: -75 },
                    spawnpointLocation: { x: 0, y: 72, z: -70 },
                    chestLocation: { x: 4, y: 72, z: -68 },
                    island: { location: { x: -13, y: 55, z: -81 }, mirror: minecraft.StructureMirrorAxis.X },
                    trader: [
                        { location: { x: 6, y: 72, z: -71 }, rotation: 90, type: "item" },
                        { location: { x: -6, y: 72, z: -71 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
            ],
            islandLoadTime: 2,
            healPoolRadius: 15,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 1,
                islandData: [
                    { location: { x: 29, y: 60, z: -20 } },
                    { location: { x: -46, y: 60, z: -2 }, rotation: minecraft.StructureRotation.Rotate180 },
                ],
            },
            { id: "center_island", loadTime: 4, islandData: [{ location: { x: -13, y: 56, z: -22 } }] },
        ],
        size: { heightLimitMax: 97, heightLimitMin: 69 },
    },
};
