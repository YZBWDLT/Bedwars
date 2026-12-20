// *-*-*-*-*-*-* 自定义事件 *-*-*-*-*-*-*
// 调用自定义事件
//
// 自定义事件的格式与 Minecraft 的原生事件基本一致，因此可以直接交给 gameSystem 订阅
// 容器槽位变化通过原生的 entityContainerOpened / entityContainerClosed 事件记录被打开的容器
// 再用 system.runInterval 定时对比这些容器的槽位快照来检测
// 为降低性能开销，槽位对比仅检查物品 ID 与数量

// #region 模块导入

import * as minecraft from "@minecraft/server";
import { PlayerUtils } from "./entity";

// #endregion

// #region 常量

/** 检测容器变化的时间间隔，单位：游戏刻。 */
const containerCheckInterval = 1;

/** 玩家物品栏或光标物品变化与容器变化之间允许的最大时间差，单位：游戏刻。 */
const playerItemChangeWindowTicks = 2;

// #endregion

// #region 类型定义

/** 一个槽位在两次检测之间的变化。 */
interface ContainerSlotDiff {
    /** 发生变化的槽位索引。 */
    slot: number;

    /** 该槽位中变化前的物品。 */
    beforeItemStack?: minecraft.ItemStack;

    /** 该槽位中变化后的物品。 */
    itemStack?: minecraft.ItemStack;
}

/** 被玩家打开的实体容器的检测记录。 */
interface OpenedContainer {
    /** 容器所归属的实体。 */
    readonly owner: minecraft.Entity;

    /** 当前打开该容器的玩家 ID，按打开顺序排列，末尾为最近打开者。 */
    readonly openerIds: string[];

    /** 上一次检测时各槽位的物品，下标即槽位索引。 */
    slots: (minecraft.ItemStack | undefined)[];
}

// #endregion

// #region 工具函数

/** 判断两个物品是否相同，仅比较物品 ID 与数量。 */
function isSameItemStack(beforeItemStack: minecraft.ItemStack | undefined, itemStack: minecraft.ItemStack | undefined) {
    if (!beforeItemStack || !itemStack) return beforeItemStack === itemStack;
    return beforeItemStack.typeId === itemStack.typeId && beforeItemStack.amount === itemStack.amount;
}

/** 读取容器当前全部槽位的物品。 */
function getContainerSlots(container: minecraft.Container): (minecraft.ItemStack | undefined)[] {
    return Array.from({ length: container.size }, (unusedElement, slot) => container.getItem(slot));
}

/** 获取玩家光标物品栏中的物品。 */
function getCursorItem(player: minecraft.Player): minecraft.ItemStack | undefined {
    try {
        return player.getComponent("minecraft:cursor_inventory")?.item;
    } catch {
        return undefined;
    }
}

// #endregion

// #region 事件类

/** 玩家通过更改容器槽位后的事件信息。 */
export class EntityContainerItemChangeEvent {
    /** 被更改的容器。 */
    container: minecraft.Container;

    /** 容器所归属的实体。 */
    readonly owner: minecraft.Entity;

    /** 更改前该槽位中的物品。 */
    readonly beforeItemStack?: minecraft.ItemStack;

    /** 更改后该槽位中的物品。 */
    readonly itemStack?: minecraft.ItemStack;

    /** 进行该更改的玩家。
     * @remarks 若遇到无法判断的情况时，例如玩家丢出物品，则为 `undefined`。
     */
    readonly player?: minecraft.Player;

    /** 发生更改的槽位。 */
    readonly slot: number;

    constructor(
        container: minecraft.Container,
        owner: minecraft.Entity,
        beforeItemStack: minecraft.ItemStack | undefined,
        itemStack: minecraft.ItemStack | undefined,
        player: minecraft.Player | undefined,
        slot: number,
    ) {
        this.container = container;
        this.owner = owner;
        this.beforeItemStack = beforeItemStack;
        this.itemStack = itemStack;
        this.player = player;
        this.slot = slot;
    }
}

/** 玩家光标物品变化后的事件信息。 */
export class PlayerCursorChangeEvent {
    /** 进行该更改的玩家。 */
    readonly player: minecraft.Player;

    /** 更改前光标中的物品。 */
    readonly beforeItemStack?: minecraft.ItemStack;

    /** 更改后光标中的物品。 */
    readonly itemStack?: minecraft.ItemStack;

