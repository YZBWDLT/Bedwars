// *-*-*-*-*-*-* 起床战争物品 *-*-*-*-*-*-*
// 保存起床战争的物品数据及相关方法。

import { Block, Direction, world, type RawMessage } from "@minecraft/server";
import { CountdownEndedReason, type ItemShopCategory, type ModeType, type ResourceType } from "./common";
import type { BedwarsPlayer } from "./player";
import type { BedwarsGame } from "./game";
import { gameSystem } from "../lib";

// #region 物品定义格式

/** 起床战争物品定义格式。 */
export interface BedwarsItemDefinition {
    /** 物品描述。 */
    readonly description: BedwarsItemDescription;

    /** 物品商店信息，从商店里在什么位置可以购买到此物品。 */
    readonly shopData: BedwarsItemShopData;

    /** 物品组件。 */
    readonly components: BedwarsItemComponent;
}

/** 起床战争物品描述。 */
export interface BedwarsItemDescription {
    /** 起床战争物品 ID。 */
    readonly id: string;

    /** 当玩家使用哪些物品时，会触发物品使用的相关组件。 */
    readonly listenItemUseId?: string[];
}

/** 起床战争物品在商店内的信息。 */
export interface BedwarsItemShopData {
    /** 物品在商店中的分类。 */
    readonly category: ItemShopCategory;

    /** 物品所对应的商店物品 ID。 */
    readonly iconId: string;

    /** 物品在商店内的简介，通过 lore 显示到商店物品上。 */
    readonly description: RawMessage[];

    /** 物品的价格。 */
    readonly price: Price;

    /** 购买该物品后给予的物品 ID。 */
    readonly resultId?: string | ((purchaser: BedwarsPlayer) => string);

    /** 物品在单挑模式的价格。默认值：`price`。 */
    readonly priceInSolo?: Price;

    /** 物品在经验模式中的价格。默认值：`price.resource 的价值 × price.amount`。
     * @remarks 该配置可由设置自定义。
     */
    priceInExperienceMode?: number;

    /** 一次可购买多少物品。默认值：`1`。
     * @remarks 该配置可由设置自定义。
     */
    amount?: number;

    /** 是否为快速购买物品。默认值：`false`。
     * @deprecated 在未来，该功能将下放给玩家自定义设置，而非在物品定义中设置。
     */
    readonly isQuickBuy?: boolean;

    /** 在何模式下禁用。 */
    disabledMode?: Partial<Record<ModeType, boolean>>;

    /** 当成功购买后执行的函数。 */
    readonly onPurchased?: (purchaser: BedwarsPlayer) => void;
}

/** 物品的价格。 */
export interface Price {
    /** 资源类型。
     * @remarks 该配置可由设置自定义。
     */
    resource: ResourceType;

    /** 需要的资源数量。默认值：`1`。
     * @remarks 该配置可由设置自定义。
     */
    amount?: number;
}

/** 起床战争物品组件。 */
export interface BedwarsItemComponent {
    /** 游戏开始组件，当游戏开始后执行的函数。 */
    gameStarted?: (item: BedwarsItem) => void;

    /** 物品使用组件，当`description.listenItemUseId`的物品使用后执行的函数。
     * @remarks 必须在描述中指定`listenItemUseId`。
     * @remarks 该组件仅在有玩家购买了该物品后开始运行。
     */
    itemUse?: (playerData: BedwarsPlayer, item: BedwarsItem) => void;

    /** 物品使用完毕组件，当`description.listenItemUseId`的物品使用完成后执行的函数。
     * @remarks 必须在描述中指定`listenItemUseId`。
     * @remarks 该组件仅在有玩家购买了该物品后开始运行。
     */
    itemCompleteUse?: (playerData: BedwarsPlayer, item: BedwarsItem) => void;

    /** 放置方块组件，当`description.listenItemUseId`的方块放置后执行的函数。
     * @param block 被放置出来的方块。
     * @param blockFace 放置该方块时，放置于被放置方块的哪个面。
     * @remarks 必须在描述中指定`listenItemUseId`，并且其中至少有一项是方块的 ID。
     * @remarks 该组件仅在有玩家购买了该物品后开始运行。
     */
    blockPlaced?: (playerData: BedwarsPlayer, item: BedwarsItem, block: Block, blockFace: Direction) => void;

