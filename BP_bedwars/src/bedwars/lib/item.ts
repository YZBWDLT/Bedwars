// *-*-*-*-*-*-* 物品与背包 *-*-*-*-*-*-*
// 物品构造与匹配，背包、装备、末影箱、光标物品的读写。

import * as minecraft from "@minecraft/server";

import { DimensionUtils } from "./dimension";
import { PlayerUtils } from "./entity";
import { JSUtils } from "./js";

/** 附魔信息。 */
export interface EnchantmentInfo {
    /** 附魔 ID。 */
    readonly id: string;

    /** 附魔等级。 | 默认值：`1`
     * @remarks 允许输入 0，但它什么也不会做
     */
    readonly level?: number;
}

/** 物品栏物品信息。 */
export interface InventoryItemData {
    /** 物品信息。 */
    item?: minecraft.ItemStack;

    /** 物品所处的位置。 */
    slot: number;
}

/** 物品栏有效物品信息。 */
export type InventoryValidItemData = {
    /** 物品信息。 */
    item: minecraft.ItemStack;

    /** 物品所处的位置。 */
    slot: number;
};

/** 物品信息可选项。 */
export interface ItemOptions {
    /** 物品数量。默认值为`1`。 */
    readonly amount?: number;

    /** 物品附魔。 */
    readonly enchantments?: EnchantmentInfo[];

    /** 物品是否锁定。 */
    readonly itemLock?: minecraft.ItemLockMode;

    /** 物品备注。 */
    readonly lore?: (string | minecraft.RawMessage)[];

    /** 物品名称。 */
    readonly name?: string;

    /** 物品可放置于何方块上。 */
    readonly canPlaceOn?: string[];

    /** 物品可破坏何方块。 */
    readonly canDestroy?: string[];

    /** 物品是否在玩家死亡后保留。 */
    readonly keepOnDeath?: boolean;

    /** 物品是否不可破坏。 */
    readonly unbreakable?: boolean;

    /** 物品的动态属性。 */
    readonly dynamicProperties?: Record<string, boolean | string | number | minecraft.Vector3 | undefined>;
}

/** 物品信息匹配可选项。代表一个物品是否同时匹配给定的信息。
 * @remarks 暂时不支持附魔查询。
 */
export interface ItemMatchOptions {
    /** 包含的物品 ID。 */
    readonly includeTypeId?: string[];

    /** 物品数量。
     * @remarks 指定为数组形式时，应为一个二元数组，第一个元素为最小值，第二个元素为最大值。
     */
    readonly amount?: number | [number, number];

    /** 物品是否锁定。 */
    readonly itemLock?: minecraft.ItemLockMode;

    /** 物品备注。 */
    readonly lore?: string[];

    /** 物品名称。 */
    readonly name?: string;

    /** 物品可放置于何方块上。 */
    readonly canPlaceOn?: string[];

    /** 物品可破坏何方块。 */
    readonly canDestroy?: string[];

    /** 物品是否在玩家死亡后保留。 */
    readonly keepOnDeath?: boolean;

    /** 物品是否不可破坏。 */
    readonly unbreakable?: boolean;

    /** 物品应有的动态属性。 */
    readonly dynamicProperties?: Record<string, boolean | string | number | minecraft.Vector3 | undefined>;
}

/** 物品栏操作工具。 */
class InventoryUtils {
    /** 获取实体物品栏组件。 */
    static get(entity: minecraft.Entity) {
        return entity.getComponent("minecraft:inventory");
    }

    // ===== 物品栏物品 =====
    /** 获取实体物品栏内的全部物品及对应槽位。 */
    static getItems(entity: minecraft.Entity): InventoryItemData[] {
        const inventory = this.get(entity);
        if (!inventory) return [];
        let inventoryItems = [];
        for (let i = 0; i < inventory.inventorySize; i++) {
            inventoryItems.push({ item: inventory.container.getItem(i), slot: i });
        }
        return inventoryItems;
    }

    /** 获取实体物品栏内的有效物品及对应槽位。 */
    static getValidItems(entity: minecraft.Entity): InventoryValidItemData[] {
        return this.getItems(entity).filter((itemInfo): itemInfo is InventoryValidItemData => itemInfo.item !== undefined);
    }

    /** 获取实体物品栏的某个槽位是否符合给定的信息。 */
    static isItem(entity: minecraft.Entity, slot: number, options: ItemMatchOptions) {
        const slotItem = this.get(entity)?.container.getItem(slot);
        if (!slotItem) return false;
        return ItemUtils.match(slotItem, options);
    }