    constructor(
        player: minecraft.Player,
        beforeItemStack: minecraft.ItemStack | undefined,
        itemStack: minecraft.ItemStack | undefined,
    ) {
        this.player = player;
        this.beforeItemStack = beforeItemStack;
        this.itemStack = itemStack;
    }
}

// #endregion

// #region 事件信号类

/** 玩家通过更改容器槽位后的事件信号信息。 */
export class EntityContainerItemChangeEventSignal {
    /** 当前订阅了该事件的全部回调函数。 */
    private readonly subscribers = new Set<(arg0: EntityContainerItemChangeEvent) => void>();

    /** 检测容器变化的时间线数字 ID。 */
    private intervalId?: number;

    /** 原生容器打开事件的回调函数，用于在停止检测时取消订阅。 */
    private openedEventCallback?: (event: minecraft.EntityContainerOpenedAfterEvent) => void;

    /** 原生容器关闭事件的回调函数，用于在停止检测时取消订阅。 */
    private closedEventCallback?: (event: minecraft.EntityContainerClosedAfterEvent) => void;

    /** 原生玩家物品栏变化事件的回调函数，用于在停止检测时取消订阅。 */
    private inventoryEventCallback?: (event: minecraft.PlayerInventoryItemChangeAfterEvent) => void;

    /** 玩家光标变化事件的回调函数，用于在停止检测时取消订阅。 */
    private cursorEventCallback?: (event: PlayerCursorChangeEvent) => void;

    /** 当前被玩家打开的实体容器，键为容器所属实体的 ID。 */
    private readonly openedContainers = new Map<string, OpenedContainer>();

    /** 各玩家最近一次物品栏或光标物品发生变化的游戏刻，键为玩家 ID。 */
    private readonly playerItemChangeTicks = new Map<string, number>();

    // #region - 订阅管理

    /** 订阅容器槽位变化事件。
     * @param callback 容器槽位发生变化时执行的回调函数。
     * @returns 传入的回调函数本身，可用于取消订阅。
     */
    subscribe(callback: (arg0: EntityContainerItemChangeEvent) => void): (arg0: EntityContainerItemChangeEvent) => void {
        // 已经订阅过的回调函数不重复添加
        if (this.subscribers.has(callback)) return callback;
        this.subscribers.add(callback);
        // 首个订阅者加入时开始检测
        if (this.subscribers.size === 1) this.start();
        return callback;
    }

    /** 取消订阅容器槽位变化事件。
     * @param callback 要取消订阅的回调函数。
     */
    unsubscribe(callback: (arg0: EntityContainerItemChangeEvent) => void): void {
        if (!this.subscribers.delete(callback)) return;
        // 没有订阅者时停止检测并释放全部状态
        if (this.subscribers.size === 0) this.stop();
    }

    // #endregion

    // #region - 检测管理

    /** 开始检测容器变化。 */
    private start() {
        // 监听原生容器打开、关闭事件，用于记录被打开的容器及其打开者
        this.openedEventCallback = minecraft.world.afterEvents.entityContainerOpened.subscribe(event =>
            this.handleContainerOpened(event),
        );
        this.closedEventCallback = minecraft.world.afterEvents.entityContainerClosed.subscribe(event =>
            this.handleContainerClosed(event),
        );
        this.intervalId = minecraft.system.runInterval(() => this.checkContainers(), containerCheckInterval);
    }

    /** 停止检测容器变化。 */
    private stop() {
        // 直接使用 system.clearRun 取消检测，避免 gameSystem 取消订阅时误伤本事件
        if (this.intervalId !== undefined) {
            minecraft.system.clearRun(this.intervalId);
            this.intervalId = undefined;
        }
        if (this.openedEventCallback) {
            minecraft.world.afterEvents.entityContainerOpened.unsubscribe(this.openedEventCallback);
            this.openedEventCallback = undefined;
        }
        if (this.closedEventCallback) {
            minecraft.world.afterEvents.entityContainerClosed.unsubscribe(this.closedEventCallback);
            this.closedEventCallback = undefined;
        }
        this.openedContainers.clear();
        this.unsubscribePlayerItemChanges();
    }

    /** 开始监听玩家物品栏与光标物品变化，仅在存在打开的容器时调用。 */
    private subscribePlayerItemChanges() {
        // 监听原生玩家物品栏变化事件，用于区分同时打开同一容器的玩家
        if (!this.inventoryEventCallback) {
            this.inventoryEventCallback = minecraft.world.afterEvents.playerInventoryItemChange.subscribe(event =>
                this.handlePlayerInventoryItemChange(event),
            );
        }
        // 订阅玩家光标变化事件，补全原生物品栏变化事件无法覆盖的光标抓取
        if (!this.cursorEventCallback) {
            this.cursorEventCallback = customEvents.playerCursorChangeEvent.subscribe(event => this.handlePlayerCursorChange(event));
        }
    }

