// *-*-*-*-*-*-* 起床战争玩家 *-*-*-*-*-*-*
// 保存起床战争的玩家数据及相关方法。

import * as minecraft from "@minecraft/server";
import * as lib from "../lib";
import * as data from "../data";
import type { KillStyle } from "./features/killStyle";
import { ShopCategory, type DeathType } from "./common";
import type { BedwarsTeam } from "./team";
import type { BedwarsGame } from "./game";

/** 设置玩家死亡时传入的数据。 */
interface SetDeadData {
    /** 玩家死亡类型。 */
    deathType?: minecraft.EntityDamageCause;

    /** 击杀者。 */
    killer?: minecraft.Entity;

    /** 是否显示击杀消息。 */
    showMessage?: boolean;
}

/** 表达玩家此时的的特殊能力。 */
export interface BedwarsPlayerAbility {
    /** 能够免疫陷阱。当该能力启用时，玩家将能够免疫陷阱。 */
    canImmuneTrap: boolean;

    /** 能够快速搭桥。当该能力启用时，会在放置该方块的方向上再依次放置 5 个新的方块。 */
    canBridge: boolean;
}

/** 代表一个起床战争玩家。 */
export class BedwarsPlayer {
    constructor(game: BedwarsGame, player: minecraft.Player, team?: BedwarsTeam) {
        this.game = game;
        this.player = player;
        if (team) this.team = team;

        this.killStyle = game.killStyleManager.get(player);
    }

    // #region - 基础属性

    /** 本局起床战争游戏。 */
    readonly game: BedwarsGame;

    /** 该玩家数据所属的队伍。当玩家为旁观者时为`undefined`。 */
    readonly team?: BedwarsTeam;

    /** 该玩家数据所对应的玩家。 */
    readonly player: minecraft.Player;

    /** 玩家是否为旁观者。 */
    isSpectator = false;

    /** 游戏 ID，标识该玩家处在哪一局游戏中，如果玩家在前面的游戏中，可以通过退出重进检查防止玩家信息出现错误 */
    gameId = 0;

    /** 该玩家此时所有的特殊能力。 */
    readonly ablilities: BedwarsPlayerAbility = {
        canImmuneTrap: false,
        canBridge: false,
    };

    // #endregion
    // #region - 受伤判定

    /** 上一个攻击该玩家的玩家。 */
    lastAttacker: minecraft.Player | undefined = undefined;

    /** 该玩家自上一次被攻击的计时，单位：秒。 */
    timeSinceLastAttack = 10;

    /** 设置自己被其他玩家攻击，同时移除玩家的隐身状态。 */
    beAttacked(attacker: minecraft.Player) {
        this.lastAttacker = attacker;
        this.timeSinceLastAttack = 0;
        this.removeInvisibilityEffect();

        // 启动玩家被攻击计时器，当被攻击超过 10 秒后重置状态
        lib.gameSystem.subscribeTimeline(`${this.player.id}BeAttackedTimer`, () => {
            this.timeSinceLastAttack++;
            if (this.timeSinceLastAttack >= 10) {
                this.lastAttacker = void 0;
                return false;
            }
        });
    }

    /** 尝试移除玩家的隐身状态，返回是否成功移除。 */
    removeInvisibilityEffect(): boolean {
        if (!this.player.getProperty("bedwars:is_invisible")) return false;
        this.player.triggerEvent("show_armor");
        this.player.sendMessage({ translate: "message.beHitWhenInvisibility" });
        return true;
    }

    // #endregion
    // #region - 死亡与淘汰判定

    /** 该玩家是否已死亡。 */
    isDead: boolean = false;

    /** 玩家在 Minecraft 意义上的死亡状态的持续时间，在死亡后会自动设为 0 秒，单位：秒。 */
    keepDeathTime: number = -1;

    /** 玩家是否被淘汰。 */
    isEliminated: boolean = false;

    /** 死亡类型，可供其他玩家（尤其是击杀者）数据获取该玩家的死亡类型，以显示特别内容。 */
    deathType?: DeathType;

    /** 设置玩家为已死亡，同时检查床的存在性，如果没有床则设为已淘汰。 */
    setDead(data: SetDeadData) {
        // 执行所有物品的死亡事件
        this.game.itemManager.getItems().forEach(item => {
            const diedComponent = item.itemDefinition.components.playerDied;
            if (!diedComponent) return;
            diedComponent(this, item);
        });
    }

    /** 设置玩家为已淘汰。 */
    setEliminated() {}

    /** 对其他玩家广播自己的死讯。 */
    broadcastDeathMessage() {}

    /** 给予击杀自己的玩家奖励。 */
    giveKillerBonus() {}

    // #endregion
    // #region - 重生判定

    /** 重生倒计时，玩家在死亡后需要多久才能重生，为 0 时触发重生函数，为负数时则代表该玩家不能重生，单位：秒 */
    respawnTime = 0;

    /** 重生该玩家。 */
    respawn() {
        // 执行所有物品的重生事件
        this.game.itemManager.getItems().forEach(item => {
            const respawnComponent = item.itemDefinition.components.playerRespawned;
            if (!respawnComponent) return;
            respawnComponent(this, item);
        });
    }

    // #endregion
    // #region - 击杀判定

    /** 该玩家使用的击杀样式信息。 */
    killStyle: KillStyle;

    /** 玩家的击杀数。 */
    killCount = 0;

    /** 玩家的最终击杀数。 */
    finalKillCount = 0;

    /** 玩家的破坏床数。 */
    destroyBedCount = 0;

    // #endregion
    // #region - 物品锁定

    /** 是否锁定了所有物品。 */
    itemLocked = false;

    /** 锁定玩家物品栏的全部物品。 */
    lockAllItems() {
        if (this.itemLocked || !this.player.isValid) return;
        lib.ItemUtils.lockItem(
            this.player,
            minecraft.ItemLockMode.inventory,
            {},
            { inventory: true, equipment: false, cursorInventory: false },
        );
        this.itemLocked = true;
    }

    /** 解锁玩家物品栏的全部物品。 */
    unlockAllItems() {
        if (!this.itemLocked || !this.player.isValid) return;

        const container = this.player.getComponent("inventory")?.container!;
        lib.ItemUtils.getItem(
            this.player,
            { itemLock: minecraft.ItemLockMode.inventory },
            { inventory: true, cursorInventory: false, equipment: false },
        ).forEach(itemData => {
            const { item, slot } = itemData;
            const containerSlot = container.getSlot(slot);
            containerSlot.lockMode = this.game.itemManager.isAlwaysLockedItem(item.typeId)
                ? minecraft.ItemLockMode.inventory
                : minecraft.ItemLockMode.none;
        });
        this.itemLocked = false;
    }

    // #endregion
    // #region - 其他

    /** 正在使用的交易类别。 */
    category: ShopCategory = ShopCategory.QuickBuy;

    // #endregion
}
