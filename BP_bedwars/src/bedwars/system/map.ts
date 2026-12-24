// *-*-*-*-*-*-* 起床战争地图 *-*-*-*-*-*-*
// 保存起床战争的地图数据及相关方法。

// [TODO] 这里仅做临时迁移，未来可能还会有很多要更改的内容。

import * as minecraft from "@minecraft/server";
import * as lib from "../lib";
import { SpeedMode } from "./settings";
import { BedwarsTeam, type TeamData, type TraderData } from "./team";
import { ResourceType, type TeamType } from "./common";
import { ResourceSpawner } from "./resource";
import type { BedwarsGame } from "./game";
import type { BedwarsPlayer } from "./player";
import { eightTeamMaps, fourTeamMaps, twoTeamCaptureMaps, twoTeamMaps } from "../registry/map";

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

// ===== 地图辅助类型 =====

/** 队伍岛屿信息。 */
export interface TeamIslandInfo {
    /** 队伍 ID，决定生成何种颜色的羊毛。 */
    teamId: TeamType;

    /** 岛屿结构加载位置。 */
    location: minecraft.Vector3;

    /** 加载结构所需时间，单位：秒。 */
    loadTime: number;

    /** 旗帜位置起始点。 */
    flagLocationFrom?: minecraft.Vector3;

    /** 旗帜位置终止点。 */
    flagLocationTo?: minecraft.Vector3;

    /** 岛屿是否镜像加载。 */
    mirror?: minecraft.StructureMirrorAxis;

    /** 岛屿旋转加载。 */
    rotation?: minecraft.StructureRotation;
}

// ===== 地图定义 =====

/** 代表一张起床战争地图。 */
export class BedwarsMap {
    constructor(game: BedwarsGame, mapData: MapData) {
        this.game = game;
        this.definition = mapData;
        this.id = mapData.description.id;
        this.name = mapData.description.name;

        // ===== 资源组件 =====
        const resourceComponent = mapData.components.resource;
        /** 生成资源时是否分散。 */
        const distributeResource = resourceComponent.distributeResource ?? true;
        /** 生成资源时是否清除向量。 */
        const clearVelocity = resourceComponent.clearVelocity ?? true;
        /** 一次最多生成铁的数量。 */
        const ironSpawnTimes = resourceComponent.ironSpawnTimes ?? 5;
        this.diamondSpawners = resourceComponent.diamondSpawner.map(location => {
            const spawner = new ResourceSpawner(this.game, ResourceType.Diamond, lib.Vector3Utils.center(location));
            spawner.distributeResource = distributeResource;
            spawner.clearVelocity = clearVelocity;
            return spawner;
        });
        this.emeraldSpawners = resourceComponent.emeraldSpawner.map(location => {
            const spawner = new ResourceSpawner(this.game, ResourceType.Emerald, lib.Vector3Utils.center(location));
            spawner.distributeResource = distributeResource;
            spawner.clearVelocity = clearVelocity;
            return spawner;
        });

        // ===== 队伍组件 =====
        const teamComponent = mapData.components.team;
        teamComponent.teamData.forEach(teamData => {
            const team = this.game.addTeam(teamData);
            // 将地图资源组件的生成配置同步到队伍的资源生成点
            [team.ironSpawner, team.goldSpawner, team.emeraldSpawner].forEach(spawner => {
                spawner.distributeResource = distributeResource;
                spawner.clearVelocity = clearVelocity;
            });
            team.ironSpawner.spawnAmount = ironSpawnTimes;
            teamData.trader.forEach(traderData => this.addTrader(traderData));
        });
        this.teamIslands = teamComponent.teamData.map(teamData => ({
            teamId: teamData.id,
            location: teamData.island.location,
            loadTime: teamComponent.islandLoadTime,
            ...(teamData.island.mirror !== undefined && { mirror: teamData.island.mirror }),
            ...(teamData.island.rotation !== undefined && { rotation: teamData.island.rotation }),
            ...(teamData.flagFrom !== undefined && { flagLocationFrom: teamData.flagFrom }),
            ...(teamData.flagTo !== undefined && { flagLocationTo: teamData.flagTo }),
        }));
        this.playerCouldIntoShop = teamComponent.playerCouldIntoShop ?? true;
        this.healPoolRadius = teamComponent.healPoolRadius ?? 20;

        // ===== 岛屿组件 =====
        this.islands = mapData.components.island;

        // ===== 尺寸组件 =====
        const sizeComponent = mapData.components.size;
        this.size.x = sizeComponent?.sizeX ?? 105;
        this.size.z = sizeComponent?.sizeZ ?? 105;
        this.heightLimitMax = sizeComponent?.heightLimitMax ?? 110;
        this.heightLimitMin = sizeComponent?.heightLimitMin ?? 50;
        this.spawnpoint = { x: 0, y: this.heightLimitMax + 7, z: 0 };

        // ===== 移除物品组件 =====
        if (mapData.components.removeItemEntity) this.removeItemEntity.push(...mapData.components.removeItemEntity);

        // ===== 夺点模式组件 =====
        const captureComponent = mapData.components.capture;
        if (captureComponent) {
            this.validBeds = captureComponent.validBeds.map(validBedData => ({
                location: validBedData.location,
                team: this.game.teams.find(team => team.id == validBedData.teamId),
            }));
        }

        // ===== 注册安全区位置 =====
        this.safeAreaLocation.spawnpoint = this.game.teams.map(team => team.spawnpoint);
        this.safeAreaLocation.trader = this.traders.map(trader => trader.location);
        this.safeAreaLocation.teamResource = this.game.teams.map(team => team.teamDefinition.resourceLocation);
        this.safeAreaLocation.diamond = this.diamondSpawners.map(spawner => spawner.location);
        this.safeAreaLocation.emerald = this.emeraldSpawners.map(spawner => spawner.location);
    }