    /** 停止监听玩家物品栏与光标物品变化，并清空玩家物品变化记录。 */
    private unsubscribePlayerItemChanges() {
        if (this.inventoryEventCallback) {
            minecraft.world.afterEvents.playerInventoryItemChange.unsubscribe(this.inventoryEventCallback);
            this.inventoryEventCallback = undefined;
        }
        if (this.cursorEventCallback) {
            customEvents.playerCursorChangeEvent.unsubscribe(this.cursorEventCallback);
            this.cursorEventCallback = undefined;
        }
        this.playerItemChangeTicks.clear();
    }

    /** 处理实体容器被打开的事件。 */
    private handleContainerOpened(event: minecraft.EntityContainerOpenedAfterEvent) {
        const player = event.openSource.entity;
        if (!player || !PlayerUtils.isPlayer(player)) return;
        const record = this.openedContainers.get(event.entity.id);
        if (record) {
            // 容器已被其他玩家打开时，只需更新打开者记录
            const index = record.openerIds.indexOf(player.id);
            if (index >= 0) record.openerIds.splice(index, 1);
            record.openerIds.push(player.id);
            return;
        }
        // 首次打开时建立基准快照
        try {
            const container = event.entity.getComponent("minecraft:inventory")?.container;
            if (!container?.isValid) return;
            this.openedContainers.set(event.entity.id, {
                owner: event.entity,
                openerIds: [player.id],
                slots: getContainerSlots(container),
            });
            // 首个打开的容器出现时，开始监听玩家物品栏与光标物品变化
            this.subscribePlayerItemChanges();
        } catch {
            // 容器无法读取时忽略该容器，避免影响后续检测
        }
    }

    /** 处理实体容器被关闭的事件。
     * @remarks 玩家可能在关闭容器的同一刻完成最后一次更改，因此先检测一次再移除打开记录。
     */
    private handleContainerClosed(event: minecraft.EntityContainerClosedAfterEvent) {
        const ownerId = event.entity.id;
        const record = this.openedContainers.get(ownerId);
        if (!record) return;
        // 关闭前先刷新光标变化并检测一次，兜住关闭同刻的最后一次更改
        customEvents.playerCursorChangeEvent.refresh();
        this.checkContainer(ownerId, record);
        const player = event.closeSource.entity;
        if (player && PlayerUtils.isPlayer(player)) {
            const index = record.openerIds.indexOf(player.id);
            if (index >= 0) record.openerIds.splice(index, 1);
        }
        // 容器所属实体已失效或没有玩家再打开该容器时，移除检测记录
        if (!record.owner.isValid || record.openerIds.length === 0) {
            this.openedContainers.delete(ownerId);
            // 已没有打开的容器时停止监听玩家物品变化并清空记录
            if (this.openedContainers.size === 0) this.unsubscribePlayerItemChanges();
        }
    }

    /** 处理玩家物品栏物品变化的事件，记录该玩家的变化时刻。 */
    private handlePlayerInventoryItemChange(event: minecraft.PlayerInventoryItemChangeAfterEvent) {
        // 没有容器被打开时无需记录，避免无意义的事件处理
        if (this.openedContainers.size === 0) return;
        this.playerItemChangeTicks.set(event.player.id, minecraft.system.currentTick);
    }

    /** 处理玩家光标物品变化事件，记录该玩家的变化时刻。 */
    private handlePlayerCursorChange(event: PlayerCursorChangeEvent) {
        // 没有容器被打开时无需记录，避免无意义的事件处理
        if (this.openedContainers.size === 0) return;
        this.playerItemChangeTicks.set(event.player.id, minecraft.system.currentTick);
    }

    /** 检测全部被打开容器的槽位变化并触发事件。 */
    private checkContainers() {
        if (this.subscribers.size === 0 || this.openedContainers.size === 0) return;
        // 清理超过时间窗口的玩家变化时刻
        const currentTick = minecraft.system.currentTick;
        this.playerItemChangeTicks.forEach((tick, playerId) => {
            if (currentTick - tick > playerItemChangeWindowTicks) this.playerItemChangeTicks.delete(playerId);
        });
        this.openedContainers.forEach((record, ownerId) => {
            if (this.subscribers.size === 0) return;
            this.checkContainer(ownerId, record);
        });
    }