    /** 物品倒计时结束组件，当物品倒计时结束后执行的函数。 */
    countdownEnded?: (playerData: BedwarsPlayer, item: BedwarsItem, reason: CountdownEndedReason) => void;
}

// --- 物品定义的倒计时操作 ---

// #endregion

// #region 起床战争物品

/** 代表一个起床战争物品。 */
export class BedwarsItem {
    constructor(game: BedwarsGame, itemDefinition: BedwarsItemDefinition) {
        this.game = game;

        this.itemDefinition = itemDefinition;
        this.id = itemDefinition.description.id;
    }

    /** 本局起床战争游戏。 */
    readonly game: BedwarsGame;

    // ===== 基础定义 =====

    /** 该物品的定义。 */
    readonly itemDefinition: BedwarsItemDefinition;

    /** 该物品的 ID。 */
    readonly id: string;

    // ===== 物品购买 =====

    // ===== 物品使用监听 =====

    /** 监听玩家使用物品。 */
    private listenPlayerUseItem() {
        gameSystem.subscribeEvent(`${this.id}CompletedUse`, world.afterEvents.itemCompleteUse, event => {
            const { itemStack: item, source: player } = event;
            const playerData = this.game.getBedwarsPlayer(player);
            const validItemIds = this.itemDefinition.description.listenItemUseId ?? [];
            if (!validItemIds.includes(item.typeId)) return;
            this.itemDefinition.components.itemCompleteUse?.(playerData, this);
        });
    }

    // ===== 物品倒计时 =====

    /** 物品倒计时管理器。键为玩家 ID，值为剩余的倒计时，单位：秒。 */
    private readonly countdownManager: Map<string, number> = new Map();

    /** 设置玩家当前剩余的倒计时。 */
    setCountdown(playerData: BedwarsPlayer, countdown: number) {
        const playerId = playerData.player.id;
        this.countdownManager.set(playerId, countdown);
        this.runCountdown(playerData);
    }

    /** 获取玩家当前剩余的倒计时。 */
    getCountdown(playerData: BedwarsPlayer): number {
        const playerId = playerData.player.id;
        const time = this.countdownManager.get(playerId);
        return time ?? 0;
    }

    /** 运行倒计时。 */
    private runCountdown(playerData: BedwarsPlayer) {
        const playerId = playerData.player.id;
        gameSystem.subscribeTimeline(
            `${playerId}${this.id}Countdown`,
            () => {
                const timeLeft = this.getCountdown(playerData);

                // 如果符合以下条件之一，则则在倒计时管理器中删除玩家，并触发 countdownEnded 事件，终止运行时间线：
                // 1. 倒计时结束；
                // 2. 该玩家不再有效（例如玩家退出了游戏）
                // 3. 该玩家已死亡
                let reason: CountdownEndedReason | null = null;
                if (timeLeft <= 0) reason = CountdownEndedReason.TimeUp;
                else if (!playerData.player.isValid) reason = CountdownEndedReason.PlayerLeft;
                else if (playerData.isDead) reason = CountdownEndedReason.PlayerDied;

                if (reason) {
                    this.countdownManager.delete(playerId);
                    this.itemDefinition.components.countdownEnded?.(playerData, this, reason);
                    return false;
                }

                // 否则，将倒计时 -1 秒
                this.countdownManager.set(playerId, timeLeft - 1);
            },
            20,
        );
    }
}

// #endregion
// #region 起床战争物品管理器

/** 代表一个起床战争物品管理器，可在物品管理器中获取所有本局需要的物品。 */
export class BedwarsItemManager {
    constructor(game: BedwarsGame, itemDefinitions: BedwarsItemDefinition[]) {
        this.game = game;
        // [TODO Later] 目前是注册所有的物品，未来会加入一些其他的限制
        itemDefinitions.forEach(itemDef => {
            this.items.set(itemDef.description.id, new BedwarsItem(game, itemDef));
        });
    }

    /** 本局起床战争游戏。 */
    readonly game: BedwarsGame;

    /** 所有可用物品。键名为物品 ID。 */
    private readonly items: Map<string, BedwarsItem> = new Map();

    /** 获取特定物品的信息。若物品 ID 不正确会返回`undefined`。 */
    getItem(itemId: string): BedwarsItem | undefined {
        return this.items.get(itemId);
    }
}

// #endregion