    /** 给予实体物品，多出的物品将会溢出生成物品实体。
     * @param playSound 给予物品是否会播放拾取物品的音效。设置为`"player"`时会在给定实体为玩家时对玩家播放音效；
     * 设置为`"world"`时会在实体位置全局播放音效；设置为`"no"`时不播放音效。 | 默认值：`"player"`。
     * @param spawnItemWhenOverflow 对于无法塞入物品栏中的物品，是否溢出为掉落物。若不溢出则不再尝试生成。 | 默认值：`true`。
     */
    static add(
        entity: minecraft.Entity,
        itemId: string,
        options?: ItemOptions,
        playSound: "no" | "player" | "world" = "player",
        spawnItemWhenOverflow = true,
    ) {
        // 如果该实体不存在物品栏，终止运行
        const inventory = this.get(entity);
        if (!inventory) return;
        // 生成物品堆叠，并给予玩家物品
        const itemStacks = ItemUtils.generate(itemId, options);
        itemStacks.forEach(itemStack => {
            const leftItemStack = inventory.container.addItem(itemStack);
            if (!leftItemStack) return;
            if (!spawnItemWhenOverflow) return;
            minecraft.world.getDimension(entity.dimension.id).spawnItem(leftItemStack, entity.location).clearVelocity();
        });
        // 播放音效
        if (playSound === "player" && PlayerUtils.isPlayer(entity))
            entity.playSound("random.pop", {
                location: entity.location,
                pitch: JSUtils.number.limitDecimal(JSUtils.number.random(0.6, 2.2), 2),
                volume: 0.25,
            });
        else if (playSound === "world")
            entity.dimension.playSound("random.pop", entity.location, {
                pitch: JSUtils.number.limitDecimal(JSUtils.number.random(0.6, 2.2), 2),
                volume: 0.25,
            });
        return itemStacks;
    }

    /** 设置实体物品栏特定位置的物品。
     * @remarks 超出一组的物品将会自动忽略。
     */
    static set(entity: minecraft.Entity, slot: number, itemId: string, options?: ItemOptions) {
        const inventory = this.get(entity);
        if (!inventory) return;
        const item = ItemUtils.generate(itemId, options)[0];
        inventory.container.setItem(slot, item);
        return item;
    }

    /** 移除实体物品栏特定位置特定数量的物品。
     * @returns 返回已清除的物品数量。
     */
    static remove(entity: minecraft.Entity, slot: number, amount?: number): number {
        // 如果实体不存在物品栏，直接终止程序
        const inventory = this.get(entity);
        if (!inventory) return 0;
        // 如果该槽位本来就没有物品，直接终止程序
        const oldItem = inventory.container.getItem(slot);
        if (!oldItem) return 0;
        // 如果未指定物品数目，或者如果要清除的数量大于该物品原本的物品数量，返回旧物品堆叠的总数并全部清除
        if (!amount || oldItem.amount <= amount) {
            inventory.container.setItem(slot);
            return oldItem.amount;
        }
        // 其余情况，返回已清除过数目的物品堆叠
        const newItem = oldItem.clone();
        newItem.amount = oldItem.amount - amount;
        inventory.container.setItem(slot, newItem);
        return amount;
    }

    /** 对实体物品栏特定位置新增特定数量的物品。
     * @param itemId 当指定的位置不存在物品时，或指定的位置不为该物品时，新增该物品，否则不会新增任何物品。
     * @param options 若新增物品，新增何种物品。
     * @returns 返回已添加的物品数量。
     */
    static addSlot(entity: minecraft.Entity, slot: number, amount: number, itemId?: string, options?: ItemOptions): number {
        // 如果实体不存在物品栏，直接终止程序
        const inventory = this.get(entity);
        if (!inventory) return 0;
        // 获取原本的物品，如果不存在，或物品存在但和指定的物品 ID 不一致，则……
        const oldItem = inventory.container.getItem(slot);
        if (!oldItem || (itemId && oldItem.typeId !== itemId)) {
            // 如果没有设定默认物品，直接终止
            if (!itemId) return 0;
            // 如果设定了默认物品，则设定之，返回成功设定的数量
            return this.set(entity, slot, itemId, { ...options, amount })?.amount ?? 0;
        }
        // 在原本的基础上添加特定数量的物品
        const newItem = oldItem.clone();
        newItem.amount = JSUtils.number.clamp(oldItem.amount + amount, 1, oldItem.maxAmount);
        inventory.container.setItem(slot, newItem);
        return newItem.amount - oldItem.amount;
    }

    // ===== 物品栏槽位 =====
    /** 获取实体物品栏内的全部槽位。 */
    static getSlots(entity: minecraft.Entity) {
        const inventory = this.get(entity);
        if (!inventory) return [];
        let inventorySlots = [];
        for (let i = 0; i < inventory.inventorySize; i++) {
            inventorySlots.push({ containerSlot: inventory.container.getSlot(i), slot: i });
        }
        return inventorySlots;
    }