    /** 本局起床战争游戏。 */
    readonly game: BedwarsGame;

    /** 地图定义。 */
    readonly definition: MapData;

    /** 地图 ID。 */
    readonly id: string;

    /** 地图名称。 */
    readonly name: string;

    // #region - 地图尺寸

    /** 最高高度限制，在高于此高度的位置放置方块会阻止。 */
    heightLimitMax: number = 110;

    /** 最低高度限制，在低于此高度的位置放置方块会阻止。 */
    heightLimitMin: number = 50;

    /** 重生点，重生时将按照旁观模式玩家的身份重生在此处。 */
    spawnpoint: minecraft.Vector3 = { x: 0, y: 100, z: 0 };

    /** 地图大小。 */
    readonly size = {
        /** x 方向半边长（地图的 x 最大值）。 */
        x: 105,

        /** z 方向半边长（地图的 z 最大值）。 */
        z: 105,

        /** prevX 方向半边长（上一张地图的 x 最大值）。 */
        prevX: 105,

        /** prevZ 方向半边长（上一张地图的 z 最大值）。 */
        prevZ: 105,
    };

    // #endregion

    /** 治愈池半径。 */
    readonly healPoolRadius: number;

    /** 玩家是否能够进入商店。 */
    playerCouldIntoShop: boolean = true;

    /** 地图将移除物品掉落物的类型。 */
    removeItemEntity: string[] = ["minecraft:stick"];

    /** 是否为单挑模式。
     * @remarks 暂时以 8 队地图视为单挑模式，后续改为按每队玩家数动态判断。
     */
    get isSolo(): boolean {
        return this.game.teams.length === 8;
    }

    // #region - 资源生成点

    /** 钻石生成点。 */
    diamondSpawners: ResourceSpawner[] = [];

    /** 绿宝石生成点。 */
    emeraldSpawners: ResourceSpawner[] = [];

    // #endregion

    // #region - 队伍与岛屿

    /** 队伍岛屿信息。 */
    teamIslands: TeamIslandInfo[] = [];

    /** 其他岛屿信息。 */
    islands: MapIslandComponent[] = [];

    /** 夺点模式下所有床的有效点位及归属队伍。 */
    validBeds: { location: minecraft.Vector3; team: BedwarsTeam | undefined }[] = [];

    // #endregion

    // #region - 商人

    /** 商人信息，包括位置、朝向、类型。 */
    traders: TraderData[] = [];

    /** 正在进行交易的商人信息。 */
    tradingTraders: TraderData[] = [];

    // #endregion

    // #region - 安全区

