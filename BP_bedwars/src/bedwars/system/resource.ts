// *-*-*-*-*-*-* 起床战争资源点 *-*-*-*-*-*-*
// 控制起床战争中各种资源点的运行方式。

import * as minecraft from "@minecraft/server";
import { ResourceType } from "./common";
import type { BedwarsGame } from "./game";
import type { BedwarsTeam } from "./team";

// #region 资源生成点

/** 定义资源生成点时的额外选项。 */
export interface ResourceSpawnerOptions {
    /** 生成点所归属的队伍。 */
    team?: BedwarsTeam;

    /** 初始状态下，多久之后生成一次资源。默认值：`5`。 */
    initialSpawnCountdown?: number;

    /** 是否启用生成点。可以在资源点初始化之后重新启用。 */
    enabled?: boolean;
}

/** 代表一个起床战争资源生成点。 */
export class ResourceSpawner {
    constructor(game: BedwarsGame, type: ResourceType, location: minecraft.Vector3, options?: ResourceSpawnerOptions) {
        this.game = game;
        this.type = type;
        this.location = location;
        if (options?.team) this.team = options?.team;
    }

    /** 本局起床战争游戏。 */
    readonly game: BedwarsGame;

    /** 生成资源的类型。 */
    readonly type: ResourceType;

    /** 生成点所归属的队伍。 */
    readonly team?: BedwarsTeam;

    /** 生成点的位置（对应的下方资源块的位置）。 */
    readonly location: minecraft.Vector3;

    /** 展示的文本。不指定时则不展示文本。 */
    texts?: minecraft.RawMessage[] = [];

    /** 展示的动画实体，不指定时则不展示动画。 */
    animEntity?: minecraft.Entity;

    /** 资源生成点当前的等级。 */
    tier: number = 1;

    /** 生成资源时是否分散，如果是则在每次生成时 3*3 地分散式生成资源。 */
    distributeResource: boolean = false;

    /** 生成资源时是否清除向量，否则资源将会在生成时溅开。 */
    clearVelocity: boolean = true;

    // #region - 资源生成

    /** 资源生成点是否已启用。 */
    enabled: boolean = true;

    /** 下一次生成资源的倒计时。 */
    spawnCountdown: number = 5;

    /** 每次生成时产出的资源数量。
     * @remarks
     * 单次生成会产出这些数量的资源，并视为生成了这些次。例如，当指定为`5`时，一次生成产出 5 个资源，`spawnedTimes`增加 5。
     */
    spawnAmount: number = 1;

    /** 目前已生成过多少次资源。在生成次数达到上限后将不再能生成资源。当有玩家靠近该资源点时，会将此值清零。 */
    spawnedTimes: number = 0;

    /** 相对于基准速率的生成速度倍率。例如，若设定为`1.5`，则资源将按照正常速度的 1.5 倍生成。 */
    spawnSpeedMultiplier: number = 1;

    /** 在资源点生成资源。 */
    spawn() {}

    // #endregion
}

// #endregion
// #region 资源生成点管理器

/** 代表一个起床战争资源生成点的管理器，可调控资源生成点的设置。 */
export class ResourceSpawnerManager {
    constructor() {}

    // #region - 设置

    /** 资源生成的基准间隔。在不考虑任何升级的情况下，资源每隔多久生成一次。 */
    spawnInterval: Record<ResourceType, number> = {
        [ResourceType.Iron]: 6,
        [ResourceType.Gold]: 75,
        [ResourceType.Diamond]: 600,
        [ResourceType.Emerald]: 1300,
    };

    /** 资源生成的上限。在不考虑任何升级的情况下，资源生成点最多能生成多少次。 */
    spawnLimit: Record<ResourceType, number> = {
        [ResourceType.Iron]: 72,
        [ResourceType.Gold]: 7,
        [ResourceType.Diamond]: 8,
        [ResourceType.Emerald]: 4,
    };

    /** 单挑模式下，金锭和铁锭生成的速度。 */
    soloSpawnSpeed: number = 0.6;

    /** 疾速模式下，金锭和铁锭生成的速度。 */
    rushSpawnSpeed: number = 0.5;

    /** 保存设置。 */
    save() {}

    /** 加载设置。 */
    load() {}

    /** 向管理员展示设置页面。 */
    show() {}

    // #endregion

    // #region - 公共资源生成点
    // #endregion
}
// #endregion
