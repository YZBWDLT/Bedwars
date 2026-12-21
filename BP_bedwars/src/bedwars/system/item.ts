// *-*-*-*-*-*-* 起床战争物品 *-*-*-*-*-*-*
// 保存起床战争的物品数据及相关方法。

import { Block, Direction, world, type RawMessage } from "@minecraft/server";
import { CountdownEndedReason, type ItemShopCategory, type ModeType, type ResourceType } from "./common";
import type { BedwarsPlayer } from "./player";
import type { BedwarsGame } from "./game";
import { gameSystem, type ItemOptions } from "../lib";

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

    /** 购买该物品后给予的物品 ID。若不指定则不给予任何物品。 */
    readonly resultId?: string | ((purchaser: BedwarsPlayer) => string);

    /** 给予的物品的额外附加选项。必须指定`resultId`。若不指定则按照默认方式给予物品。 */
    readonly resultItemOptions?: ItemOptions;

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

/** 由一个事件触发的物品组件。 */
export interface BedwarsItemEventComponent<TArgs extends unknown[] = []> {
    /** 能够触发该组件的物品 ID 列表。 */
    readonly itemIds: string[];

    /** 是否在物品购买之后才开始监听事件。默认值为`true`。若指定为`false`，则在游戏开始时就立刻监听。 */
    readonly listenOnPurchase?: boolean | ((game: BedwarsGame) => boolean);

    /** 触发事件时执行的函数。 */
    readonly run: (playerData: BedwarsPlayer, item: BedwarsItem, ...args: TArgs) => void;
}

/** 起床战争物品组件。 */
export interface BedwarsItemComponent {
    /** 游戏开始组件，当游戏开始后执行的函数。 */
    gameStarted?: (item: BedwarsItem) => void;

    /** 物品使用组件，当`itemIds`中的物品开始使用时执行。
     * @remarks 该组件仅在有玩家购买了该物品后开始运行。
     */
    itemUse?: BedwarsItemEventComponent;

    /** 物品使用完毕组件，当`itemIds`中的物品使用完成后执行。
     * @remarks 该组件仅在有玩家购买了该物品后开始运行。
     */
    itemCompleteUse?: BedwarsItemEventComponent;

    /** 放置方块组件，当玩家使用`itemIds`中的物品放置方块后执行。
     * @param block 被放置出来的方块。
     * @param blockFace 放置该方块时，放置于被放置方块的哪个面。
     * @remarks 该组件仅在有玩家购买了该物品后开始运行。
     */
    blockPlaced?: BedwarsItemEventComponent<[block: Block, blockFace: Direction]>;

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
            const item = new BedwarsItem(game, itemDef);
            this.items.set(itemDef.description.id, item);
            this.unpurchasedItems.set(itemDef.description.id, item);

            // 对无需购买即监听的组件，直接注册对应事件
            const { itemUse, itemCompleteUse, blockPlaced } = itemDef.components;
            if (itemUse && !this.isListenOnPurchase(itemUse)) this.subscribePlayerItemUseEvent(item, itemUse);
            if (itemCompleteUse && !this.isListenOnPurchase(itemCompleteUse))
                this.subscribePlayerItemCompleteUseEvent(item, itemCompleteUse);
            if (blockPlaced && !this.isListenOnPurchase(blockPlaced)) this.subscribePlayerPlaceBlockEvent(item, blockPlaced);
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

    // #region - 玩家购买物品

    /** 目前仍未购买过的物品列表。当玩家购买物品时，系统会尝试检查该物品是否仍未购买过，如果仍未购买则会尝试注册物品使用事件。 */
    private unpurchasedItems: Map<string, BedwarsItem> = new Map();

    /** 判断组件是否需要等到物品购买后才开始监听事件。 */
    private isListenOnPurchase<TArgs extends unknown[]>(component: BedwarsItemEventComponent<TArgs>): boolean {
        return typeof component.listenOnPurchase === "function"
            ? component.listenOnPurchase(this.game)
            : (component.listenOnPurchase ?? true);
    }

    /** 将物品标记为已购买过。 */
    markPurchased(itemId: string) {
        const item = this.unpurchasedItems.get(itemId);
        if (!item) return;

        const { itemUse, itemCompleteUse, blockPlaced } = item.itemDefinition.components;
        if (itemUse && this.isListenOnPurchase(itemUse)) this.subscribePlayerItemUseEvent(item, itemUse);
        if (itemCompleteUse && this.isListenOnPurchase(itemCompleteUse))
            this.subscribePlayerItemCompleteUseEvent(item, itemCompleteUse);
        if (blockPlaced && this.isListenOnPurchase(blockPlaced)) this.subscribePlayerPlaceBlockEvent(item, blockPlaced);

        this.unpurchasedItems.delete(itemId);
    }

    // #endregion
    // #region - 物品组件注册

    /** 注册玩家使用物品事件。 */
    private subscribePlayerItemUseEvent(item: BedwarsItem, event: BedwarsItemEventComponent) {
        gameSystem.subscribeEvent(`${item.id}ItemUse`, world.afterEvents.itemUse, eventData => {
            if (!event.itemIds.includes(eventData.itemStack.typeId)) return;
            const playerData = this.game.getBedwarsPlayer(eventData.source);
            event.run(playerData, item);
        });
    }

    /** 注册玩家使用完成物品事件。 */
    private subscribePlayerItemCompleteUseEvent(item: BedwarsItem, event: BedwarsItemEventComponent) {
        gameSystem.subscribeEvent(`${item.id}ItemCompleteUse`, world.afterEvents.itemCompleteUse, eventData => {
            if (!event.itemIds.includes(eventData.itemStack.typeId)) return;
            const playerData = this.game.getBedwarsPlayer(eventData.source);
            event.run(playerData, item);
        });
    }

    /** 注册玩家放置方块事件。 */
    private subscribePlayerPlaceBlockEvent(item: BedwarsItem, event: BedwarsItemEventComponent<[block: Block, blockFace: Direction]>) {
        gameSystem.subscribeEvent(`${item.id}BlockPlaced`, world.afterEvents.playerInteractWithBlock, eventData => {
            const itemStack = eventData.beforeItemStack;
            if (!eventData.isFirstEvent || !itemStack) return;
            if (!event.itemIds.includes(itemStack.typeId)) return;
            const playerData = this.game.getBedwarsPlayer(eventData.player);
            event.run(playerData, item, eventData.block, eventData.blockFace);
        });
    }

    // #endregion
}

// #endregion
