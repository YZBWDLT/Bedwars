// *-*-*-*-*-*-* 入侵 *-*-*-*-*-*-*

import * as minecraft from "@minecraft/server";
import { TeamType } from "../../../system/common";
import type { MapData } from "../../../system/map";

/** 入侵。 */
export const invasion: MapData = {
    description: { id: "invasion", name: "入侵" },
    components: {
        resource: {
            diamondSpawner: [
                { x: 48, y: 86, z: 0 },
                { x: 0, y: 86, z: 48 },
                { x: -48, y: 86, z: 0 },
                { x: 0, y: 86, z: -48 },
            ],
            emeraldSpawner: [
                { x: 13, y: 99, z: 0 },
                { x: -13, y: 99, z: 0 },
            ],
            distributeResource: false,
        },
        team: {
            teamData: [
                {
                    id: TeamType.Red,
                    bedLocation: { x: 39, y: 94, z: -39 },
                    bedRotation: minecraft.StructureRotation.Rotate270,
                    chestLocation: { x: 46, y: 94, z: -42 },
                    flagFrom: { x: 28, y: 77, z: -68 },
                    flagTo: { x: 68, y: 110, z: -28 },
                    island: { location: { x: 28, y: 77, z: -68 }, rotation: minecraft.StructureRotation.None },
                    resourceLocation: { x: 51, y: 93, z: -51 },
                    spawnpointLocation: { x: 48, y: 93, z: -48 },
                    trader: [
                        { type: "item", location: { x: 52, y: 93, z: -44 }, rotation: 135 },
                        { type: "teamUpgrade", location: { x: 44, y: 93, z: -52 }, rotation: 315 },
                    ],
                },
                {
                    id: TeamType.Blue,
                    bedLocation: { x: 39, y: 94, z: 39 },
                    bedRotation: minecraft.StructureRotation.None,
                    chestLocation: { x: 42, y: 94, z: 46 },
                    flagFrom: { x: 68, y: 77, z: 28 },
                    flagTo: { x: 28, y: 110, z: 68 },
                    island: { location: { x: 28, y: 77, z: 28 }, rotation: minecraft.StructureRotation.Rotate90 },
                    resourceLocation: { x: 51, y: 93, z: 51 },
                    spawnpointLocation: { x: 48, y: 93, z: 48 },
                    trader: [
                        { type: "item", location: { x: 44, y: 93, z: 52 }, rotation: 225 },
                        { type: "teamUpgrade", location: { x: 52, y: 93, z: 44 }, rotation: 45 },
                    ],
                },
                {
                    id: TeamType.Green,
                    bedLocation: { x: -39, y: 94, z: 39 },
                    bedRotation: minecraft.StructureRotation.Rotate90,
                    chestLocation: { x: -46, y: 94, z: 42 },
                    flagFrom: { x: -28, y: 77, z: 68 },
                    flagTo: { x: -68, y: 110, z: 28 },
                    island: { location: { x: -68, y: 77, z: 28 }, rotation: minecraft.StructureRotation.Rotate180 },
                    resourceLocation: { x: -51, y: 93, z: 51 },
                    spawnpointLocation: { x: -48, y: 93, z: 48 },
                    trader: [
                        { type: "item", location: { x: -52, y: 93, z: 44 }, rotation: 315 },
                        { type: "teamUpgrade", location: { x: -44, y: 93, z: 52 }, rotation: 135 },
                    ],
                },
                {
                    id: TeamType.Yellow,
                    bedLocation: { x: -39, y: 94, z: -39 },
                    bedRotation: minecraft.StructureRotation.Rotate180,
                    chestLocation: { x: -42, y: 94, z: -46 },
                    flagFrom: { x: -68, y: 77, z: -28 },
                    flagTo: { x: -28, y: 110, z: -68 },
                    island: { location: { x: -68, y: 77, z: -68 }, rotation: minecraft.StructureRotation.Rotate270 },
                    resourceLocation: { x: -51, y: 93, z: -51 },
                    spawnpointLocation: { x: -48, y: 93, z: -48 },
                    trader: [
                        { type: "item", location: { x: -44, y: 93, z: -52 }, rotation: 45 },
                        { type: "teamUpgrade", location: { x: -52, y: 93, z: -44 }, rotation: 225 },
                    ],
                },
            ],
            islandLoadTime: 4,
            healPoolRadius: 19,
        },
        island: [
            {
                id: "diamond_island",
                loadTime: 1,
                islandData: [
                    { location: { x: 36, y: 74, z: -10 } },
                    { location: { x: -9, y: 74, z: 36 }, rotation: minecraft.StructureRotation.Rotate90 },
                    { location: { x: -60, y: 74, z: -9 }, rotation: minecraft.StructureRotation.Rotate180 },
                    { location: { x: -10, y: 74, z: -60 }, rotation: minecraft.StructureRotation.Rotate270 },
                ],
            },
            { id: "center_island", loadTime: 8, islandData: [{ location: { x: -24, y: 70, z: -32 } }] },
        ],
        size: { heightLimitMin: 72, heightLimitMax: 110 },
    },
};
