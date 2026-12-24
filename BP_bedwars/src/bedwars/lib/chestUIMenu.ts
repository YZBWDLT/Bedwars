// *-*-*-*-*-*-* 箱子 UI 菜单 *-*-*-*-*-*-*
// 此文件的代码，主要是为了实现目前十分常见的箱子 UI 菜单。

import * as minecraft from "@minecraft/server";
import { ItemUtils } from "./item";

/** 代表箱子 UI 菜单的一个物品。 */
export interface ChestUIMenuItem {
    /** 物品堆叠。 */
    item: minecraft.ItemStack;

    /** 物品所放置的槽位。 */
    slot: number;

    /** 选中物品后执行的函数。
     * @remarks 当玩家通过 Q 键直接丢出物品且 UI 并非单人使用时，`player`会返回`undefined`。
     */
    onSelected: (itemData: ChestUIMenuItem, player?: minecraft.Player) => void;
}

/** 代表一个箱子 UI 菜单，负责控制挂载菜单的实体及其运行方式。 */
export class ChestUIMenu {
    constructor(entity: minecraft.Entity, inventory: minecraft.EntityInventoryComponent) {
        this.entity = entity;
        this.inventory = inventory;
        this.container = inventory.container;
        this.itemMark = `${this.entity.id}ChestUIMenuItem`;

        this.interactEventCallback = minecraft.world.beforeEvents.playerInteractWithEntity.subscribe(event => {
            const { player, target } = event;

            // 如果不是该实体，终止运行
            if (target.id !== this.entity.id) return;

            // 如果该菜单启用了 onlySinglePlayer，则在有 1 名玩家打开时取消交互
            if (this.onlySinglePlayer && this.openedBy.size >= 1) {
                event.cancel = true;
                return;
            }

            // 否则，标记玩家成功打开 UI，并延后到下一游戏刻开始监听物品变化
            this.openedBy.set(player.id, player);
            minecraft.system.run(() => this.startWatchingItems());
        });
    }

    /** 承载箱子 UI 菜单的实体。 */
    readonly entity: minecraft.Entity;

    /** 箱子 UI 菜单的物品栏。 */
    readonly inventory: minecraft.EntityInventoryComponent;

    /** 箱子 UI 菜单的容器。 */
    readonly container: minecraft.Container;

    /** 是否只允许一名玩家打开箱子 UI 菜单。
     * @remarks 已打开的菜单不受影响。
     */
    onlySinglePlayer: boolean = false;

    // #region - 箱子UI物品管理

    /** 箱子 UI 内的所有物品。在玩家取走了物品之后执行函数，并将箱子 UI 完全复原回原貌。 */
    private items: Map<number, ChestUIMenuItem> = new Map();

    /** 用于标记该物品为箱子 UI 菜单的专属物品，便于后续清除时判断。 */
    private itemMark: string;

    /** 向箱子 UI 内添加物品。如果设定同槽位的物品，则会进行替代。 */
    setItem(item: ChestUIMenuItem): ChestUIMenu {
        this.items.set(item.slot, item);
        item.item.setDynamicProperty(this.itemMark, true);
        this.render(item.slot);
        return this;
    }

    /** 向箱子 UI 内添加多个物品。如果设定同槽位的物品，则会进行替代。 */
    setItems(items: ChestUIMenuItem[]): ChestUIMenu {
        items.forEach(item => this.setItem(item));
        return this;
    }

    /** 获取箱子 UI 内的物品数据。 */
    getItem(slot: number) {
        return this.items.get(slot);
    }

    /** 移除箱子 UI 内的物品数据。 */
    removeItem(slot: number) {
        this.items.delete(slot);
        this.render(slot);
    }

    /** 移除箱子 UI 内的所有物品数据。 */
    removeAllItems() {
        this.items = new Map();
        this.render();
    }

    // #endregion
    // #region - 物品变化监听

    /** 进行一次物品栏的渲染。
     * @param slot 指定`slot`时，代表只重新进行一次单个物品栏的渲染。不指定时（默认）则整个物品栏全部重新渲染。
     */
    render(slot?: number) {
        // 只重置特定槽位时
        if (slot !== undefined) {
            this.container.setItem(slot, this.getItem(slot)?.item);
            return;
        }

        // 排除掉所有空位
        const maxSlot = this.inventory.inventorySize;
        for (let i = 0; i < maxSlot; i++) {
            const itemData = this.getItem(i);

            // 如果该位置没有物品，直接替换为空气
            if (!itemData) {
                this.container.setItem(i);
                continue;
            }
            // 否则替换该槽位物品
            const { slot, item } = itemData;
            this.container.setItem(slot, item);
        }
    }

    /** 当前正被哪些玩家打开。数组长度为 0 时则为未被任何玩家打开。 */
    private openedBy: Map<string, minecraft.Player> = new Map();

    /** 玩家交互事件回调，以便停止监听时调用。 */
    private readonly interactEventCallback: (event: minecraft.PlayerInteractWithEntityBeforeEvent) => void;

    /** 物品变化轮询任务，以便停止监听时调用。 */
    private uiChangeTask?: number;

    /** 容器关闭事件回调，以便停止监听时调用。 */
    private containerClosedEventCallback?: (event: minecraft.EntityContainerClosedAfterEvent) => void;