    /** 获取实体物品栏内拥有有效物品的槽位及对应位置。 */
    static getValidSlots(entity: minecraft.Entity) {
        return this.getSlots(entity).filter(slotInfo => slotInfo.containerSlot.hasItem());
    }

    /** 将物品栏内的所有物品都设置锁定状态。 */
    static lockAllItems(entity: minecraft.Entity, mode: minecraft.ItemLockMode) {
        this.getValidSlots(entity)?.forEach(itemData => (itemData.containerSlot.lockMode = mode));
    }

    /** 获取物品数目。
     * @remarks 该方法不支持在受限执行下调用。
     */
    static getAmount(entity: minecraft.Entity, options: ItemMatchOptions) {
        return JSUtils.number.sum(
            this.getValidItems(entity)
                .filter(itemData => ItemUtils.match(itemData.item, options))
                .map(itemData => itemData.item.amount),
        );
    }

    /** 获取特定 ID 的物品数目。 */
    static getTypeAmount(entity: minecraft.Entity, id: string) {
        return JSUtils.number.sum(
            this.getValidItems(entity)
                .filter(itemData => itemData.item.typeId === id)
                .map(itemData => itemData.item.amount),
        );
    }
}

/** 装备栏操作工具。 */
class EquipmentUtils {
    /** 获取实体装备栏组件。 */
    static get(entity: minecraft.Entity) {
        return entity.getComponent("minecraft:equippable");
    }

    /** 获取实体装备栏内对应槽位的物品。 */
    static getItem(entity: minecraft.Entity, equipmentSlot: minecraft.EquipmentSlot) {
        return this.get(entity)?.getEquipment(equipmentSlot);
    }

    /** 获取实体装备栏内的全部物品及对应槽位。 */
    static getItems(entity: minecraft.Entity) {
        return {
            /** 主手物品。 */
            "slot.weapon.mainhand": this.getItem(entity, minecraft.EquipmentSlot.Mainhand),

            /** 副手物品。 */
            "slot.weapon.offhand": this.getItem(entity, minecraft.EquipmentSlot.Offhand),

            /** 头部物品。 */
            "slot.armor.head": this.getItem(entity, minecraft.EquipmentSlot.Head),

            /** 胸部物品。 */
            "slot.armor.chest": this.getItem(entity, minecraft.EquipmentSlot.Chest),

            /** 腿部物品。 */
            "slot.armor.legs": this.getItem(entity, minecraft.EquipmentSlot.Legs),

            /** 脚部物品。 */
            "slot.armor.feet": this.getItem(entity, minecraft.EquipmentSlot.Feet),
        };
    }

    /** 获取实体装备栏的某个槽位是否符合给定的信息。 */
    static isItem(entity: minecraft.Entity, equipmentSlot: minecraft.EquipmentSlot, options: ItemMatchOptions) {
        const slotItem = this.get(entity)?.getEquipment(equipmentSlot);
        if (!slotItem) return false;
        return ItemUtils.match(slotItem, options);
    }

    /** 设置玩家的装备栏。
     * @remarks 超出一组的装备将会自动忽略。
     */
    static set(entity: minecraft.Entity, itemId: string, slot: minecraft.EquipmentSlot, options: ItemOptions = {}) {
        const item = ItemUtils.generate(itemId, options)[0];
        this.get(entity)?.setEquipment(slot, item);
        return item;
    }

    /** 移除玩家的装备栏。 */
    static remove(player: minecraft.Player, slot: minecraft.EquipmentSlot) {
        this.get(player)?.setEquipment(slot);
    }
}

/** 末影箱操作工具。 */
class EnderChestUtils {
    /** 移除玩家的末影箱物品（命令写法）。 */
    static removeAll(player: minecraft.Player) {
        for (let i = 0; i < 27; i++) player.runCommand(`replaceitem entity @s slot.enderchest ${i} air`);
    }
}

/** 玩家鼠标物品栏操作工具。 */
class CursorInventoryUtils {
    /** 获取鼠标物品栏组件。 */
    static get(player: minecraft.Player) {
        return player.getComponent("cursor_inventory");
    }

    /** 移除玩家的鼠标物品栏。 */
    static remove(player: minecraft.Player) {
        this.get(player)?.clear();
    }

    /** 获取实体鼠标物品栏选择的物品是否符合给定的信息。 */
    static isItem(entity: minecraft.Player, options: ItemMatchOptions) {
        const slotItem = this.get(entity)?.item;
        if (!slotItem) return false;
        return ItemUtils.match(slotItem, options);
    }
}