    /** 安全区位置。 */
    safeAreaLocation: {
        spawnpoint: minecraft.Vector3[];
        trader: minecraft.Vector3[];
        teamResource: minecraft.Vector3[];
        diamond: minecraft.Vector3[];
        emerald: minecraft.Vector3[];
    } = {
        /** 重生点，5 格内禁止放置方块。 */
        spawnpoint: [],

        /** 商人，3 格内禁止放置方块。 */
        trader: [],

        /** 队伍资源点，5 格内禁止放置方块。 */
        teamResource: [],

        /** 钻石点，2 格内禁止放置方块。 */
        diamond: [],

        /** 绿宝石点，2 格内禁止放置方块。 */
        emerald: [],
    };

    // #endregion

    // #region - 游戏事件

    /** 下一个事件。 */
    nextEvent = {
        /** 下一个事件的 ID。 */
        id: "",

        /** 下一个事件的倒计时，单位：秒。 */
        countdown: 360,

        /** 下一个事件的名称。 */
        name: "",
    };

    // #endregion

    // #region - 地图初始化与加载

    /** 从全部地图中随机生成一张地图。 */
    static getRandom(game: BedwarsGame): BedwarsMap {
        /** 全部地图数据。 */
        const allMaps = [
            ...Object.values(twoTeamMaps),
            ...Object.values(fourTeamMaps),
            ...Object.values(eightTeamMaps),
            ...Object.values(twoTeamCaptureMaps),
        ];
        return new BedwarsMap(game, allMaps[lib.JSUtils.number.randomInt(0, allMaps.length - 1)]!);
    }

    /** 获取地图结构加载完成需要的时间。 */
    getStructureLoadTime() {
        /** 队伍岛屿总共需要的加载时间。 */
        const teamIslandLoadTime = (this.teamIslands[0]?.loadTime ?? 0) * this.teamIslands.length;
        /** 其他岛屿总共需要的加载时间。 */
        const islandLoadTime = lib.JSUtils.number.sum(this.islands.map(island => island.loadTime * island.islandData.length));
        /** 实际所需加载时间。 */
        const realLoadTime = (teamIslandLoadTime + islandLoadTime) / this.getStructureLoadSpeed();
        return Math.ceil(realLoadTime);
    }

    /** 获取结构加载速度。 */
    getStructureLoadSpeed() {
        switch (this.game.settings.reload.loadSpeed) {
            case SpeedMode.VerySlow:
                return 0.25;
            case SpeedMode.Slow:
                return 0.5;
            case SpeedMode.RelativelySlow:
                return 0.75;
            case SpeedMode.Medium:
            default:
                return 1.0;
            case SpeedMode.RelativelyFast:
                return 1.5;
            case SpeedMode.Fast:
                return 2.0;
            case SpeedMode.VeryFast:
                return 4.0;
        }
    }

    // #endregion

    // #region - 商人操作

    /** 添加商人。
     * @deprecated 新版已使用商人管理器进行操作，该方法将会废弃。
     */
    addTrader(traderData: TraderData) {
        this.traders.push(traderData);
    }

    /** 添加交易中的商人。
     * @deprecated 新版已使用商人管理器进行操作，该方法将会废弃。
     */
    addTradingTrader(traderData: TraderData) {
        this.tradingTraders.push(traderData);
    }

    /** 从商人实体获取商人信息。
     * @deprecated 新版已使用商人管理器进行操作，该方法将会废弃。
     */
    getTrader(trader: minecraft.Entity): TraderData | undefined {
        return undefined;
    }

    /** 移除商人。
     * @deprecated 新版已使用商人管理器进行操作，该方法将会废弃。
     */
    removeTrader(removingTrader: minecraft.Entity) {}

    // #endregion

    // #region - 地图规则

    /** 分配玩家到队伍内。
     * @remarks 占位接口，待玩家分配逻辑迁移后实现。
     */
    assignTeam() {}

    /** 获取游戏开始介绍。 */
    getStartIntro() {
        return {
            title: { translate: `message.gameStartTitle.${this.game.mode}` } as minecraft.RawMessage,
            intro: { translate: `message.gameStartIntroduction.${this.game.mode}` } as minecraft.RawMessage,
        };
    }

    /** 播报床被破坏。 */
    informBedDestroyed(team: BedwarsTeam, breakerData: BedwarsPlayer) {}

    /** 当队伍的全部床被破坏后，播报床被破坏。 */
    informBedDestroyedCapture(team: BedwarsTeam) {}

