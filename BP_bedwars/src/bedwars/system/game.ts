// *-*-*-*-*-*-* 起床战争游戏 *-*-*-*-*-*-*
// 保存起床战争的游戏核心数据及相关方法。
// 在本核心中，所有代码都在世界加载完成后取用。

import * as minecraft from "@minecraft/server";
import * as lib from "../lib";
import { GameStage, ModeType, TeamType } from "./common";
import type { BedwarsMap, MapData } from "./map";
import { BedwarsPlayer } from "./player";
import { BedwarsSettings } from "./settings";
import { TeamSelectManager } from "./features/teamSelect";
import { KillStyleManager } from "./features/killStyle";
import { OptOutSpectateManager } from "./features/optOutSpectate";
import { BedwarsItemManager } from "./item";
import { itemDefinitions } from "../registry/item";
import { BedwarsTeam, type TeamData } from "./team";
import { GolemManager } from "./golem";
import { TraderManager } from "./shop";

// [TODO] 一个简单的介绍：我计划将原来的 BedwarsSystem 和 BedwarsMode 合并为一个 BedwarsGame，
//        并由这个 Game 充当总控台。
//        可以在这里获取 BedwarsTeam、BedwarsPlayer 等信息。
//        而原来的模式信息我暂时还没有想好，感觉可以通过组件调控，期待你给我不同的的解决方案。

/** 起床战争玩家过滤器。 */
export class BedwarsPlayerFilter {
    /** 获取的玩家信息应该处于何队伍中。
     * @remarks 若指定该参数，将无法获取旁观者玩家。
     */
    includeTeams?: TeamType[];

    /** 获取的玩家信息不应处于何队伍中。 */
    excludeTeams?: TeamType[];

    /** 获取的玩家信息是否包括旁观者。默认值为`false`。 */
    includeSpectator?: boolean;

    /** 获取的玩家信息是否包括已淘汰的玩家。默认值为`true`。
     * @remarks 若指定为`false`，也不会尝试获取旁观者玩家。
     */
    includeEliminated?: boolean;

    /** 获取的玩家信息是否包括已死亡的玩家。默认值为`true`。
     * @remarks 若指定为`false`，也不会尝试获取旁观者玩家和已被淘汰的玩家。
     */
    includeDeadPlayer?: boolean;
}

/** 代表一场起床战争游戏。一切和游戏相关的内容都可以在这里调用。 */
export class BedwarsGame {
    constructor(mapData?: MapData) {
        // ===== 初始化设置 =====
        this.settings = new BedwarsSettings();

        // ===== 初始化管理器 =====
        this.teamSelectManager = new TeamSelectManager(this);
        this.killStyleManager = new KillStyleManager(this);
        this.optOutSpectateManager = new OptOutSpectateManager(this);
        this.itemManager = new BedwarsItemManager(this, itemDefinitions);
        this.golemManager = new GolemManager(this);
        this.traderManager = new TraderManager(this);

        // ===== 初始化地图 =====
        // [TODO] 以前在 BedwarsSystem 中的 resetMap 的功能挪动到这里。
        //        即，一场起床战争游戏只能定义一张地图。
        //        如果没有传入 mapData，则代表在所有的可能中随机一张地图。
    }

    // #region - 游戏版本

    /** 系统版本。 */
    readonly version = "1.2 - Snapshot 1";

    /** 是否为稳定版本。该参数会影响部分设置的运行。 */
    readonly isReleaseVersion = false;

    // #endregion
    // #region - 游戏基本数据

    /** 游戏 ID。
     * - 这个值用于判断退出重进的玩家是否可以回到游戏，玩家的游戏 ID 只有和此值相同时才能进入游戏。
     */
    readonly gameId = lib.JSUtils.number.randomInt(10000, 99999);

    /** 游戏模式。 */
    readonly mode: ModeType = ModeType.Classic;

    /** 游戏设置。 */
    readonly settings: BedwarsSettings;

    // #region - 功能管理器

    /** 玩家自主选队管理器，用于管理游戏前选队的各项事宜。 */
    readonly teamSelectManager: TeamSelectManager;

    /** 玩家击杀样式管理器，用于管理特定玩家的击杀样式设置。 */
    readonly killStyleManager: KillStyleManager;

    /** 玩家主动旁观管理器，用于管理玩家主动旁观的设置。 */
    readonly optOutSpectateManager: OptOutSpectateManager;

    /** 物品管理器，用于管理本局使用的物品。 */
    readonly itemManager: BedwarsItemManager;

    /** 傀儡管理器，用于管理本局的所有傀儡。 */
    readonly golemManager: GolemManager;

    /** 商人管理器，用于管理本局的所有商人。 */
    readonly traderManager: TraderManager;

    // #endregion
    // #region - 游戏阶段控制

    /** 游戏阶段。 */
    gameStage: GameStage = GameStage.ClearStage;

    // --- 清除阶段 ---

    /** 当前正在清除的层数。
     * @remarks 只在清除阶段使用此变量。
     */
    private clearingLayer: number = 116;

    /** 令游戏进入清除阶段（第 1 阶段），清空原有的地图。 */
    enterClearStage() {}

    // --- 加载阶段 ---