/** 物品栏的所有类型。 */
export enum InventoryType {
    /** 物品栏。 */
    Inventory = "inventory",

    /** 装备栏。 */
    Equipment = "equipment",

    /** 鼠标物品栏。 */
    Cursor = "cursorInventory",

    /** 末影箱。 */
    EnderChest = "enderChest",
}

/** 代表一个物品的信息。 */
export interface ItemData {
    /** 物品信息。 */
    item: minecraft.ItemStack;

    /** 物品所处位置。 */
    location: InventoryType;

    /** 物品所处槽位。
     * @remarks 对于装备栏类型，可通过`EquipmentSlots[slot]`获取其实际槽位。
     */
    slot: number;
}

/** 全部的 6 个装备槽位。 */
export const EquipmentSlots = [
    minecraft.EquipmentSlot.Head,
    minecraft.EquipmentSlot.Chest,
    minecraft.EquipmentSlot.Legs,
    minecraft.EquipmentSlot.Feet,
    minecraft.EquipmentSlot.Offhand,
    minecraft.EquipmentSlot.Mainhand,
];

export interface AddItemOptions {
    /** 是否播放获取物品时的音效。只对物品栏生效。
     * - `no`：不播放音效。
     * - `player`（默认）：只对玩家播放音效。
     * - `world`：在世界内播放音效。
     */
    readonly playSound?: "no" | "player" | "world";

    /** 是否在添加物品溢出时生成物品实体。只对物品栏生效。默认值：`true`。 */
    readonly spawnItemWhenOverflow?: boolean;

    /** 是否尝试合并原有的物品。该参数将会产生一些额外的性能开销。默认值：`true`。 */
    readonly mergeItem?: boolean;
}

/** 物品操作工具。 */
export class ItemUtils {
    // ===== 内置工具 =====
    /** 物品栏操作工具。
     * @deprecated
     */
    static inventory = InventoryUtils;

    /** 装备栏操作工具。
     * @deprecated
     */
    static equipment = EquipmentUtils;

    /** 末影箱操作工具。
     * @deprecated
     */
    static enderChest = EnderChestUtils;

    /** 鼠标选中物品操作工具。
     * @deprecated
     */
    static cursorInventory = CursorInventoryUtils;

    // #region - 通用

    /** 按照给定条件生成 ItemStacks。 */
    static generate(itemId: string, options: ItemOptions = {}) {
        // 解构参数
        const { enchantments, itemLock, lore, name, canPlaceOn, canDestroy, keepOnDeath, unbreakable, dynamicProperties } = options;
        let { amount = 1 } = options;
        const itemStacks: minecraft.ItemStack[] = [];
        // 单组上限只用查一次，放在循环外
        const maxStackSize = new minecraft.ItemStack(itemId).maxAmount;

        // 按组进行计算
        while (amount > 0) {
            const thisStackSize = Math.min(amount, maxStackSize);
            // 上限异常（比如返回 0）时直接退出，否则会死循环
            if (thisStackSize <= 0) break;
            amount -= thisStackSize;

            const itemStack = new minecraft.ItemStack(itemId, thisStackSize);
            if (enchantments) enchantments.forEach(enchantment => this.addEnchantment(itemStack, enchantment));
            if (itemLock) itemStack.lockMode = itemLock;
            if (lore) itemStack.setLore(lore);
            if (name) itemStack.nameTag = name;
            if (canPlaceOn) itemStack.setCanPlaceOn(canPlaceOn);
            if (canDestroy) itemStack.setCanDestroy(canDestroy);
            if (keepOnDeath) itemStack.keepOnDeath = keepOnDeath;
            if (unbreakable) {
                const durabilityComponent = itemStack.getComponent("minecraft:durability");
                if (durabilityComponent) durabilityComponent.unbreakable = unbreakable;
            }
            if (dynamicProperties) {
                Object.entries(dynamicProperties).forEach(([key, value]) => {
                    itemStack.setDynamicProperties(dynamicProperties);
                });
            }

            itemStacks.push(itemStack);
        }

        return itemStacks;
    }

