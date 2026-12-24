// *-*-*-*-*-*-* 竞技场 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 竞技场。 */
export const lectus: MapData = {
    description: { id: "lectus", name: "竞技场" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 0, y: 64, z: -54 },
                { x: 54, y: 64, z: 0 },
                { x: 0, y: 64, z: 54 },
                { x: -54, y: 64, z: 0 },
            ],
            emeraldSpawner: [
                { x: -14, y: 64, z: 0 },
                { x: 14, y: 64, z: 0 },
            ],
            distributeResource: false,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: -40, y: 66, z: -42 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    chestLocation: { x: -49, y: 66, z: -52 },
                    flagFrom: { x: -43, y: 66, z: -44 },
                    flagTo: { x: -52, y: 82, z: -53 },
                    island: { location: { x: -58, y: 55, z: -59 } },
                    resourceLocation: { x: -45, y: 66, z: -53 },
                    spawnpointLocation: { x: -47, y: 66, z: -48 },
                    trader: [
                        { type: "item", location: { x: -52, y: 66, z: -45 }, rotation: 270 },
                        { type: "teamUpgrade", location: { x: -52, y: 66, z: -47 }, rotation: 270 },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 42, y: 66, z: -40 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    chestLocation: { x: 52, y: 66, z: -49 },
                    flagFrom: { x: 44, y: 66, z: -43 },
                    flagTo: { x: 53, y: 82, z: -52 },
                    island: { location: { x: 36, y: 55, z: -58 }, rotation: minecraft.StructureRotation.Rotate90 },
                    resourceLocation: { x: 53, y: 66, z: -45 },
                    spawnpointLocation: { x: 48, y: 66, z: -47 },
                    trader: [
                        { type: "item", location: { x: 45, y: 66, z: -52 }, rotation: 0 },
                        { type: "teamUpgrade", location: { x: 47, y: 66, z: -52 }, rotation: 0 },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: 40, y: 66, z: 42 },
                    chestLocation: { x: 49, y: 66, z: 52 },
                    flagFrom: { x: 43, y: 66, z: 44 },
                    flagTo: { x: 52, y: 82, z: 53 },
                    island: { location: { x: 35, y: 55, z: 36 }, rotation: minecraft.StructureRotation.Rotate180 },
                    resourceLocation: { x: 45, y: 66, z: 53 },
                    spawnpointLocation: { x: 47, y: 66, z: 48 },
                    trader: [
                        { type: "item", location: { x: 52, y: 66, z: 45 }, rotation: 90 },
                        { type: "teamUpgrade", location: { x: 52, y: 66, z: 47 }, rotation: 90 },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: -42, y: 66, z: 40 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    chestLocation: { x: -52, y: 66, z: 49 },
                    flagFrom: { x: -44, y: 66, z: 43 },
                    flagTo: { x: -53, y: 82, z: 52 },
                    island: { location: { x: -59, y: 55, z: 35 }, rotation: minecraft.StructureRotation.Rotate270 },
                    resourceLocation: { x: -53, y: 66, z: 45 },
                    spawnpointLocation: { x: -48, y: 66, z: 47 },
                    trader: [
                        { type: "item", location: { x: -45, y: 66, z: 52 }, rotation: 0 },
                        { type: "teamUpgrade", location: { x: -47, y: 66, z: 52 }, rotation: 0 },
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
                    { location: { x: -10, y: 56, z: -64 } },
                    { location: { x: 45, y: 56, z: -10 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: -10, y: 56, z: 45 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: -64, y: 56, z: -10 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            { id: "center_island", loadTime: 6, islandData: [{ location: { x: -22, y: 49, z: -22 } }] },
        ],
        size: { heightLimitMin: 59, heightLimitMax: 91 },
    },
};