    /** 当前结构加载的剩余倒计时，在进入加载阶段时统一计算一次。只影响在信息板的显示效果。单位：秒。
     * @remarks 只在加载阶段使用此变量。
     */
    private loadTimeCountdown: number = 0;

    /** 令游戏进入加载阶段（第 2 阶段），加载新的地图。 */
    enterLoadStage() {}

    // --- 等待阶段 ---

    /** 游戏开始倒计时。单位：秒。
     * @remarks 只在等待阶段使用此变量。
     */
    startCountdown: number = 21;

    /** 令游戏进入等待阶段（第 3 阶段），等待玩家加入进游戏，并在人数充足时开始倒计时启动游戏。 */
    enterWaitingStage() {}

    // --- 游戏阶段 ---

    /** 令游戏进入游戏阶段（第 4 阶段），开始并正式运行游戏。 */
    enterGamingStage() {}

    // --- 结束阶段 ---

    /** 令游戏进入结束阶段（第 5 阶段），准备结束运行游戏并创建一个新的游戏实例。 */
    enterGameOverStage() {}

    // #endregion
    // #region - 地图

    /** 游戏使用的地图。 */
    readonly map: BedwarsMap;

    // #endregion
    // #region - 玩家管理

    /** 游戏中的全部玩家，包括旁观者玩家。 */
    readonly players: BedwarsPlayer[] = [];

    /** 对玩家进行初始化。 */
    initPlayer() {}

    addSpectator(player: minecraft.Player): BedwarsPlayer {
        const playerData = new BedwarsPlayer(this, player);
        this.players.push(playerData);
        return playerData;
    }

    /** 从 Minecraft 的玩家信息获取起床战争的玩家信息。
     * @remarks 如果没有起床战争信息的，会自动创建旁观者信息。
     */
    getBedwarsPlayer(player: minecraft.Player): BedwarsPlayer {
        const playerData = this.players.find(playerData => playerData.player.id === player.id);
        if (playerData) return playerData;
        return this.addSpectator(player);
    }

    /** 获取全部的玩家信息。
     * @param options 过滤特定状态的玩家。如果不指定该参数，则会获取全部的玩家信息，包括已死亡的、已淘汰的玩家，但默认不会包含旁观者玩家。
     */
    getPlayers(options?: BedwarsPlayerFilter) {
        let players = [...this.players];

        // 如果不显式指定为包含旁观者玩家，则把旁观者去除掉
        if (options?.includeSpectator !== true) players = players.filter(playerData => playerData.team !== undefined);

        // 如果不包含已淘汰玩家，则把已淘汰的玩家去除掉
        if (options?.includeEliminated === false) players = players.filter(playerData => !playerData.isEliminated);

        // 如果不包含已死亡玩家，则把已死亡的玩家去除掉
        if (options?.includeDeadPlayer === false) players = players.filter(playerData => !playerData.isDead);

        // 如果需要包含特定队伍，则进行过滤
        if (options?.includeTeams)
            players = players.filter(playerData => {
                const team = playerData.team;
                if (!team) return false; // 旁观者不在任何队伍中，直接返回不符合
                return options.includeTeams!.includes(team.id);
            });

        if (options?.excludeTeams)
            players = players.filter(playerData => {
                const team = playerData.team;
                if (!team) return true; // 旁观者不排除出任何队伍，直接返回符合
                return !options.excludeTeams!.includes(team.id);
            });

        return players;
    }

    // #endregion
    // #region - 队伍管理

    readonly teams: BedwarsTeam[] = [];

    /** 添加一个队伍。
     * @param teamData 队伍的定义数据。
     * @returns 新创建的队伍。
     */
    addTeam(teamData: TeamData): BedwarsTeam {
        const team = new BedwarsTeam(this, teamData);
        this.teams.push(team);
        return team;
    }

    /** 移除一个队伍。 */
    removeTeam() {}

    /** 获取仍未被淘汰的队伍。 */
    getAliveTeams(): BedwarsTeam[] {
        return this.teams.filter(team => !team.isEliminated);
    }

    // #endregion
    // #region - 信息板

    /** 对所有玩家展示游戏中的信息板。 */
    showGamingInfoboard(playerData: BedwarsPlayer) {}

    /** 对所有玩家展示游戏前的信息板。 */
    showBeforeGamingInfoboard(playerData: BedwarsPlayer) {}

    // #endregion
}

/** 起床战争的游戏主程序。一切和游戏相关的内容都可以在这里调用。 */
export let bedwarsGame: BedwarsGame;
minecraft.world.afterEvents.worldLoad.subscribe(event => {
    bedwarsGame = new BedwarsGame();

    // [TODO] 重置地图的逻辑和之前有所变化，以前是一个系统不变，通过变动其中的 mode 完成重置
    //        现在我计划通过检查世界动态属性 bedwars:nextMap 来判断是否要重置整个游戏
    //        - 如果该值为 random，返回所有地图列表中的其中一个随机值，并使用该地图创建一个新的游戏替代 bedwarsGame；
    //        - 如果该值为一个其他的字符串，检查这张地图有没有有效的地图数据，如果没有则使用 random。
});

// 玩家使用设置时，显示设置
minecraft.world.afterEvents.itemUse.subscribe(event => {
    // if (event.itemStack.typeId === "bedwars:map_settings") bedwarsGame.settings.showSettings(event.source, bedwarsGame);
});