    /** 检测单个已打开容器的槽位变化。
     * @param ownerId 容器所属实体的 ID。
     * @param record 该容器的检测记录。
     */
    private checkContainer(ownerId: string, record: OpenedContainer) {
        if (!record.owner.isValid) {
            this.openedContainers.delete(ownerId);
            // 已没有打开的容器时停止监听玩家物品变化并清空记录
            if (this.openedContainers.size === 0) this.unsubscribePlayerItemChanges();
            return;
        }
        try {
            const container = record.owner.getComponent("minecraft:inventory")?.container;
            if (!container?.isValid) return;
            const slots = getContainerSlots(container);
            // 容器槽位数量发生变化时，只重新建立基准快照
            if (slots.length !== record.slots.length) {
                record.slots = slots;
                return;
            }
            /** 本次检测中该容器内发生变化的槽位。 */
            const diffs: ContainerSlotDiff[] = [];
            slots.forEach((itemStack, slot) => {
                const beforeItemStack = record.slots[slot];
                if (isSameItemStack(beforeItemStack, itemStack)) return;
                diffs.push({ slot, beforeItemStack, itemStack });
            });
            record.slots = slots;
            if (diffs.length === 0) return;
            diffs.forEach(diff => {
                if (this.subscribers.size === 0) return;
                const player = this.resolveChangingPlayer(record);
                this.emit(
                    new EntityContainerItemChangeEvent(
                        container,
                        record.owner,
                        diff.beforeItemStack,
                        diff.itemStack,
                        player,
                        diff.slot,
                    ),
                );
            });
        } catch (error) {
            console.warn(`[bedwars:customEvent] 检测容器变化时发生错误：${error}`);
        }
    }

    /** 判断更改指定容器的玩家，无法判断时返回 `undefined`。
     * @param record 该容器的检测记录。
     */
    private resolveChangingPlayer(record: OpenedContainer): minecraft.Player | undefined {
        // 容器归属玩家自身时，更改者即为该玩家
        if (PlayerUtils.isPlayer(record.owner)) return record.owner;
        const players = minecraft.world.getAllPlayers();
        /** 当前在线且打开了该容器的玩家，按打开顺序排列。 */
        const openPlayers = record.openerIds
            .map(playerId => players.find(player => player.id === playerId))
            .filter((player): player is minecraft.Player => player !== undefined);
        if (openPlayers.length === 0) return undefined;
        if (openPlayers.length === 1) return openPlayers[0];
        // 多个玩家同时打开同一容器时，取同一时间窗口内物品栏或光标发生过变化的打开者
        const currentTick = minecraft.system.currentTick;
        /** 在时间窗口内物品栏或光标发生过变化的打开者。 */
        const changedOpeners = openPlayers.filter(player => {
            const changedTick = this.playerItemChangeTicks.get(player.id);
            return changedTick !== undefined && currentTick - changedTick <= playerItemChangeWindowTicks;
        });
        if (changedOpeners.length === 0) return undefined;
        if (changedOpeners.length === 1) return changedOpeners[0];
        // 多名打开者同时发生变化时，取最近一次发生变化且有效的玩家
        return [...changedOpeners]
            .sort(
                (player1, player2) =>
                    (this.playerItemChangeTicks.get(player2.id) ?? 0) - (this.playerItemChangeTicks.get(player1.id) ?? 0),
            )
            .find(player => player.isValid);
    }

    // #endregion

    // #region - 事件触发

    /** 触发容器槽位变化事件。 */
    private emit(event: EntityContainerItemChangeEvent) {
        // 遍历副本，避免回调中取消订阅影响本次触发
        [...this.subscribers].forEach(callback => {
            try {
                callback(event);
            } catch (error) {
                console.warn(`[bedwars:customEvent] 容器槽位变化事件回调执行出错：${error}`);
            }
        });
    }

    // #endregion
}

/** 玩家光标物品变化后的事件信号信息。 */
export class PlayerCursorChangeEventSignal {
    /** 当前订阅了该事件的全部回调函数。 */
    private readonly subscribers = new Set<(arg0: PlayerCursorChangeEvent) => void>();

    /** 检测光标变化的时间线数字 ID。 */
    private intervalId?: number;

