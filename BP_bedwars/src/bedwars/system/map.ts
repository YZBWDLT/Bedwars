// *-*-*-*-*-*-* 起床战争地图 *-*-*-*-*-*-*
// 保存起床战争的地图数据及相关方法。

import * as minecraft from "@minecraft/server";
import * as lib from "../lib";
import * as data from "../data";
import type { TeamType } from "./common";
import type { TeamData } from "./team";

// ===== 地图格式接口定义 =====

/** 定义一张地图的基本信息。 */
export interface MapData {
    /** 地图描述。 */
    description: MapDescription;

    /** 地图使用的组件。 */
    components: MapComponent;
}

/** 地图的描述，记录所有地图共有的身份信息。 */
export interface MapDescription {
    /** 地图 ID。 */
    id: string;

    /** 地图名称，需指定为语言文件键名。 */
    name: string;
}

/** 地图的组件，按领域记录地图的位置数据与可配置功能。 */
export interface MapComponent {
    /** 规定地图的资源点运行。 */
    resource: MapResourceComponent;

    /** 规定地图的队伍信息。 */
    team: MapTeamComponent;

    /** 规定地图的非队伍岛屿。 */
    island: MapIslandComponent[];

    /** 规定地图大小，包括长、宽、高的规定。 */
    size?: MapSizeComponent;

    /** （仅夺点模式可用）规定夺点模式的有效床点位等。 */
    capture?: MapCaptureModeComponent;

    /** 地图将移除物品掉落物的类型。 */
    removeItemEntity?: string[];
}

/** 地图资源组件，规定地图资源的生成点与生成方式。 */
export interface MapResourceComponent {
    /** 钻石生成点位置，需指定为生成点下方钻石块所在的位置。 */
    diamondSpawner: minecraft.Vector3[];

    /** 绿宝石生成点位置，需指定为生成点下方绿宝石块所在的位置。 */
    emeraldSpawner: minecraft.Vector3[];

    /** 生成资源时是否分散，如果是则在每次生成时 3*3 地分散式生成资源 | 默认值：`true` */
    distributeResource?: boolean;

    /** 生成资源时是否清除资源的速度向量 | 默认值：`true` */
    clearVelocity?: boolean;

    /** 一次最多生成铁的数量 | 默认值：`5` */
    ironSpawnTimes?: number;
}

/** 地图队伍组件，规定地图的队伍、岛屿与相关行为。 */
export interface MapTeamComponent {
    /** 定义各队伍的信息。 */
    teamData: TeamData[];

    /** 定义岛屿加载时间，单位：秒，必须定义结构"(地图 ID):team_island"，推荐以结构文件大小为基准，每 100 kB 加 1 秒 */
    islandLoadTime: number;

    /** 治愈池半径 | 默认值：`20` */
    healPoolRadius?: number;

    /** 玩家是否能够进入商店，若设置为`false`则在玩家接近商人后将玩家传送出去 | 默认值：`true` */
    playerCouldIntoShop?: boolean;
}

/** 地图尺寸组件，规定地图的大小与高度限制。 */
export interface MapSizeComponent {
    /** 地图的 x 方向半边长大小 | 默认值：`105` */
    sizeX?: number;

    /** 地图的 z 方向半边长大小 | 默认值：`105` */
    sizeZ?: number;

    /** 最高高度限制，在高于此高度的位置放置方块时会阻止之，并且同时规定该地图中旁观模式的玩家重生在何高度（高于该高度 7 格） | 默认值：`110` */
    heightLimitMax?: number;

    /** 最低高度限制，在低于此高度的位置放置方块时会阻止之 | 默认值：`50` */
    heightLimitMin?: number;
}

/** 地图岛屿组件（非队伍岛屿） */
export interface MapIslandComponent {
    /** 结构名称，在加载时会自动查找"(地图 ID):(此 id)"结构并加载之 */
    id: string;
    /** 定义岛屿加载时间，单位：秒，必须定义结构"(地图 ID):(此 id)"，推荐以结构文件大小为基准，每 100 kB 加 1 秒 */
    loadTime: number;
    /** 定义该队伍的岛屿加载信息 */
    islandData: StructureLoadData[];
}

/** 地图夺点模式组件 */
export interface MapCaptureModeComponent {
    /** 所有床的有效点位 */
    validBeds: ValidBedData[];
    /** 开始游戏时，每队的分数 */
    score: number;
}

/** 结构加载数据 */
export interface StructureLoadData {
    /** 定义该岛屿结构加载位置。 */
    location: minecraft.Vector3;

    /** 定义该岛屿的结构镜像加载。 */
    mirror?: minecraft.StructureMirrorAxis;

    /** 定义该岛屿的结构旋转加载。 */
    rotation?: minecraft.StructureRotation;
}

/** 有效床数据（夺点模式） */
export interface ValidBedData {
    /** 床的位置。 */
    location: minecraft.Vector3;

    /** 该床归何队伍所有。 */
    teamId?: TeamType;
}

// ===== 地图定义 =====

/** 代表一张起床战争地图。 */
export class BedwarsMap {
    /** 地图定义。 */
    readonly definition: MapData;

    /** 治愈池半径。 */
    readonly healPoolRadius: number;

    static getRandom(): BedwarsMap {
        return new BedwarsMap();
    }
}
