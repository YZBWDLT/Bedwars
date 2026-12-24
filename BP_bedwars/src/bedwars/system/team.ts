// *-*-*-*-*-*-* 队伍 *-*-*-*-*-*-*
// 保存起床战争的队伍数据及相关方法。

import * as minecraft from "@minecraft/server";
import * as lib from "../lib";
import { ModeType, ResourceType, TeamType } from "./common";
import type { StructureLoadData } from "./map";
import type { BedwarsGame } from "./game";
import { ResourceSpawner } from "./resource";
import type { BedwarsPlayer } from "./player";
import type { Price } from "./item";
import { teamUpgrades } from "../registry/teamUpgrade";

// #region 队伍

/** 表达队伍的数据。 */
export interface TeamData {
    /** 定义该队伍的 ID。 */
    readonly id: TeamType;

    /** 定义床脚的位置。 */
    readonly bedLocation: minecraft.Vector3;

    /** 定义床的旋转。 */
    readonly bedRotation?: minecraft.StructureRotation;

    /** 定义该队伍的资源点的位置，若为分散式生成资源应选取中心点。 */
    readonly resourceLocation: minecraft.Vector3;

    /** 定义该队伍的重生点的位置，若玩家能够重生则重生到此位置上。 */
    readonly spawnpointLocation: minecraft.Vector3;

    /** 定义该队伍的箱子的位置，在该队伍未淘汰时禁止其他队伍的玩家打开。 */
    readonly chestLocation: minecraft.Vector3;

    /** 定义该队伍的岛屿加载信息。 */
    readonly island: StructureLoadData;

    /** 定义该队伍的旗帜位置起始点，若不指定则不更换旗帜的颜色。 */
    readonly flagFrom?: minecraft.Vector3;

    /** 定义该队伍的旗帜位置终止点，若不指定则不更换旗帜的颜色。 */
    readonly flagTo?: minecraft.Vector3;

    /** 定义该队伍的商人信息。 */
    readonly trader: TraderData[];
}

/** 每个队伍的商人信息。 */
export interface TraderData {
    /** 商人位置。 */
    location: minecraft.Vector3;

    /** 商人旋转角度，为 0°~360°。 */
    rotation: number;

    /** 商人类型。需指定为商人定义中的 ID。 */
    type: string;

    /** 皮肤 ID，若未指定则随机指定皮肤。默认值：`0`~`30`间的随机值。 */
    skin?: number;

    /** 当玩家过于接近商人后，将玩家传送到何处。若未指定则不做任何操作。 */
    teleportNearbyPlayerLocation?: minecraft.Vector3;
}

/** 代表起床战争中的一支队伍。 */
export class BedwarsTeam {
    constructor(game: BedwarsGame, teamDefinition: TeamData) {
        this.game = game;
        this.teamDefinition = teamDefinition;
        this.id = teamDefinition.id;
        this.bedLocation = teamDefinition.bedLocation;
        this.bedRotation = teamDefinition.bedRotation ?? minecraft.StructureRotation.None;
        this.spawnpoint = teamDefinition.spawnpointLocation;
        this.chestLocation = teamDefinition.chestLocation;

        this.ironSpawner = new ResourceSpawner(game, ResourceType.Iron, teamDefinition.resourceLocation, {
            team: this,
            initialSpawnCountdown: game.settings.resource.ironInterval,
        });
        this.goldSpawner = new ResourceSpawner(game, ResourceType.Gold, teamDefinition.resourceLocation, {
            team: this,
            initialSpawnCountdown: game.settings.resource.goldInterval,
        });
        this.emeraldSpawner = new ResourceSpawner(game, ResourceType.Emerald, teamDefinition.resourceLocation, {
            team: this,
            initialSpawnCountdown: game.settings.resource.emeraldInterval,
            enabled: false,
        });

        // 为队伍添加团队升级
        // [TODO Later] 目前加入的是所有团队升级，未来会进一步限制
        this.teamUpgrades = Object.values(teamUpgrades).map(teamUpgrade => new TeamUpgrade(game, this, teamUpgrade));
    }