    /** 获取夺点模式的优势方，以及返回劣势方要结束游戏的时间。 */
    getDominantTeam(): { id: TeamType | undefined; countdown: number } {
        return { id: undefined, countdown: 0 };
    }

    /** 获取特定队伍和其他队伍的床数。 */
    getBedCount(teamId: TeamType) {
        return {
            /** 本队的床数。 */
            this: this.validBeds.filter(validBed => validBed.team?.id === teamId).length,
            /** 别队的床数。 */
            other: this.validBeds.filter(validBed => validBed.team && validBed.team.id !== teamId).length,
        };
    }

    /** 弹射物是否越界，如果越界则移除之，返回该弹射物是否越界。
     * @param projectile 要移除的弹射物。
     * @param range 检测的范围。例：若填写为 -5，则检测到离边界 5 格以内则移除。
     * @param upFaceTest 是否测试顶面，如果为 false 则忽略顶面的测试。
     */
    projectileOutOfBorder(projectile: minecraft.Entity, range = 0, upFaceTest = true) {
        const { x, y, z } = projectile.location;
        if (
            Math.abs(x) > this.size.x + range || // 越过 X 界限
            Math.abs(z) > this.size.z + range || // 越过 Z 界限
            (upFaceTest && y > this.heightLimitMax + range) || // 在检查顶面的情况下，越过 Y 上限
            y < this.heightLimitMin + range // 越过 Y 下限
        ) {
            projectile.remove();
            return true;
        }
        return false;
    }

    /** 检查给定位置是否在安全区内。 */
    locationInSafeArea(location: minecraft.Vector3) {
        const safeArea = this.safeAreaLocation;
        return (
            safeArea.diamond.concat(safeArea.emerald).some(safeLocation => lib.Vector3Utils.distance(location, safeLocation) <= 2) ||
            safeArea.trader.some(safeLocation => lib.Vector3Utils.distance(location, safeLocation) <= 3) ||
            safeArea.spawnpoint
                .concat(safeArea.teamResource)
                .some(safeLocation => lib.Vector3Utils.distance(location, safeLocation) <= 5)
        );
    }

    /** 游戏结束函数。
     * @param winningTeam 代表一个获胜的队伍，亦可以不传入，代表各队伍打成了平手。
     * @remarks 占位接口，待游戏结束逻辑迁移后实现。
     */
    gameOver(winningTeam?: BedwarsTeam) {}

    // #endregion

    // #region - 游戏事件

    /** 更新下一个事件的信息。
     * @param id 下一个事件的 ID。
     * @param name 下一个事件的名称。
     * @param countdown 下一个事件的倒计时，单位：秒。
     */
    updateNextEvent(id: string, name: string, countdown = 360) {
        this.nextEvent.id = id;
        this.nextEvent.name = name;
        this.nextEvent.countdown = countdown;
    }

    /** 触发事件：钻石生成点 II 级。 */
    triggerDiamondTier2Event() {
        this.diamondSpawners.forEach(spawner => (spawner.tier = 2));
        minecraft.world.sendMessage({ translate: "message.diamondSpawnerUpgradedToTier2" });
    }

    /** 触发事件：钻石生成点 III 级。 */
    triggerDiamondTier3Event() {
        this.diamondSpawners.forEach(spawner => (spawner.tier = 3));
        minecraft.world.sendMessage({ translate: "message.diamondSpawnerUpgradedToTier3" });
    }

    /** 触发事件：绿宝石生成点 II 级。 */
    triggerEmeraldTier2Event() {
        this.emeraldSpawners.forEach(spawner => (spawner.tier = 2));
        minecraft.world.sendMessage({ translate: "message.emeraldSpawnerUpgradedToTier2" });
    }

    /** 触发事件：绿宝石生成点 III 级。 */
    triggerEmeraldTier3Event() {
        this.emeraldSpawners.forEach(spawner => (spawner.tier = 3));
        minecraft.world.sendMessage({ translate: "message.emeraldSpawnerUpgradedToTier3" });
    }

    /** 触发事件：床自毁。
     * @remarks 占位接口，待床破坏逻辑迁移后实现。
     */
    triggerBedDestructionEvent() {}

    /** 触发事件：绝杀模式。
     * @remarks 占位接口，待绝杀模式逻辑迁移后实现。
     */
    triggerDeathMatchEvent() {}

    // #endregion
}