    /** 判断给定的物品是否完全匹配给定的信息。
     * @param options 目前暂时不支持附魔的检查。
     * @remarks 该方法在受限执行下，试图获取`lore`、`canDestroy`、`canPlaceOn`时会直接跳过。
     */
    static match(itemStack: minecraft.ItemStack, options: ItemMatchOptions = {}) {
        // 获取选项信息和物品相关信息
        const { includeTypeId, amount, name, itemLock, keepOnDeath, lore, canDestroy, canPlaceOn, unbreakable, dynamicProperties } =
            options;

        // 当物品 typeId 不符时，返回 false
        if (includeTypeId !== undefined && !includeTypeId?.includes(itemStack.typeId)) return false;

        // 当物品数量不符时，返回 false
        if (amount !== undefined) {
            // 当指定为一元数时，检查数目的精确值，不为精确值时返回 false
            if (typeof amount === "number" && itemStack.amount !== amount) return false;

            // 当指定为二元数时，检查数目的范围值，大于最大值或小于最小值均返回 false
            if (typeof amount !== "number" && (itemStack.amount < amount[0] || itemStack.amount > amount[1])) return false;
        }

        // 当物品名称不符时，返回 false
        if (name !== undefined && itemStack.nameTag !== name) return false;

        // 当物品锁定名称不符时，返回 false
        if (itemLock !== undefined && itemStack.lockMode !== itemLock) return false;

        // 当物品死亡保留状态不符时，返回 false
        if (keepOnDeath !== undefined && itemStack.keepOnDeath !== keepOnDeath) return false;

        // 当物品可破坏方块不符时，返回 false
        try {
            if (canDestroy !== undefined && !JSUtils.array.isSame(canDestroy, itemStack.getCanDestroy())) return false;
            if (canPlaceOn !== undefined && !JSUtils.array.isSame(canPlaceOn, itemStack.getCanPlaceOn())) return false;
            if (lore !== undefined && !JSUtils.array.isSameRestrict(lore, itemStack.getLore())) return false;
        } catch {}

        // 当物品不可破坏状态不符时，返回 false
        const itemUnbreakable = itemStack.getComponent("durability")?.unbreakable ?? false;
        if (unbreakable !== undefined && unbreakable !== itemUnbreakable) return false;

        // 当动态属性存在不符时，返回 false
        if (dynamicProperties !== undefined) {
            const hasItemDismatched = Object.entries(dynamicProperties).some(([key, value]) => {
                return itemStack.getDynamicProperty(key) !== value;
            });
            if (hasItemDismatched) return false;
        }

        // 其余情况均认为可筛选
        return true;
    }

    // #endregion
    // #region - 全物品栏操作

    /** 获取全物品栏中的所有物品信息。不返回无物品的槽位。
     * @param entity 指定要查找的实体。
     * @param searchOptions 指定要查找的物品栏。可选择查找物品栏、装备栏、鼠标物品栏和末影箱。
     * 如果不指定，则默认只查找物品栏、装备栏和鼠标物品栏。
     */
    static getAllItems(entity: minecraft.Entity, searchOptions: Partial<Record<InventoryType, boolean>> = {}) {
        const { inventory = true, equipment = true, cursorInventory = true, enderChest = false } = searchOptions;
        const itemData: ItemData[] = [];

        // 检索物品栏
        if (inventory) {
            const component = entity.getComponent("inventory");
            if (component) {
                const container = component.container;
                for (let slot = 0; slot < component.inventorySize; slot++) {
                    const item = container.getItem(slot);
                    if (!item) continue;
                    itemData.push({ item: item, location: InventoryType.Inventory, slot: slot });
                }
            }
        }

        // 检索装备栏
        if (equipment) {
            const component = entity.getComponent("equippable");
            if (component) {
                EquipmentSlots.forEach((equipmentSlot, slot) => {
                    const item = component.getEquipment(equipmentSlot);
                    if (!item) return;
                    itemData.push({ item: item, location: InventoryType.Equipment, slot: slot });
                });
            }
        }

        // 检索鼠标物品栏
        if (cursorInventory) {
            const component = entity.getComponent("cursor_inventory");
            if (component) {
                const item = component.item;
                if (item) itemData.push({ item: item, location: InventoryType.Cursor, slot: 0 });
            }
        }

        // 检索末影箱物品栏
        if (enderChest) {
            const component = entity.getComponent("ender_inventory");
            if (component) {
                const container = component.container;
                for (let slot = 0; slot < 27; slot++) {
                    const item = container.getItem(slot);
                    if (!item) continue;
                    itemData.push({ item: item, location: InventoryType.EnderChest, slot: slot });
                }
            }
        }

        return itemData;
    }

    /** 获取全物品栏中的特定物品信息。
     * @param entity 指定要查找的实体。
     * @param searchOptions 指定要查找的物品栏。可选择查找物品栏、装备栏、鼠标物品栏和末影箱。
     * 如果不指定，则默认只查找物品栏、装备栏和鼠标物品栏。
     * @remarks `matchOptions`只查找单组符合条件的物品。
     */
    static getItem(
        entity: minecraft.Entity,
        matchOptions?: ItemMatchOptions,
        searchOptions: Partial<Record<InventoryType, boolean>> = {},
    ) {
        return this.getAllItems(entity, searchOptions).filter(itemData => this.match(itemData.item, matchOptions));
    }