    /** 本局起床战争游戏。 */
    readonly game: BedwarsGame;

    /** 队伍的定义数据。 */
    readonly teamDefinition: TeamData;

    /** 队伍的 ID。 */
    readonly id: TeamType;

    /** 队伍是否有效，若开局未分配到任何玩家的队伍将被视为无效队伍，没有床、商人，也不会生成资源。 */
    isValid: boolean = true;

    // #endregion
    // #region - 队伍名称

    getTeamNameWithColor(): minecraft.RawMessage {
        return { translate: `team.${this.id}` };
    }

    /** 获取本队的队伍颜色代码。 */
    getTeamColor(): string {
        // [TODO] 之后换成 RawMessage
        return {
            [TeamType.Red]: "§c",
            [TeamType.Blue]: "§9",
            [TeamType.Yellow]: "§e",
            [TeamType.Green]: "§a",
            [TeamType.White]: "§f",
            [TeamType.Cyan]: "§3",
            [TeamType.Pink]: "§d",
            [TeamType.Gray]: "§7",
            [TeamType.Orange]: "§6",
            [TeamType.Brown]: "§n",
            [TeamType.Purple]: "§5",
        }[this.id];
    }

    /** 获取本队的队伍名称。 */
    getTeamName(): string {
        // [TODO] 之后换成 RawMessage
        return {
            [TeamType.Red]: "红",
            [TeamType.Blue]: "蓝",
            [TeamType.Yellow]: "黄",
            [TeamType.Green]: "绿",
            [TeamType.White]: "白",
            [TeamType.Cyan]: "青",
            [TeamType.Pink]: "粉",
            [TeamType.Gray]: "灰",
            [TeamType.Orange]: "橙",
            [TeamType.Brown]: "棕",
            [TeamType.Purple]: "紫",
        }[this.id];
    }

    // #region - 玩家重生

    /** 床的位置。 */
    readonly bedLocation: minecraft.Vector3;

    /** 床的旋转。 */
    readonly bedRotation: minecraft.StructureRotation;

    /** 队伍的重生点，该队伍中的玩家将重生于此。 */
    readonly spawnpoint: minecraft.Vector3;

    /** 床是否仍然存在。 */
    bedIsExist: boolean = true;

    /** 队伍是否已经被淘汰。 */
    isEliminated: boolean = false;

    // #endregion
    // #region - 箱子

    readonly chestLocation: minecraft.Vector3;

    /** 检查玩家是否能够打开箱子。如果这个箱子归属于未淘汰的队伍，则不能打开。 */
    static canOpenChest(opener: minecraft.Player, openedChest: minecraft.Block): boolean {
        return true;
    }

    // #endregion
    // #region - 资源生成

    /** 铁锭资源生成点。 */
    readonly ironSpawner: ResourceSpawner;

    /** 金锭资源生成点。 */
    readonly goldSpawner: ResourceSpawner;

    /** 绿宝石资源生成点。 */
    readonly emeraldSpawner: ResourceSpawner;

    // #endregion
    // #region - 团队升级与陷阱

    /** 该队伍的所有团队升级。 */
    readonly teamUpgrades: TeamUpgrade[];

    /** 获取队伍的团队升级。 */
    getTeamUpgrade(id: string) {
        return this.teamUpgrades.find(teamUpgrade => teamUpgrade.id === id);
    }

    /** 该队伍当前拥有的陷阱。 */
    traps: TeamTrap[] = [];

    /** 陷阱冷却，在冷却期间无法触发陷阱。 */
    trapCooldown: number = 0;

    /** 为队伍添加一个陷阱队列。
     * @remarks 当陷阱数目多于 3 个时，会无法继续添加。
     * @returns 返回是否成功添加。
     */
    addTrap(definition: TeamTrapDefinition): boolean {
        if (this.traps.length >= 3) return false;
        this.traps.push(new TeamTrap(this.game, this, definition));
        this.runTrapTrigger();
        return true;
    }

