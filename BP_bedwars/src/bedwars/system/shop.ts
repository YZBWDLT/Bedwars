// *-*-*-*-*-*-* 起床战争商店 *-*-*-*-*-*-*
// 定义起床战争中的商店的运行方式。
// 本文件中主要定义了商人的定义接口和商人的实际运行代码，
// 在游戏试图调取商人信息时，会运行此处的代码。

import * as minecraft from "@minecraft/server";
import * as lib from "../lib";
import { resourceItemIds, ResourceType, type ShopCategory } from "./common";
import type { BedwarsGame } from "./game";
import type { BedwarsTeam, TeamTrapDefinition, TeamUpgradeDefinition } from "./team";
import type { BedwarsPlayer } from "./player";
import type { BedwarsItem, BedwarsItemDefinition, Price } from "./item";

// #region 商人定义

/** 一个商人的基本信息。 */
export interface TraderDefinition {
    /** 商人的基本描述。 */
    description: TraderDescription;
}

/** 商人描述。 */
export interface TraderDescription {
    /** 商人的类型。
     * @remarks 这个参数也会影响商人的名称显示，系统会在语言文件中寻找`trader.(id)`的名称并对商人应用。
     */
    id: string;

    /** 商人使用的 UI 信息。 */
    ui: TraderCategoryUIDescription | TraderSingleUIDescription;
}

/** 启用目录 UI 的商人 UI 描述。 */
export interface TraderCategoryUIDescription {
    /** 是否在 UI 内启用目录。
     * - 如果启用目录，则会在物品栏 UI 顶部启用一个目录，所有物品将固定在特定位置按顺序放置。
     * - 如果禁用目录，则会将所有该商人支持的类型物品放置到同一个 UI 中，可自行分配物品放置位置。
     * @remarks 一个目录至多允许 14 个物品。放置顺序：（`C`：目录物品、`X`：无物品、`O`：商店物品）
     *
     * `C` `C` `C` `C` `C` `C` `C` `C` `C`
     *
     * `X` `O` `O` `O` `O` `O` `O` `O` `X`
     *
     * `X` `O` `O` `O` `O` `O` `O` `O` `X`
     */
    enableCategory: true;

    /** 允许的目录。
     * - 最多可指定 9 个目录，多余的目录将被忽略。
     * - 系统会自动在所有合适的物品中寻找物品并自动排序。
     */
    categories: ShopCategory[];
}

/** 禁用目录 UI 的商人 UI 描述。 */
export interface TraderSingleUIDescription {
    /** 是否在 UI 内启用目录。
     * - 如果启用目录，则会在物品栏 UI 顶部启用一个目录，所有物品将固定在特定位置按顺序放置。
     * - 如果禁用目录，则会将所有该商人支持的类型物品放置到同一个 UI 中，可自行分配物品放置位置。
     */
    enableCategory: false;

    /** 允许的目录。
     * - 键为允许的目录，值为目录占用的槽位，从`0`起计。
     */
    categories: Partial<Record<ShopCategory, number[]>>;
}

// #endregion
// #region 商人

/** 代表游戏内的一个商人。 */
export class Trader {
    constructor(
        game: BedwarsGame,
        team: BedwarsTeam,
        definition: TraderDefinition,
        location: minecraft.Vector3,
        rotation: number,
        skinId?: number,
    ) {
        this.game = game;
        this.team = team;
        this.definition = definition;
        this.entity = lib.EntityUtils.add("bedwars:trader", location, "overworld", { initialRotation: rotation });
        this.location = location;

        // [TODO Later] 需要在语言文件添加商人名称
        this.nameTag = lib.TextDisplayUtils.addEntity({ translate: `trader.${definition.description.id}` }, this.entity);

        if (skinId === undefined) {
            this.skinId = lib.JSUtils.number.randomInt(0, 30);
        } else this.skinId = skinId;

        this.entity.triggerEvent(`skin_${this.skinId}`);
    }

    /** 本局起床战争游戏。 */
    readonly game: BedwarsGame;

    /** 该商人所属的队伍。 */
    readonly team: BedwarsTeam;

    /** 该商人的基本定义。 */
    readonly definition: TraderDefinition;

    /** 该商人使用的实体。 */
    readonly entity: minecraft.Entity;

    /** 该商人所处的位置。 */
    readonly location: minecraft.Vector3;

    /** 该商人所绑定的文本图元，作为商人的名称。 */
    readonly nameTag: minecraft.TextPrimitive;

    /** 该商人正与哪位玩家交易。若不存在则为`undefined`。不允许第二位玩家与同一名商人交易。 */
    isTradingWith: BedwarsPlayer | undefined;

    /** 该商人的皮肤 ID。 */
    readonly skinId: number;

    // #region - 重置物品栏

    // 在这里进行商店的物品栏渲染。

    /** 所有的商店物品。 */
    private shopitems: Map<string, BedwarsItem> = new Map();

    /** 重新设置商人的物品栏。 */
    renderInventory() {
        // [TODO]
        // 如果该商人启用了目录，则重置时需要跟随 BedwarsPlayer.category 重置物品栏。
        // 如果该商人启用了目录，但这个商人没有玩家正在使用的目录，则重置时默认使用第一个目录。
        // 如果该商人没有启用目录，则直接重置即可。
        // 顺带一提，BedwarsPlayer 我打了两个新的 @deprecated，你帮我一并处理掉。
    }

