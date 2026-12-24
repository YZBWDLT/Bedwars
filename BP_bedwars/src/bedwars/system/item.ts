// *-*-*-*-*-*-* 起床战争物品 *-*-*-*-*-*-*
// 保存起床战争的物品数据及相关方法。

import * as minecraft from "@minecraft/server";
import * as common from "./common";
import type { BedwarsPlayer } from "./player";
import type { BedwarsGame } from "./game";
import { gameSystem, PlayerUtils, type ItemOptions } from "../lib";

// #region 物品定义格式

/** 起床战争物品定义格式。 */
export interface BedwarsItemDefinition {
    /** 物品描述。 */
    readonly description: BedwarsItemDescription;

    /** 物品商店信息。若物品不在商店中出售，则不指定。 */
    readonly shopData?: BedwarsItemShopData;

    /** 物品组件。 */
    readonly components: BedwarsItemComponent;
}

/** 起床战争物品描述。 */
export interface BedwarsItemDescription {
    /** 物品 ID。 */
    readonly id: string;

    /** 物品的初始等级。默认值为`0`。 */
    readonly initialTier?: number;

    /** 物品能够召唤出傀儡，定义所能召唤出的傀儡信息。如果不指定则不会召唤任何傀儡。 */
    readonly golemData?: BedwarsItemGolemDescription;

    /** 物品是否始终锁定在物品栏中，无法丢出。 */
    readonly alwaysLock?: boolean;
}

/** 起床战争物品的傀儡描述。 */
export interface BedwarsItemGolemDescription {
    /** 傀儡所对应的实体 ID。 */
    entityId: string;

    /** 傀儡的最长存活时间。单位：秒。 */
    maxLifeTime: number;

    /** 傀儡在生命时长名称中显示的总格数。 */
    barSegments: number;
}

/** 单等级物品在商店内的信息。 */
export interface BedwarsSingleItemShopData {
    /** 物品在商店中的分类。 */
    readonly category: common.ShopCategory;

    /** 物品所对应的商店物品 ID。 */
    readonly iconId: string;

    /** 物品在商店内的简介，通过 lore 显示到商店物品上。 */
    readonly description?: minecraft.RawMessage[];

    /** 物品的价格。 */
    readonly price: Price;

    /** 购买该物品后给予的物品 ID。若不指定则不给予任何物品。 */
    readonly resultId?: string | ((purchaser: BedwarsPlayer) => string);

    /** 给予的物品的额外附加选项。必须指定`resultId`。若不指定则按照默认方式给予物品。 */
    readonly resultItemOptions?: ItemOptions | ((purchaser: BedwarsPlayer) => ItemOptions);

    /** 物品在单挑模式的价格。默认值：`price`。 */
    readonly priceInSolo?: Price;

    /** 物品在经验模式中的价格。默认值：消耗经验，价格为`price.resource 的价值 × price.amount`。
     * @remarks 该配置可由设置自定义。
     */
    priceInExperienceMode?: Price;

    /** 一次可购买多少物品。默认值：`1`。
     * @remarks 该配置可由设置自定义。
     */
    amount?: number;

    /** 是否为快速购买物品。默认值：`false`。
     * @deprecated 在未来，该功能将下放给玩家自定义设置，而非在物品定义中设置。
     */
    readonly isQuickBuy?: boolean;

    /** 在何模式下禁用。 */
    disabledMode?: Partial<Record<common.ModeType, boolean>>;

    /** 当成功购买后执行的函数。 */
    readonly onPurchased?: (purchaser: BedwarsPlayer) => void;
}

/** 多等级物品单个等级的数据。 */
export interface BedwarsItemTierData {
    /** 物品在商店内的简介，通过 lore 显示到商店物品上。 */
    readonly description?: minecraft.RawMessage[];

    /** 该等级的价格。若不指定，则该等级无法从商店购买，仅可作为初始等级或中间等级使用。 */
    readonly price?: Price;

    /** 该等级在单挑模式的价格。默认值：`price`。 */
    readonly priceInSolo?: Price;

    /** 该等级在经验模式中的价格。默认值：消耗经验，价格为`price.resource 的价值 × price.amount`。
     * @remarks 该配置可由设置自定义。
     */
    priceInExperienceMode?: Price;

    /** 该等级给予的物品 ID。若不指定则不给予任何物品。 */
    readonly resultId?: string | ((purchaser: BedwarsPlayer) => string);