    /** 运行陷阱。 */
    private runTrapTrigger() {
        lib.gameSystem.subscribeTimeline(
            `${this.id}TeamTrap`,
            () => {
                // 当该队伍正处于陷阱冷却中时，进行冷却
                if (this.trapCooldown > 0) {
                    this.trapCooldown--;
                    return;
                }

                // 如果该队伍不再存在陷阱，则终止运行
                // P.S. 这一步放在冷却后面，防止触发最后一个陷阱不冷却直接终止
                if (this.traps.length === 0) return false;

                // 检查本队周围是否有符合条件的敌人
                const enemy = this.game.getPlayers({ includeDeadPlayer: false, excludeTeams: [this.id] }).filter(playerData => {
                    // 敌人如果不在本队床周围，返回不符合
                    const enemyIsNearby = lib.EntityUtils.isNearby(playerData.player, this.bedLocation, 10);
                    if (!enemyIsNearby) return false;

                    // 敌人如果免疫陷阱，返回不符合
                    if (playerData.ablilities.canImmuneTrap) return false;

                    // 否则返回符合
                    return true;
                })[0];
                if (!enemy) return;

                // 如果有敌人，触发本队的第一个陷阱
                const firstTrap = this.traps.shift() as TeamTrap; // P.S. 前文已经确保陷阱有至少一个，因此这里不会是 undefined
                firstTrap.trigger(enemy);
                this.trapCooldown = 30;
            },
            20,
        );
    }

    // #endregion
    // #region - 其他

    /** 在绝杀模式下，本队生成的末影龙数量。 */
    dragonAmount: number = 1;

    // #endregion
}

// #endregion

// #region 团队升级

/** 表达团队升级的数据。 */
export interface TeamUpgradeDefinition {
    /** 团队升级描述。 */
    readonly description: TeamUpgradeDescription;

    /** 团队升级商店信息。 */
    readonly shopData: TeamUpgradeShopData;

    /** 团队升级组件。 */
    readonly components: TeamUpgradeComponents;
}

/** 团队升级描述。 */
export interface TeamUpgradeDescription {
    /** 团队升级的 ID。 */
    readonly id: string;
}

/** 团队升级单个等级的数据。 */
export interface TeamUpgradeTierData {
    /** 该等级的价格。 */
    readonly price: Price;

    /** 单挑模式下的价格，若不指定则使用`price`。 */
    readonly priceInSolo?: Price;

    /** 该等级在商店中显示的物品 ID，若不指定则使用`TeamUpgradeShopData.iconId`。 */
    readonly iconId?: string;

    /** 该等级在商店中的简短描述。
     * @remarks
     * - 描述格式为【`tier`级：`tierDescription`, `price`】，例如【2 级：保护 II，10 钻石】
     */
    readonly tierDescription?: minecraft.RawMessage[];

    /** 该等级在商店中显示的物品数量，默认值为该等级的序号。 */
    readonly amount?: number;
}

/** 团队升级在商店内的信息。 */
export interface TeamUpgradeShopData {
    /** 默认的商店物品 ID。 */
    readonly iconId: string;

    /** 物品在商店内的简介，通过 lore 显示到商店物品上。 */
    readonly description: minecraft.RawMessage[];

    /** 各等级的数据。 */
    readonly tiers: TeamUpgradeTierData[];

    /** 在何模式下禁用。 */
    disabledMode?: Partial<Record<ModeType, boolean>>;

    /** 当成功购买后执行的函数。 */
    readonly onPurchased?: (purchaser: BedwarsPlayer, game: BedwarsGame) => void;
}

/** 团队升级组件。 */
export interface TeamUpgradeComponents {
    /** 添加药效组件，团队升级会添加的药效信息。 */
    readonly applyEffect?: (teamUpgrade: TeamUpgrade) => {
        /** 施加的药效 ID。 */ effectId: string;
        /** 施加的药效强度。默认值为`0`。 */ amplifier?: number;
        /** 玩家距离重生点多远时才施加药效。默认值为`若不指定则任意远`。 */ range?: number;
    };