    /** 各玩家上一次检测时的光标物品，键为玩家 ID。 */
    private cursorItems = new Map<string, minecraft.ItemStack | undefined>();

    // #region - 订阅管理

    /** 订阅玩家光标物品变化事件。
     * @param callback 玩家光标物品发生变化时执行的回调函数。
     * @returns 传入的回调函数本身，可用于取消订阅。
     */
    subscribe(callback: (arg0: PlayerCursorChangeEvent) => void): (arg0: PlayerCursorChangeEvent) => void {
        // 已经订阅过的回调函数不重复添加
        if (this.subscribers.has(callback)) return callback;
        this.subscribers.add(callback);
        // 首个订阅者加入时记录光标基准并开始检测
        if (this.subscribers.size === 1) this.start();
        return callback;
    }

    /** 取消订阅玩家光标物品变化事件。
     * @param callback 要取消订阅的回调函数。
     */
    unsubscribe(callback: (arg0: PlayerCursorChangeEvent) => void): void {
        if (!this.subscribers.delete(callback)) return;
        // 没有订阅者时停止检测并释放全部状态
        if (this.subscribers.size === 0) this.stop();
    }

    /** 立即检测一次全部玩家的光标物品变化。 */
    refresh() {
        this.checkCursors();
    }

    // #endregion

    // #region - 检测管理

    /** 开始检测玩家光标物品变化。 */
    private start() {
        // 先记录当前全部玩家的光标物品作为基准，避免把订阅前的状态误判为变化
        try {
            this.cursorItems = this.getCurrentCursorItems();
        } catch {
            // 世界尚未就绪时由首次检测建立基准
        }
        this.intervalId = minecraft.system.runInterval(() => this.checkCursors(), containerCheckInterval);
    }

    /** 停止检测玩家光标物品变化。 */
    private stop() {
        if (this.intervalId !== undefined) {
            minecraft.system.clearRun(this.intervalId);
            this.intervalId = undefined;
        }
        this.cursorItems.clear();
    }

    /** 获取当前全部玩家的光标物品，键为玩家 ID。 */
    private getCurrentCursorItems() {
        /** 当前全部玩家的光标物品，键为玩家 ID。 */
        const cursorItems = new Map<string, minecraft.ItemStack | undefined>();
        minecraft.world.getAllPlayers().forEach(player => cursorItems.set(player.id, getCursorItem(player)));
        return cursorItems;
    }

    /** 检测全部玩家的光标物品变化并触发事件。 */
    private checkCursors() {
        if (this.subscribers.size === 0) return;
        const currentCursorItems = new Map<string, minecraft.ItemStack | undefined>();
        /** 本次检测中发生变化的玩家光标事件列表。 */
        const events: PlayerCursorChangeEvent[] = [];
        minecraft.world.getAllPlayers().forEach(player => {
            const itemStack = getCursorItem(player);
            currentCursorItems.set(player.id, itemStack);
            // 首次检测到的玩家只记录基准，不视为发生变化
            if (!this.cursorItems.has(player.id)) return;
            const beforeItemStack = this.cursorItems.get(player.id);
            if (isSameItemStack(beforeItemStack, itemStack)) return;
            events.push(new PlayerCursorChangeEvent(player, beforeItemStack, itemStack));
        });
        this.cursorItems = currentCursorItems;
        events.forEach(event => {
            if (this.subscribers.size === 0) return;
            this.emit(event);
        });
    }

    // #endregion

    // #region - 事件触发

    /** 触发玩家光标物品变化事件。 */
    private emit(event: PlayerCursorChangeEvent) {
        // 遍历副本，避免回调中取消订阅影响本次触发
        [...this.subscribers].forEach(callback => {
            try {
                callback(event);
            } catch (error) {
                console.warn(`[bedwars:customEvent] 玩家光标物品变化事件回调执行出错：${error}`);
            }
        });
    }

    // #endregion
}

// #endregion

// #region 自定义事件集合与导出

/** 自定义事件集合，格式与 Minecraft 的原生事件基本一致。 */
export class CustomEvents {
    /** 玩家通过更改实体容器槽位后的事件。 */
    readonly entityContainerItemChange = new EntityContainerItemChangeEventSignal();

    /** 玩家光标物品变化后的事件。 */
    readonly playerCursorChangeEvent = new PlayerCursorChangeEventSignal();
}

/** 监听自定义事件。其格式与 Minecraft 的原生事件格式基本一致。 */
export const customEvents = new CustomEvents();

// #endregion