    /** 开始监听箱子 UI 内的物品变化。 */
    private startWatchingItems() {
        if (!this.entity.isValid) return;

        // 如果还未监听箱子 UI 关闭事件，则开始监听
        // 当不再有玩家访问箱子 UI 时，立刻停止监听
        if (this.containerClosedEventCallback === undefined) {
            this.containerClosedEventCallback = minecraft.world.afterEvents.entityContainerClosed.subscribe(event => {
                const closedEntity = event.closeSource.entity;
                if (!closedEntity) return;
                this.openedBy.delete(closedEntity.id);

                if (this.openedBy.size <= 0) this.stopWatchingItems();
            });
        }

        // 监听每个物品，查看是否有变化（主要是 ID 变化和数量变化），一旦有变化则立刻执行函数并重置 UI
        if (this.uiChangeTask === undefined) {
            this.uiChangeTask = minecraft.system.runInterval(() => {
                this.items.values().forEach(itemData => {
                    const { slot, item: plannedItem, onSelected } = itemData;

                    // 如果类型和数量均无变化，直接跳过
                    const currentItem = this.container.getItem(slot);
                    if (plannedItem.typeId === currentItem?.typeId && plannedItem.amount === currentItem?.amount) return;

                    // 获取进行此次操作的玩家
                    const player: minecraft.Player | undefined = (() => {
                        // 如果只有一名玩家正在使用时，则必是这名玩家进行了操作
                        if (this.openedBy.size === 1) {
                            return [...this.openedBy.values()][0];
                        }
                        // 否则，查找哪名玩家拥有 itemMark 的物品，找不到时代表玩家扔出了物品
                        else
                            return [...this.openedBy.values()].find(
                                player => ItemUtils.getItem(player, { dynamicProperties: { [this.itemMark]: true } }).length !== 0,
                            );
                    })();

                    // 否则，视为已选择物品，执行函数、重置箱子 UI 物品栏，然后清除玩家的物品栏和掉落物
                    onSelected(itemData, player);
                    this.render(slot);
                    this.removeUIItems();
                });
            });
        }
    }

    /** 将玩家背包内的所有 UI 物品和掉落物的 UI 物品全部清除。 */
    private removeUIItems() {
        [...this.openedBy.values()].forEach(player => {
            ItemUtils.removeItem(player, { dynamicProperties: { [this.itemMark]: true } });
        });
        ItemUtils.removeEntity({ dynamicProperties: { [this.itemMark]: true } });
    }

    /** 停止监听箱子 UI 内的物品变化。 */
    private stopWatchingItems() {
        if (this.uiChangeTask !== undefined) {
            minecraft.system.clearRun(this.uiChangeTask);
            this.uiChangeTask = undefined;
        }
        if (this.containerClosedEventCallback !== undefined) {
            minecraft.world.afterEvents.entityContainerClosed.unsubscribe(this.containerClosedEventCallback);
            this.containerClosedEventCallback = undefined;
        }
    }

    /** 销毁此菜单，停止所有监听并取消事件订阅。 */
    destroy() {
        minecraft.world.beforeEvents.playerInteractWithEntity.unsubscribe(this.interactEventCallback);
        this.stopWatchingItems();
    }

    // #endregion
}

/** 代表一个箱子 UI 菜单管理器。
 * @remarks
 * 该管理器用于控制实体的箱子 UI 菜单。
 *
 * 通过该管理器，可以为带有物品栏 UI 的实体添加物品，并且在玩家取走物品时执行函数。
 * @remarks
 * 该管理器不会考虑玩家向箱子 UI 放入物品的情况。
 */
export class ChestUIMenuManager {
    constructor() {}

    /** 当前所有正在监听的 UI。 */
    private readonly menus: Map<string, ChestUIMenu> = new Map();

    // #region - 菜单实体管理

    /** 添加待监听 UI 变化的实体。
     * @remarks 当待添加的实体没有物品栏时，将返回`undefined`。
     */
    addMenu(menuEntity: minecraft.Entity): ChestUIMenu | undefined {
        // 如果实体正在被监听，直接终止
        if (this.getMenu(menuEntity) !== undefined) return;

        // 如果实体没有物品栏，直接终止
        const inventory = menuEntity.getComponent("inventory");
        if (!inventory) return;

        // 添加一个新的监听实体
        const chestUIMenu = new ChestUIMenu(menuEntity, inventory);
        this.menus.set(menuEntity.id, chestUIMenu);
        return chestUIMenu;
    }

    /** 移除待监听 UI 变化的实体。 */
    removeMenu(id: string) {
        this.menus.get(id)?.destroy();
        this.menus.delete(id);
    }

    /** 获取一个箱子 UI 菜单。 */
    getMenu(menuEntity: minecraft.Entity) {
        return this.menus.get(menuEntity.id);
    }

    // #endregion
}

/** 代表一个箱子 UI 菜单管理器。
 * @remarks
 * 该管理器用于控制实体的箱子 UI 菜单。
 *
 * 通过该管理器，可以为带有物品栏 UI 的实体添加物品，并且在玩家取走物品时执行函数。
 * @remarks
 * 该管理器不会考虑玩家向箱子 UI 放入物品的情况。
 */
export const chestUIMenuManager = new ChestUIMenuManager();

// 当实体已被移除时，从菜单管理器中抹除掉该实体的箱子 UI 菜单
minecraft.world.afterEvents.entityRemove.subscribe(event => {
    chestUIMenuManager.removeMenu(event.removedEntityId);
});