    /** 添加附魔组件，在玩家购买物品、重生、或该团队升级得到升级时会执行此函数附魔玩家身上的所有可附魔装备。 */
    readonly applyEnchantments?: (TeamUpgrade: TeamUpgrade) => minecraft.Enchantment;

    /** 升级组件。升级时执行一次此函数。 */
    readonly upgrade?: (TeamUpgrade: TeamUpgrade) => void;
}

/** 代表一项团队升级。 */
export class TeamUpgrade {
    constructor(game: BedwarsGame, team: BedwarsTeam, definition: TeamUpgradeDefinition) {
        this.game = game;
        this.team = team;
        this.definition = definition;
        this.highestTier = definition.shopData.tiers.length;
        this.id = definition.description.id;
    }

    /** 本局起床战争游戏。 */
    readonly game: BedwarsGame;

    /** 该团队升级所归属的队伍。 */
    readonly team: BedwarsTeam;

    /** 该团队升级的定义。 */
    readonly definition: TeamUpgradeDefinition;

    /** 该团队升级的 ID。 */
    readonly id: string;

    // #region - 升级

    /** 该团队升级的最高等级。 */
    readonly highestTier: number;

    /** 当前的团队升级等级。 */
    currentTier: number = 0;

    /** 为团队升级添加 1 级。 */
    upgrade() {
        // 已经达到最高等级时，不再继续升级
        if (this.currentTier >= this.highestTier) return;

        this.currentTier++;

        // 应用附魔效果
        const enchantment = this.definition.components.applyEnchantments?.(this);
        if (enchantment) this.applyEnchantmentToTeam(enchantment);

        // 启动药效时间线
        if (this.definition.components.applyEffect) this.runApplyEffectTimeline();

        // 执行升级组件
        this.definition.components.upgrade?.(this);
    }

    /** 将团队升级直接设定到特定的等级。
     * @remarks 如果是从低升到高，则会调用`upgrade`方法一级一级地升上去。
     * @remarks 如果是从高降到低，则会直接设置。
     */
    setTier(tier: number) {
        const targetTier = lib.JSUtils.number.clamp(tier, 0, this.highestTier);
        if (targetTier === this.currentTier) return;

        // 如果是从低升到高，则逐级升级
        while (this.currentTier < targetTier) this.upgrade();

        // 如果是从高降到低，则直接设置等级
        if (targetTier < this.currentTier) {
            this.currentTier = targetTier;
            if (this.currentTier <= 0) lib.gameSystem.unsubscribeTimeline(`${this.id}ApplyEffect`);
        }
    }

    // #region - 组件实现

    /** 为队伍内的所有玩家应用附魔效果。 */
    private applyEnchantmentToTeam(enchantment: minecraft.Enchantment) {
        const equipments = [
            minecraft.EquipmentSlot.Head,
            minecraft.EquipmentSlot.Chest,
            minecraft.EquipmentSlot.Legs,
            minecraft.EquipmentSlot.Feet,
            minecraft.EquipmentSlot.Offhand,
        ];

        this.game.getPlayers({ includeTeams: [this.team.id] }).forEach(playerData => {
            const player = playerData.player;

            // 处理物品栏内的物品
            const container = player.getComponent("inventory")?.container;
            lib.ItemUtils.getItem(player, {}, { inventory: true, equipment: false, cursorInventory: false }).forEach(
                ({ item, slot }) => {
                    const enchantedItem = this.getEnchantedItem(item, enchantment);
                    if (!enchantedItem) return;
                    container?.getSlot(slot).setItem(enchantedItem);
                },
            );

            // 处理装备栏内的物品
            const equippable = player.getComponent("minecraft:equippable");
            if (!equippable) return;
            equipments.forEach(equipmentSlot => {
                const itemStack = equippable.getEquipment(equipmentSlot);
                if (!itemStack) return;
                const enchantedItem = this.getEnchantedItem(itemStack, enchantment);
                if (enchantedItem) equippable.setEquipment(equipmentSlot, enchantedItem);
            });
        });
    }