    /** 获取全物品栏中的符合特定物品信息的物品的数量。
     * @param entity 指定要查找的实体。
     * @param searchOptions 指定要查找的物品栏。可选择查找物品栏、装备栏、鼠标物品栏和末影箱。
     * 如果不指定，则默认只查找物品栏、装备栏和鼠标物品栏。
     * @remarks `matchOptions`只查找单组符合条件的物品。
     */
    static getItemAmount(
        entity: minecraft.Entity,
        matchOptions?: ItemMatchOptions,
        searchOptions: Partial<Record<InventoryType, boolean>> = {},
    ) {
        const items = this.getItem(entity, matchOptions, searchOptions);
        return JSUtils.number.sum(items.map(itemData => itemData.item.amount));
    }

    /** 向实体的物品栏中添加物品。
     * @remarks 向物品栏添加物品时，会先尝试将物品栏中已有但还未填满的物品堆叠填满，再逐个槽位添加新的物品。
     * @param inventoryType 只对物品栏和末影箱物品栏生效。
     */
    static addItem(
        entity: minecraft.Entity,
        inventoryType: InventoryType.Inventory | InventoryType.EnderChest,
        itemId: string,
        itemOptions?: ItemOptions,
        addItemOptions?: AddItemOptions,
    ): void {
        // ===== 获取所需的变量 =====

        const container =
            inventoryType === InventoryType.Inventory
                ? entity.getComponent("inventory")?.container
                : entity.getComponent("ender_inventory")?.container;
        if (!container) return;
        let amount = itemOptions?.amount ?? 1;
        if (amount <= 0) return;
        const { playSound = "player", spawnItemWhenOverflow = true, mergeItem = true } = addItemOptions ?? {};
        const soundPlayer = () => {
            if (playSound === "no") return;
            if (inventoryType !== InventoryType.Inventory) return;
            const soundOptions = {
                pitch: JSUtils.number.limitDecimal(JSUtils.number.random(0.6, 2.2), 2),
                volume: 0.25,
            };
            if (playSound === "player" && PlayerUtils.isPlayer(entity)) {
                entity.playSound("random.pop", { ...soundOptions, location: entity.location });
            } else if (playSound === "world") {
                entity.dimension.playSound("random.pop", entity.location, soundOptions);
            }
        };

        // ===== 先尝试合并已有物品 =====
        // 因为 Container.addItem 接口 **不会** 考虑先合并已有物品，因此这里必须要手动写一个相关逻辑
        // ojng 我真是“谢谢”你帮我提升代码能力啊。
        // 在这一步需要每个已有物品轮流检查缺口，
        // 如果缺口较小（比如 2 号位有 63 个苹果），那么从 amount 里拿出来一个数目给缺口位
        // 如果缺口较大（除了 0 号位都只有 1 个苹果），那么从 amount 里拿完就可以直接终止了

        if (mergeItem) {
            // 先获取一个物品实例，用于后续的数目计算
            const templateItem = this.generate(itemId, { ...itemOptions, amount: 1 })[0];
            if (!templateItem) return;
            const maxAmount = templateItem.maxAmount;

            /** 所有能合并的物品（此物品必须能够和给定的物品实例堆叠）。 */
            const fillableItems = this.getItem(
                entity,
                { includeTypeId: [itemId], amount: [1, templateItem.maxAmount - 1] },
                {
                    inventory: inventoryType === InventoryType.Inventory,
                    equipment: false,
                    cursorInventory: false,
                    enderChest: inventoryType === InventoryType.EnderChest,
                },
            ).filter(itemData => itemData.item.isStackableWith(templateItem));

            // 对所有槽位依次填满物品
            for (const itemData of fillableItems) {
                const { item, slot } = itemData;
                const newItem = item.clone();
                const neededCount = maxAmount - newItem.amount;

                // 如果总物品数量大于所需数量，则直接把此物品塞满
                if (amount > neededCount) {
                    newItem.amount = maxAmount;
                    container.setItem(slot, newItem);
                    amount = amount - neededCount;
                }
                // 否则，如果总物品数量小于等于所需数量，则添加剩余的物品，然后直接终止
                else {
                    newItem.amount = newItem.amount + amount;
                    container.setItem(slot, newItem);
                    soundPlayer();
                    return;
                }
            }
        }

        // ===== 添加新物品 =====
        // 接下来按照常规方法 addItem。如果整个物品栏都塞不下了则直接生成物品实体

        const leftItemStacks = this.generate(itemId, { ...itemOptions, amount });
        leftItemStacks.forEach(itemStack => {
            const overflowItemStack = container.addItem(itemStack);

            // 当物品全部塞下时、或塞的是末影箱时、或没有启用物品溢出时生成物品实体时，终止运行
            if (!overflowItemStack) return;
            if (inventoryType !== InventoryType.Inventory) return;
            if (!spawnItemWhenOverflow) return;

            entity.dimension.spawnItem(overflowItemStack, entity.location).clearVelocity();
        });
        soundPlayer();
    }