    /** 该等级给予物品的额外附加选项。必须指定`resultId`。 */
    readonly resultItemOptions?: ItemOptions | ((purchaser: BedwarsPlayer) => ItemOptions);

    /** 该等级一次给予的数量。默认值：`1`。 */
    readonly amount?: number;

    /** 该等级在商店中显示的物品 ID。默认值：`shopData.iconId`。 */
    readonly iconId?: string;

    /** 当成功购买后执行的函数。 */
    readonly onPurchased?: (purchaser: BedwarsPlayer) => void;
}

/** 多等级物品在商店内的信息。 */
export interface BedwarsTieredItemShopData {
    /** 物品在商店中的分类。 */
    readonly category: common.ShopCategory;

    /** 物品在商店中的默认物品 ID。 */
    readonly iconId: string;

    /** 各等级的数据。下标 + 1 对应物品等级。 */
    readonly tiers: BedwarsItemTierData[];

    /** 商店展示方式。
     * - `singleSlot`：所有等级共用一个商店槽位，只显示当前等级和下一等级（例如镐、斧）。
     * - `perTier`：每个可购买的等级单独占一个商店槽位（例如盔甲）。
     * 默认值：`singleSlot`。
     */
    readonly displayMode?: "singleSlot" | "perTier";

    /** 升级方式。
     * - `sequential`：只能逐级购买。
     * - `anyHigher`：可以直接购买任意更高等级。
     * - `any`：可以直接购买任意等级。
     * 默认值：`sequential`。
     */
    readonly upgradeMode?: "sequential" | "anyHigher" | "any";

    /** 是否为快速购买物品。默认值：`false`。
     * @deprecated 在未来，该功能将下放给玩家自定义设置，而非在物品定义中设置。
     */
    readonly isQuickBuy?: boolean;

    /** 在何模式下禁用。 */
    disabledMode?: Partial<Record<common.ModeType, boolean>>;
}

/** 起床战争物品在商店内的信息。 */
export type BedwarsItemShopData = BedwarsSingleItemShopData | BedwarsTieredItemShopData;

/** 物品的价格。 */
export interface Price {
    /** 资源类型。
     * @remarks 该配置可由设置自定义。
     */
    resource: common.ResourceType;

    /** 需要的资源数量。默认值：`1`。
     * @remarks 该配置可由设置自定义。
     */
    amount?: number;
}

/** 由一个事件触发的物品组件。 */
export interface BedwarsItemEventComponent<TArgs extends unknown[] = []> {
    /** 能够触发该组件的 ID 列表。具体对应物品 ID、方块 ID 或实体 ID，取决于所在组件。 */
    readonly triggerIds: string[];

    /** 是否在物品购买之后才开始监听事件。默认值为`true`。若指定为`false`，则在游戏开始时就立刻监听。 */
    readonly listenOnPurchase?: boolean | ((game: BedwarsGame) => boolean);

    /** 触发事件时执行的函数。 */
    readonly run: (playerData: BedwarsPlayer, item: BedwarsItem, ...args: TArgs) => void;
}

/** 弹射物命中信息。 */
export interface BedwarsProjectileHitInfo {
    /** 弹射物命中的位置。 */
    readonly location: minecraft.Vector3;

    /** 弹射物命中所在的维度。 */
    readonly dimension: minecraft.Dimension;

    /** 命中的实体。仅当弹射物击中实体时存在。 */
    readonly entity?: minecraft.Entity;

    /** 命中的方块。仅当弹射物击中方块时存在。 */
    readonly block?: minecraft.Block;

    /** 命中的方块面。仅当弹射物击中方块时存在。 */
    readonly blockFace?: minecraft.Direction;
}

/** 起床战争物品组件。 */
export interface BedwarsItemComponent {
    /** 游戏开始组件，当游戏开始后执行的函数。 */
    readonly gameStarted?: (item: BedwarsItem) => void;

    /** 物品使用组件，当`triggerIds`中的物品开始使用时执行。 */
    readonly itemUse?: BedwarsItemEventComponent;

    /** 物品使用完毕组件，当`triggerIds`中的物品使用完成后执行。 */
    readonly itemCompleteUse?: BedwarsItemEventComponent;

    /** 玩家和方块交互组件，当玩家使用`triggerIds`中的物品和方块交互后执行。
     * @param block 被交互的方块。
     * @param blockFace 与被交互的方块的哪个面交互。
     * @remarks `triggerIds`为交互时手持物品的 ID。
     */
    readonly interactWithBlock?: BedwarsItemEventComponent<[block: minecraft.Block, blockFace: minecraft.Direction]>;

