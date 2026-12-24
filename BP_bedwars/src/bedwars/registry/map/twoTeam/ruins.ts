// *-*-*-*-*-*-* 地图：废墟 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 地图：废墟。 */
export const ruins: MapData = {
    description: { id: "ruins", name: "废墟" },
    components: {
        resource: {
            diamondSpawner: [
                { x: -47, y: 69, z: -10 },
                { x: 47, y: 69, z: 10 },
            ],
            emeraldSpawner: [
                { x: 17, y: 69, z: -6 },
                { x: -17, y: 69, z: 6 },
            ],
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: -4, y: 71, z: -64 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    resourceLocation: { x: 0, y: 72, z: -82 },
                    spawnpointLocation: { x: 0, y: 72, z: -78 },
                    chestLocation: { x: 5, y: 72, z: -76 },
                    island: { location: { x: -15, y: 61, z: -88 } },
                    flagFrom: { x: -6, y: 76, z: -72 },
                    flagTo: { x: 6, y: 79, z: -76 },
                    trader: [
                        { location: { x: 6, y: 72, z: -79.5 }, rotation: 90, type: "item" },
                        { location: { x: -6, y: 72, z: -79.5 }, rotation: 270, type: "teamUpgrade" },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 4, y: 71, z: 64 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    resourceLocation: { x: 0, y: 72, z: 82 },
                    spawnpointLocation: { x: 0, y: 72, z: 78 },
                    chestLocation: { x: -5, y: 72, z: 76 },
                    island: { location: { x: -15, y: 61, z: 59 }, rotation: minecraft.StructureRotation.Rotate180 },
                    flagFrom: { x: 6, y: 76, z: 72 },
                    flagTo: { x: -6, y: 79, z: 76 },
                    trader: [
                        { location: { x: -6, y: 72, z: 79.5 }, rotation: 270, type: "item" },
                        { location: { x: 6, y: 72, z: 79.5 }, rotation: 90, type: "teamUpgrade" },
                    ],
                },
            ],
            islandLoadTime: 2,
            healPoolRadius: 20,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 2,
                islandData: [
                    { location: { x: -60, y: 62, z: -22 } },
                    { location: { x: 35, y: 62, z: -7 }, rotation: minecraft.StructureRotation.Rotate180 },
                ],
            },
            { id: "center_island", loadTime: 5, islandData: [{ location: { x: -24, y: 61, z: -25 } }] },
        ],
        size: { heightLimitMax: 96, heightLimitMin: 65 },
    },
};