    /** 向实体的物品栏的特定槽位中放置物品。
     * @param inventoryType 不能指定为鼠标物品栏。
     * @param slot 当指定为装备栏时，数字具有以下的对应关系：`0`：头部、`1`：胸部、`2`：腿部、`3`：脚部、`4`：副手、`5`：主手。
     */
    static setItem(
        entity: minecraft.Entity,
        inventoryType: InventoryType.Inventory | InventoryType.Equipment | InventoryType.EnderChest,
        slot: number,
        itemId: string,
        options?: ItemOptions,
    ) {
        const item = this.generate(itemId, options)[0];

        if (inventoryType === InventoryType.Inventory) {
            entity.getComponent("inventory")?.container.setItem(slot, item);
        } else if (inventoryType === InventoryType.Equipment) {
            const equipmentSlot = EquipmentSlots[slot];
            if (equipmentSlot) entity.getComponent("equippable")?.setEquipment(equipmentSlot, item);
        } else {
            entity.getComponent("ender_inventory")?.container.setItem(slot, item);
        }
        return item;
    }

    /** 清除一个实体的物品。
     * @remarks 清除顺序：装备栏 -> 鼠标物品栏 -> 物品栏 -> 末影箱。
     * @param entity 指定要查找的实体。
     * @param searchOptions 指定要查找的物品栏。可选择查找物品栏、装备栏、鼠标物品栏和末影箱。
     * 如果不指定，则默认只查找物品栏、装备栏和鼠标物品栏。
     * @param matchOptions 指定清除的物品需符合的条件。
     * @param removeAmount 指定最多清除的物品数量。不指定时清除所有符合条件的物品。
     */
    static removeItem(
        entity: minecraft.Entity,
        matchOptions?: ItemMatchOptions,
        searchOptions?: Partial<Record<InventoryType, boolean>>,
        removeAmount: number = Infinity,
    ) {
        const items = this.getItem(entity, matchOptions, searchOptions);
        const order: Record<InventoryType, number> = {
            [InventoryType.Equipment]: 0,
            [InventoryType.Cursor]: 1,
            [InventoryType.Inventory]: 2,
            [InventoryType.EnderChest]: 3,
        };
        items.sort((a, b) => order[a.location] - order[b.location]);

        for (const itemData of items) {
            const { item, slot, location } = itemData;
            const itemAmount = item.amount;

            // 如果该组物品少于 removeAmount 要求的数量，全部移除
            if (itemAmount <= removeAmount) {
                switch (location) {
                    case InventoryType.Inventory:
                        entity.getComponent("inventory")?.container.setItem(slot);
                        break;
                    case InventoryType.Equipment:
                        entity.getComponent("equippable")?.setEquipment(EquipmentSlots[slot] as minecraft.EquipmentSlot);
                        break;
                    case InventoryType.Cursor:
                        entity.getComponent("cursor_inventory")?.clear();
                        break;
                    case InventoryType.EnderChest:
                        entity.getComponent("ender_inventory")?.container.setItem(slot);
                        break;
                }
                removeAmount = removeAmount - item.maxAmount;
            }
            // 如果该组物品多于 removeAmount 要求的数量，则复制物品后重新放置，然后终止运行
            else {
                const newItem = item.clone();
                newItem.amount = newItem.amount - removeAmount;
                switch (location) {
                    case InventoryType.Inventory:
                        entity.getComponent("inventory")?.container.setItem(slot, newItem);
                        break;
                    case InventoryType.Equipment:
                        entity.getComponent("equippable")?.setEquipment(EquipmentSlots[slot] as minecraft.EquipmentSlot, newItem);
                        break;
                    case InventoryType.Cursor:
                        // P.S. 这里用 !. 是因为从 getAllItems 中，已经获取过这些物品，这样就可以断定这个物品一定是存在的
                        // 因为鼠标物品栏的 item 是只读的，不能修改，只能作为一个尝试看看能否减少物品，不确定这样能否实现移除特定数目的物品
                        entity.getComponent("cursor_inventory")!.item!.amount = newItem.amount;
                        break;
                    case InventoryType.EnderChest:
                        entity.getComponent("ender_inventory")?.container.setItem(slot, newItem);
                        break;
                }
                return;
            }
            // 如果清除数目已经小于 0，直接终止
            if (removeAmount <= 0) return;
        }
    }