    /** 放置方块组件，当玩家放置`triggerIds`中的方块后执行。
     * @param block 被放置出来的方块。
     */
    readonly blockPlaced?: BedwarsItemEventComponent<[block: minecraft.Block]>;

    /** 弹射物掷出组件。当有`triggerIds`的弹射物被掷出后执行的函数。
     * @param projectile 被掷出的弹射物实体。
     */
    readonly projectileThrown?: BedwarsItemEventComponent<[projectile: minecraft.Entity]>;

    /** 弹射物击中组件。当有`triggerIds`的弹射物击中方块或实体后执行的函数。
     * @param projectile 击中目标的弹射物实体。
     * @param hit 弹射物的命中信息。
     */
    readonly projectileHit?: BedwarsItemEventComponent<[projectile: minecraft.Entity, hit: BedwarsProjectileHitInfo]>;

    /** 玩家重生组件。当有玩家重生后执行的函数。 */
    readonly playerRespawned?: (playerData: BedwarsPlayer, item: BedwarsItem) => void;

    /** 玩家死亡组件。当有玩家死亡后执行的函数。 */
    readonly playerDied?: (playerData: BedwarsPlayer, item: BedwarsItem) => void;

    /** 物品倒计时结束组件。当物品倒计时结束后执行的函数。 */
    readonly countdownEnded?: (playerData: BedwarsPlayer, item: BedwarsItem, reason: common.CountdownEndedReason) => void;