    /** 渲染带有目录的商人物品栏。 */
    private renderCategoryInventory() {}

    // #endregion
    // #region - 交易状态

    /** 设置此商人为正在交易。 */
    startTrading() {
        // P.S. 不通过此函数设置 isTradingWith 参数，而是通过 TraderManager.subscribeTradeEvent 处理问题
        // 执行到此函数时，已能确保脱离受限状态

        this.renderInventory();

        // [TODO]
        // 记得把商人传送到地底，让商人变得不可见且无法交互。
        // 并且，需要重新在地表生成一个新的，并且皮肤和旋转角度等和本商人完全一致的商人

        lib.gameSystem.subscribeEvent(`${this.entity.id}ItemChangeEvent`, lib.customEvents.entityContainerItemChange, event => {
            // [TODO]
            // 在这里监听玩家对商人物品栏的操作
            // 一旦监听到玩家对商人物品栏有操作，需要检查玩家购买的是什么物品，
            // 并且立刻移除玩家所有的商店物品、移除所有的商店物品掉落物。
        });

        // [TODO Later] 有待实测是否适用于玩家退出或死亡等情况
        lib.gameSystem.subscribeEvent(`${this.entity.id}FinishedTrading`, minecraft.world.afterEvents.entityContainerClosed, event => {
            // 如果关闭的不是此实体的容器，直接终止
            if (event.entity.id !== this.entity.id) return;

            // 解除交易玩家的物品锁定
            this.isTradingWith?.unlockAllItems();

            // 否则，取消订阅事件并直接删除此实体
            this.game.traderManager.remove(this.entity);
            lib.gameSystem.unsubscribeEvent(`${this.entity.id}ItemChangeEvent`);
            return false;
        });
    }

    // #endregion
    // #region - 购买物品

    /** 尝试购买物品。 */
    private tryPurchase(item: BedwarsItemDefinition | TeamUpgradeDefinition | TeamTrapDefinition) {}

    /** 判断玩家现有的资源能否购买得起特定价格的物品。 */
    private isResourceEnough(playerData: BedwarsPlayer, price: Price): boolean {
        const amount = price.amount ?? 1;
        if (price.resource === ResourceType.Level) return playerData.player.level >= amount;

        const itemId = resourceItemIds[price.resource];
        if (!itemId) return false;
        return (
            lib.ItemUtils.getItemAmount(
                playerData.player,
                { includeTypeId: [itemId] },
                { [lib.InventoryType.Inventory]: true, [lib.InventoryType.Equipment]: false, [lib.InventoryType.Cursor]: false },
            ) >= amount
        );
    }

    /** 扣除玩家购买物品所需的资源。 */
    private removeResource(playerData: BedwarsPlayer, price: Price) {
        const amount = price.amount ?? 1;
        if (price.resource === ResourceType.Level) {
            playerData.player.addLevels(-amount);
            return;
        }

        const itemId = resourceItemIds[price.resource];
        if (!itemId) return;
        lib.ItemUtils.removeItem(playerData.player, { includeTypeId: [itemId] }, {}, amount);
    }

    // #endregion
}

// #endregion
// #region 商人管理器

/** 代表一个商人管理器。 */
export class TraderManager {
    constructor(game: BedwarsGame) {
        this.game = game;
    }

    /** 本局起床战争游戏。 */
    readonly game: BedwarsGame;

    /** 游戏内的全部商人。 */
    readonly traders: Map<string, Trader> = new Map();

    /** 为一个队伍新增商人。
     * @param location 商人位置，需填写所在地图方块坐标，系统会自动对其居中。
     */
    add(team: BedwarsTeam, definition: TraderDefinition, location: minecraft.Vector3, rotation: number, skinId?: number): Trader {
        const trader = new Trader(this.game, team, definition, lib.Vector3Utils.center(location), rotation, skinId);
        this.traders.set(trader.entity.id, trader);
        this.subscribeTradeEvent(trader);
        return trader;
    }

    /** 获取一名商人。 */
    get(entity: minecraft.Entity): Trader | undefined {
        return this.traders.get(entity.id);
    }

    /** 移除一名商人。 */
    remove(entity: minecraft.Entity) {
        this.traders.delete(entity.id);
        entity.remove();
    }

    /** 为一名商人监听玩家是否与其交互。 */
    private subscribeTradeEvent(trader: Trader) {
        lib.gameSystem.subscribeEvent(
            `${trader.entity.id}WaitingTrade`,
            minecraft.world.beforeEvents.playerInteractWithEntity,
            event => {
                // 如果交互的不是这个商人，终止运行
                const { target, player } = event;
                const traderEntity = trader.entity;
                if (target.id !== traderEntity.id) return;

                // 如果与商人交易的玩家是棍母，啊不，旁观者，则阻止事件并终止运行
                const playerData = this.game.getBedwarsPlayer(player);
                if (!playerData.team) {
                    event.cancel = true;
                    return;
                }

                // 如果商人已不存在，则直接彻底终止
                if (!traderEntity.isValid) return false;

                // 如果商人正处于交互状态，则直接阻止事件并彻底终止
                if (trader.isTradingWith) {
                    event.cancel = true;
                    return false;
                }

                // 否则，设置商人为交互状态，并彻底终止此事件
                trader.isTradingWith = playerData;
                minecraft.system.run(() => {
                    trader.startTrading();
                });
                return false;
            },
        );
    }
}

// #endregion