    /** 清除物品（命令写法）。
     * @deprecated 此方法将被`removeItem`取代，从而弃用。
     */
    static removeItemCmd(player: minecraft.Player, itemId: string = "", data: number = -1, maxCount: number = -1) {
        if (itemId.length === 0) {
            player.runCommand(`clear @s`);
            return;
        }
        player.runCommand(`clear @s ${itemId} ${data} ${maxCount}`);
    }

    /** 锁定一个实体的物品。
     * @remarks 不支持鼠标物品栏。
     */
    static lockItem(
        entity: minecraft.Entity,
        lockMode: minecraft.ItemLockMode,
        matchOptions?: ItemMatchOptions,
        searchOptions?: Partial<Record<InventoryType, boolean>>,
    ) {
        const items = this.getItem(entity, matchOptions, searchOptions);
        items.forEach(itemData => {
            const { item, location, slot } = itemData;
            switch (location) {
                case InventoryType.Inventory: {
                    const containerSlot = entity.getComponent("inventory")?.container.getSlot(slot);
                    if (!containerSlot) return;
                    containerSlot.lockMode = lockMode;
                    return;
                }
                case InventoryType.Equipment: {
                    const equipmentSlot = EquipmentSlots[slot];
                    if (!equipmentSlot) return;
                    const containerSlot = entity.getComponent("equippable")?.getEquipmentSlot(equipmentSlot);
                    if (!containerSlot) return;
                    containerSlot.lockMode = lockMode;
                    return;
                }
                case InventoryType.Cursor: {
                    return;
                }
                case InventoryType.EnderChest: {
                    const containerSlot = entity.getComponent("ender_inventory")?.container.getSlot(slot);
                    if (!containerSlot) return;
                    containerSlot.lockMode = lockMode;
                    return;
                }
            }
        });
    }

    // #endregion
    // #region - 物品实体

    /** 在特定位置生成物品实体。
     * @param clearVelocity 是否清除物品实体生成时的向量，若不清除则物品实体会随机存在一个向量。默认值：`false`。
     */
    static addEntity(
        location: minecraft.Vector3,
        itemId: string,
        options: ItemOptions = {},
        clearVelocity: boolean = false,
        dimension?: string | minecraft.Dimension,
    ) {
        return this.generate(itemId, options).map(itemStack => {
            const item = DimensionUtils.getDefault(dimension).spawnItem(itemStack, location);
            if (clearVelocity) item.clearVelocity();
            return item;
        });
    }

    /** 获取物品实体。 */
    static getEntity(matchOptions?: ItemMatchOptions, dimension?: string | minecraft.Dimension) {
        const allItems = DimensionUtils.getDefault(dimension).getEntities({ type: "minecraft:item" });

        if (matchOptions)
            return allItems.filter(item => {
                const itemStack = item.getComponent("item")?.itemStack;
                if (!itemStack) return false;
                return this.match(itemStack, matchOptions);
            });
        return allItems;
    }

    /** 清除物品实体。 */
    static removeEntity(matchOptions?: ItemMatchOptions, dimension?: string | minecraft.Dimension) {
        this.getEntity(matchOptions, dimension).forEach(item => item.remove());
    }

    // #endregion
    // #region - 附魔

    /** 尝试为物品添加附魔，无法添加的附魔将不会添加。 */
    static addEnchantment(item: minecraft.ItemStack, enchantment: EnchantmentInfo) {
        // 如果附魔等级为小于等于 0 级，终止运行
        const { id, level = 1 } = enchantment;
        if (level <= 0) return item;
        // 如果无法附魔，终止运行
        const comp = item.getComponent("minecraft:enchantable");
        if (!comp) return item;
        // 如果附魔不能添加，终止运行
        const enchantmentData: minecraft.Enchantment = { type: new minecraft.EnchantmentType(id), level: level };
        if (!comp.canAddEnchantment(enchantmentData)) return item;
        // 添加附魔
        comp.addEnchantment(enchantmentData);
        return item;
    }

    /** 获取物品的附魔信息。
     * @returns 若物品无法附魔，返回 undefined。
     */
    static getEnchantment(item: minecraft.ItemStack): EnchantmentInfo[] | undefined {
        const comp = item.getComponent("minecraft:enchantable");
        if (!comp) return void 0;
        return comp.getEnchantments().flatMap(enchantment => ({ id: enchantment.type.id, level: enchantment.level }));
    }

    // #endregion
}