    /** 等级更改组件。当该物品的等级更改后执行的函数。 */
    readonly tierChanged?: (playerData: BedwarsPlayer, item: BedwarsItem, reason: common.TierChangeReason) => void;
}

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

    // #region - 基础定义

    /** 该物品的定义。 */
    readonly itemDefinition: BedwarsItemDefinition;

    /** 该物品的 ID。 */
    readonly id: string;

    // #endregion
    // #region - 物品倒计时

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
                let reason: common.CountdownEndedReason | null = null;
                if (timeLeft <= 0) reason = common.CountdownEndedReason.TimeUp;
                else if (!playerData.player.isValid) reason = common.CountdownEndedReason.PlayerLeft;
                else if (playerData.isDead) reason = common.CountdownEndedReason.PlayerDied;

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

    // #endregion
    // #region - 物品等级

    /** 物品等级管理器。键为玩家 ID，值为玩家当前该物品的等级。 */
    private readonly tierManager: Map<string, number> = new Map();

    /** 设置玩家的物品等级。 */
    setTier(playerData: BedwarsPlayer, tier: number, reason: common.TierChangeReason) {
        this.tierManager.set(playerData.player.id, tier);
        this.itemDefinition.components.tierChanged?.(playerData, this, reason);
    }

    /** 获取当前玩家该物品的等级。 */
    getTier(playerData: BedwarsPlayer): number {
        return this.tierManager.get(playerData.player.id) ?? this.itemDefinition.description.initialTier ?? 0;
    }

    /** 获取该物品指定等级的数据。仅多等级物品有效。 */
    getTierData(tier: number): BedwarsItemTierData | undefined {
        /** 物品的商店信息。 */
        const shopData = this.itemDefinition.shopData;
        if (!shopData || !("tiers" in shopData)) return undefined;
        return shopData.tiers[tier - 1];
    }

    /** 获取该物品指定等级给予的物品 ID。 */
    getTierResultId(playerData: BedwarsPlayer, tier: number): string | undefined {
        const resultId = this.getTierData(tier)?.resultId;
        return typeof resultId === "function" ? resultId(playerData) : resultId;
    }

    /** 获取该物品指定等级给予物品的附加选项。 */
    getTierResultItemOptions(playerData: BedwarsPlayer, tier: number): ItemOptions | undefined {
        const resultItemOptions = this.getTierData(tier)?.resultItemOptions;
        return typeof resultItemOptions === "function" ? resultItemOptions(playerData) : resultItemOptions;
    }

    /** 获取该物品所有等级对应的给予物品 ID。 */
    getTierResultIds(playerData: BedwarsPlayer): string[] {
        const shopData = this.itemDefinition.shopData;
        if (!shopData || !("tiers" in shopData)) return [];
        return shopData.tiers
            .map((_tierData, index) => this.getTierResultId(playerData, index + 1))
            .filter((resultId): resultId is string => resultId !== undefined);
    }

    // #endregion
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
            const { itemUse, itemCompleteUse, interactWithBlock, blockPlaced, projectileThrown, projectileHit } = itemDef.components;
            if (itemUse && !this.isListenOnPurchase(itemUse)) this.subscribePlayerItemUseEvent(item, itemUse);
            if (itemCompleteUse && !this.isListenOnPurchase(itemCompleteUse))
                this.subscribePlayerItemCompleteUseEvent(item, itemCompleteUse);
            if (interactWithBlock && !this.isListenOnPurchase(interactWithBlock))
                this.subscribePlayerInteractWithBlockEvent(item, interactWithBlock);
            if (blockPlaced && !this.isListenOnPurchase(blockPlaced)) this.subscribePlayerPlaceBlockEvent(item, blockPlaced);
            if (projectileThrown && !this.isListenOnPurchase(projectileThrown))
                this.subscribeProjectileThrownEvent(item, projectileThrown);
            if (projectileHit && !this.isListenOnPurchase(projectileHit)) this.subscribeProjectileHitEvent(item, projectileHit);
        });

        this.collectAlwaysLockItemIds(itemDefinitions);
    }

    /** 本局起床战争游戏。 */
    readonly game: BedwarsGame;

    /** 所有可用物品。键名为物品 ID。 */
    private readonly items: Map<string, BedwarsItem> = new Map();

    /** 始终锁定的物品 ID 集合。解锁物品栏时，这些物品不会解除锁定。 */
    private readonly alwaysLockItemIds: Set<string> = new Set();

    /** 收集所有始终锁定的物品 ID。 */
    private collectAlwaysLockItemIds(itemDefinitions: BedwarsItemDefinition[]) {
        itemDefinitions
            .filter(itemDefinition => itemDefinition.description.alwaysLock)
            .forEach(itemDefinition => {
                const shopData = itemDefinition.shopData;
                if (!shopData) return;

                // 函数型 resultId 无法静态推导，只收集固定的物品 ID
                const resultIds = "tiers" in shopData ? shopData.tiers.map(tierData => tierData.resultId) : [shopData.resultId];
                resultIds.forEach(resultId => {
                    if (typeof resultId === "string") this.alwaysLockItemIds.add(resultId);
                });
            });

        // 设置物品始终锁定在物品栏中
        this.alwaysLockItemIds.add(common.settingsItemId);
    }

    /** 判断物品是否为始终锁定的物品。 */
    isAlwaysLockedItem(itemId: string): boolean {
        return this.alwaysLockItemIds.has(itemId);
    }

    /** 获取特定物品的信息。若物品 ID 不正确会返回`undefined`。 */
    getItem(itemId: string): BedwarsItem | undefined {
        return this.items.get(itemId);
    }

    /** 获取所有物品的信息。 */
    getItems(): BedwarsItem[] {
        return [...this.items].map(([id, item]) => item);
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

        const { itemUse, itemCompleteUse, interactWithBlock, blockPlaced, projectileThrown, projectileHit } =
            item.itemDefinition.components;
        if (itemUse && this.isListenOnPurchase(itemUse)) this.subscribePlayerItemUseEvent(item, itemUse);
        if (itemCompleteUse && this.isListenOnPurchase(itemCompleteUse))
            this.subscribePlayerItemCompleteUseEvent(item, itemCompleteUse);
        if (interactWithBlock && this.isListenOnPurchase(interactWithBlock))
            this.subscribePlayerInteractWithBlockEvent(item, interactWithBlock);
        if (blockPlaced && this.isListenOnPurchase(blockPlaced)) this.subscribePlayerPlaceBlockEvent(item, blockPlaced);
        if (projectileThrown && this.isListenOnPurchase(projectileThrown)) this.subscribeProjectileThrownEvent(item, projectileThrown);
        if (projectileHit && this.isListenOnPurchase(projectileHit)) this.subscribeProjectileHitEvent(item, projectileHit);

        this.unpurchasedItems.delete(itemId);
    }

    // #endregion
    // #region - 物品组件注册

    /** 注册玩家使用物品事件。 */
    private subscribePlayerItemUseEvent(item: BedwarsItem, event: BedwarsItemEventComponent) {
        gameSystem.subscribeEvent(`${item.id}ItemUse`, minecraft.world.afterEvents.itemUse, eventData => {
            if (!event.triggerIds.includes(eventData.itemStack.typeId)) return;
            const playerData = this.game.getBedwarsPlayer(eventData.source);
            event.run(playerData, item);
        });
    }

    /** 注册玩家使用完成物品事件。 */
    private subscribePlayerItemCompleteUseEvent(item: BedwarsItem, event: BedwarsItemEventComponent) {
        gameSystem.subscribeEvent(`${item.id}ItemCompleteUse`, minecraft.world.afterEvents.itemCompleteUse, eventData => {
            if (!event.triggerIds.includes(eventData.itemStack.typeId)) return;
            const playerData = this.game.getBedwarsPlayer(eventData.source);
            event.run(playerData, item);
        });
    }

    /** 注册玩家与方块交互事件。 */
    private subscribePlayerInteractWithBlockEvent(
        item: BedwarsItem,
        event: BedwarsItemEventComponent<[block: minecraft.Block, blockFace: minecraft.Direction]>,
    ) {
        gameSystem.subscribeEvent(`${item.id}InteractWithBlock`, minecraft.world.afterEvents.playerInteractWithBlock, eventData => {
            const itemStack = eventData.beforeItemStack;
            if (!eventData.isFirstEvent || !itemStack) return;
            if (!event.triggerIds.includes(itemStack.typeId)) return;
            const playerData = this.game.getBedwarsPlayer(eventData.player);
            event.run(playerData, item, eventData.block, eventData.blockFace);
        });
    }

    /** 注册玩家放置方块事件。 */
    private subscribePlayerPlaceBlockEvent(item: BedwarsItem, event: BedwarsItemEventComponent<[block: minecraft.Block]>) {
        gameSystem.subscribeEvent(`${item.id}PlayerPlaceBlock`, minecraft.world.afterEvents.playerPlaceBlock, eventData => {
            if (!event.triggerIds.includes(eventData.block.typeId)) return;
            const playerData = this.game.getBedwarsPlayer(eventData.player);
            event.run(playerData, item, eventData.block);
        });
    }

    /** 注册弹射物掷出事件。 */
    private subscribeProjectileThrownEvent(item: BedwarsItem, event: BedwarsItemEventComponent<[projectile: minecraft.Entity]>) {
        gameSystem.subscribeEvent(`${item.id}ProjectileThrown`, minecraft.world.afterEvents.entitySpawn, eventData => {
            // 获取当前生成的实体是否为计划的实体
            const projectile = eventData.entity;
            if (!event.triggerIds.includes(projectile.typeId)) return;

            // 检查实体是否为弹射物，以及该弹射物是否有玩家主人
            const owner = projectile.getComponent("minecraft:projectile")?.owner;
            if (!owner) return;
            if (!PlayerUtils.isPlayer(owner)) return;

            // 运行事件
            const playerData = this.game.getBedwarsPlayer(owner);
            event.run(playerData, item, projectile);
        });
    }

    /** 注册弹射物击中事件。 */
    private subscribeProjectileHitEvent(
        item: BedwarsItem,
        event: BedwarsItemEventComponent<[projectile: minecraft.Entity, hit: BedwarsProjectileHitInfo]>,
    ) {
        /** 处理弹射物命中事件。 */
        const handleProjectileHit = (
            projectile: minecraft.Entity,
            source: minecraft.Entity | undefined,
            hit: BedwarsProjectileHitInfo,
        ) => {
            // 如果弹射物不是待监听的弹射物，终止运行
            if (!event.triggerIds.includes(projectile.typeId)) return;

            // 检查该弹射物是否有玩家主人
            const thrower = source ?? projectile.getComponent("minecraft:projectile")?.owner;
            if (!thrower) return;
            if (!PlayerUtils.isPlayer(thrower)) return;

            // 运行事件
            const playerData = this.game.getBedwarsPlayer(thrower);
            event.run(playerData, item, projectile, hit);
        };

        gameSystem.subscribeEvent(`${item.id}ProjectileHitBlock`, minecraft.world.afterEvents.projectileHitBlock, eventData => {
            const blockHit = eventData.getBlockHit();
            handleProjectileHit(eventData.projectile, eventData.source, {
                location: eventData.location,
                dimension: eventData.dimension,
                block: blockHit.block,
                blockFace: blockHit.face,
            });
        });

        gameSystem.subscribeEvent(`${item.id}ProjectileHitEntity`, minecraft.world.afterEvents.projectileHitEntity, eventData => {
            const target = eventData.getEntityHit().entity;
            if (!target) return;

            handleProjectileHit(eventData.projectile, eventData.source, {
                location: eventData.location,
                dimension: eventData.dimension,
                entity: target,
            });
        });
    }

    // #endregion
}

// #endregion