    /** 获取添加或更新指定附魔后的物品副本。如果物品无需改动，则返回`undefined`。 */
    private getEnchantedItem(itemStack: minecraft.ItemStack, enchantment: minecraft.Enchantment) {
        const clone = itemStack.clone();
        const enchantable = clone.getComponent("minecraft:enchantable");
        if (!enchantable) return;

        const existingEnchantment = enchantable.getEnchantment(enchantment.type);
        if (existingEnchantment && existingEnchantment.level >= enchantment.level) return;

        try {
            if (existingEnchantment) enchantable.removeEnchantment(enchantment.type);
            if (!enchantable.canAddEnchantment(enchantment)) return;
            enchantable.addEnchantment(enchantment);
        } catch {
            return;
        }
        return clone;
    }

    /** 启动药效时间线。 */
    private runApplyEffectTimeline() {
        lib.gameSystem.subscribeTimeline(
            `${this.id}ApplyEffect`,
            () => {
                // 如果已经不再拥有该团队升级，则终止时间线
                const effect = this.definition.components.applyEffect?.(this);
                if (!effect || this.currentTier <= 0) return false;

                const { effectId, amplifier = 0, range } = effect;
                this.game
                    .getPlayers({ includeTeams: [this.team.id], includeDeadPlayer: false })
                    .filter(playerData => {
                        if (range === undefined) return true;
                        return lib.Vector3Utils.distance(playerData.player.location, this.team.spawnpoint) <= range;
                    })
                    .forEach(playerData => {
                        playerData.player.addEffect(effectId, 60, { amplifier });
                    });
            },
            20,
        );
    }

    // #endregion
}

// #endregion
// #region 陷阱

/** 表达陷阱的数据。 */
export interface TeamTrapDefinition {
    /** 陷阱描述。 */
    readonly description: TeamTrapDescription;

    /** 陷阱商店信息。 */
    readonly shopData: TeamTrapShopData;

    /** 陷阱组件。 */
    readonly components: TeamTrapComponents;
}

/** 陷阱描述。 */
export interface TeamTrapDescription {
    /** 陷阱的 ID。 */
    readonly id: string;
}

/** 陷阱在商店内的信息。 */
export interface TeamTrapShopData {
    /** 物品所对应的商店物品 ID。 */
    readonly iconId: string | string[];

    /** 物品在商店内的简介，通过 lore 显示到商店物品上。 */
    readonly description: minecraft.RawMessage[];

    /** 在何模式下禁用。 */
    disabledMode?: Partial<Record<ModeType, boolean>>;

    /** 当成功购买后执行的函数。 */
    readonly onPurchased?: (purchaser: BedwarsPlayer, game: BedwarsGame) => void;
}

/** 陷阱组件。 */
export interface TeamTrapComponents {
    /** 敌人进家组件，当敌人进入到家附近时执行的命令。 */
    onEnemyEntered?: (enemy: BedwarsPlayer, trap: TeamTrap) => void;
}

/** 代表一个团队陷阱。 */
export class TeamTrap {
    constructor(game: BedwarsGame, team: BedwarsTeam, definition: TeamTrapDefinition) {
        this.game = game;
        this.team = team;
        this.definition = definition;
        this.id = definition.description.id;
    }

    /** 本局起床战争游戏。 */
    readonly game: BedwarsGame;

    /** 该团队陷阱所归属的队伍。 */
    readonly team: BedwarsTeam;

    /** 该团队陷阱的定义。 */
    readonly definition: TeamTrapDefinition;

    /** 该团队陷阱的 ID。 */
    readonly id: string;

    // #region - 陷阱触发

    /** 触发陷阱。 */
    trigger(enemy: BedwarsPlayer) {
        this.definition.components.onEnemyEntered?.(enemy, this);
    }

    // #endregion
}

// #endregion
