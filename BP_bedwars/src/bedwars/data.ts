// *-*-*-*-*-*-* 起床战争数据 *-*-*-*-*-*-*
// 此处仅记录纯数据，不带有任何功能

// ===== 模块导入 =====

import * as lib from "./lib";
import { ItemShopCategory } from "./system/common";

// ===== enum 定义 =====

/** 所有起床战争模式 */
export const BedwarsModeType = {
    /** 经典模式 */ Classic: "classic",
    /** 夺点模式 */ Capture: "capture",
    /** 经验模式 */ Experience: "experience",
    /** 疾速模式 */ Rush: "rush",
} as const;

/** 所有起床战争模式的联合类型 */
export type BedwarsModeType = (typeof BedwarsModeType)[keyof typeof BedwarsModeType];

/** 资源类型 */
export const BedwarsResourceType = {
    Iron: "iron",
    Gold: "gold",
    Diamond: "diamond",
    Emerald: "emerald",
    Level: "level",
} as const;

/** 资源类型的联合类型 */
export type BedwarsResourceType = (typeof BedwarsResourceType)[keyof typeof BedwarsResourceType];

/** 资源数据 */
export interface ResourceData {
    /** 资源类型 */
    type: BedwarsResourceType;
    /** 物品 ID */
    typeId: string;
    /** 资源名称 */
    name: string;
    /** 显示颜色 */
    color: string;
}

/** 获取资源数据
 * @param resourceType 资源类型
 */
export function resourceData(resourceType: BedwarsResourceType): ResourceData {
    switch (resourceType) {
        case BedwarsResourceType.Iron:
            return { type: BedwarsResourceType.Iron, typeId: "bedwars:iron_ingot", name: "铁锭", color: "§f" };
        case BedwarsResourceType.Gold:
            return { type: BedwarsResourceType.Gold, typeId: "bedwars:gold_ingot", name: "金锭", color: "§6" };
        case BedwarsResourceType.Diamond:
            return { type: BedwarsResourceType.Diamond, typeId: "bedwars:diamond", name: "钻石", color: "§b" };
        case BedwarsResourceType.Emerald:
            return { type: BedwarsResourceType.Emerald, typeId: "bedwars:emerald", name: "绿宝石", color: "§2" };
        case BedwarsResourceType.Level:
            return { type: BedwarsResourceType.Level, typeId: "", name: "经验", color: "§a" };
        default:
            return { type: "" as BedwarsResourceType, typeId: "", name: "", color: "§r" };
    }
}

/** 所有团队升级 */
export const BedwarsTeamUpgradeType = {
    SharpenedSwords: "sharpenedSwords",
    ReinforcedArmor: "reinforcedArmor",
    ManiacMiner: "maniacMiner",
    Forge: "forge",
    HealPool: "healPool",
    CushionedBoots: "cushionedBoots",
    DragonBuff: "dragonBuff",
} as const;

/** 所有团队升级的联合类型 */
export type BedwarsTeamUpgradeType = (typeof BedwarsTeamUpgradeType)[keyof typeof BedwarsTeamUpgradeType];

/** 所有陷阱 */
export const BedwarsTrapType = {
    BlindnessTrap: "blindnessTrap",
    CounterOffensiveTrap: "counterOffensiveTrap",
    RevealTrap: "revealTrap",
    MinerFatigueTrap: "minerFatigueTrap",
} as const;

/** 所有陷阱的联合类型 */
export type BedwarsTrapType = (typeof BedwarsTrapType)[keyof typeof BedwarsTrapType];

// ===== 商人数据 =====

/** 定义分类物品信息 */
export interface BedwarsCategoryItem {
    /** 物品分类物品的图标物品 */
    icon: string;
    /** 物品分类的 ID */
    category: ItemShopCategory;
}

/** 物品类商人标签物品信息 */
export const categoryItemData: Record<string, BedwarsCategoryItem> = {
    /** 快速购买 @type {BedwarsCategoryItem} */
    quickBuy: {
        icon: "bedwars:category_quick_buy",
        category: ItemShopCategory.QuickBuy,
    },
    /** 方块 @type {BedwarsCategoryItem} */
    blocks: {
        icon: "bedwars:category_blocks",
        category: ItemShopCategory.Blocks,
    },
    /** 近战 @type {BedwarsCategoryItem} */
    melee: {
        icon: "bedwars:category_melee",
        category: ItemShopCategory.Melee,
    },
    /** 盔甲 @type {BedwarsCategoryItem} */
    armor: {
        icon: "bedwars:category_armor",
        category: ItemShopCategory.Armor,
    },
    /** 工具 @type {BedwarsCategoryItem} */
    tools: {
        icon: "bedwars:category_tools",
        category: ItemShopCategory.Tools,
    },
    /** 远程 @type {BedwarsCategoryItem} */
    ranged: {
        icon: "bedwars:category_ranged",
        category: ItemShopCategory.Ranged,
    },
    /** 药水 @type {BedwarsCategoryItem} */
    potions: {
        icon: "bedwars:category_potions",
        category: ItemShopCategory.Potions,
    },
    /** 实用道具 @type {BedwarsCategoryItem} */
    utility: {
        icon: "bedwars:category_utility",
        category: ItemShopCategory.Utility,
    },
    /** 轮换物品 @type {BedwarsCategoryItem} */
    rotatingItems: {
        icon: "bedwars:category_rotating_items",
        category: ItemShopCategory.RotatingItems,
    },
};

// 商店物品基本信息
/** 商店物品启用信息 */
export interface BedwarsShopitemModeEnabledDescription {
    /** 该物品是否在经典模式启用 | 默认值：true */
    classic?: boolean;
    /** 该物品是否在夺点模式启用 | 默认值：true */
    capture?: boolean;
    /** 该物品是否在经验模式启用 | 默认值：true */
    experience?: boolean;
    /** 该物品是否在疾速模式启用 | 默认值：true */
    rush?: boolean;
}

// 物品类商店物品基本信息
/** 定义物品类商店物品信息 */
export interface BedwarsItemShopitemData {
    /** 物品类商店物品描述 */
    description: BedwarsItemShopitemDescription;
    /** 物品类商店物品组件（单物品形式可用） */
    component?: BedwarsItemShopitemComponent;
    /** 物品类商店物品组件（多物品形式可用） */
    components?: BedwarsItemShopitemComponent[];
}

/** 物品类商店物品描述 */
export interface BedwarsItemShopitemDescription {
    /** 商店物品形式 */
    format: "item" | "itemGroup";
    /** 商店物品类别 */
    category: ItemShopCategory;
    /** 物品简介，按照 lore 的形式显示到商店物品上，一个字符串代表一行 */
    description?: string[];
    /** 是否为快速购买物品，若是则在商店首页显示 */
    isQuickBuy?: boolean;
    /** 该物品在特定模式下是否启用 | 默认值：均为 true */
    modeEnabled?: BedwarsShopitemModeEnabledDescription;
    /** 该物品是否为盔甲，它是永久性装备，不会直接给予 */
    isArmor?: boolean;
    /** 该物品是否为剪刀，它是永久性装备，不会直接给予 */
    isShears?: boolean;
    /** 该物品是否为镐子，它是永久性装备，不会直接给予 */
    isPickaxe?: boolean;
    /** 该物品是否为斧头，它是永久性装备，不会直接给予 */
    isAxe?: boolean;
}

/** 物品类商店物品组件 */
export interface BedwarsItemShopitemComponent {
    /** 物品 ID，决定显示在商店内的商店物品和给予玩家的物品 */
    id: string;
    /** 物品数量，决定显示在商店内的物品数量和给予玩家的物品数量 */
    amount: number;
    /** 指定该物品的资源需求 */
    resource: BedwarsItemResourceComponent;
    /** 指定该物品的等级，多物品情况下应指定该组件，以指定显示物品的条件 */
    tier?: BedwarsItemTierComponent;
    /** 指定该物品是否要覆写默认值，不指定该组件时将默认将给予物品的 ID 设置为 bedwars:(id) */
    realItemId?: BedwarsItemRealItemIdComponent;
    /** 物品的附魔信息 */
    enchantment?: BedwarsItemEnchantmentComponent;
    /** 给予物品后的 lore 信息 */
    lore?: string[];
    /** 购买此物品后将移除哪些物品，应指定为物品 ID 的数组 */
    removeItem?: string[];
}

// 物品类商店物品组件
/** 真实 ID 组件 */
export interface BedwarsItemRealItemIdComponent {
    /** 该物品是否为原版物品，指定该参数将设置 ID 为 minecraft:(id)，指定 id 参数时会直接覆盖该参数的解析 */
    isVanilla?: boolean;
    /** 该物品是否为彩色物品，指定该参数将设置 ID 为 bedwars:(队伍颜色)_(id)，指定 id 参数时会直接覆盖该参数的解析 */
    isColored?: boolean;
    /** 指定要直接覆写为的 ID */
    id?: string;
}

/** 所需物品组件 */
export interface BedwarsItemResourceComponent {
    /** 该物品需要什么类型的资源 */
    type: BedwarsResourceType;
    /** 该物品需要多少资源 */
    amount: number;
    /** 该物品在 8 队模式下需要多少资源，若不指定则默认为 amount */
    amountInSolo?: number;
    /** 该物品在经验模式下需要多少资源，若不指定则默认为 (资源价格)*amount */
    experienceAmount?: number;
    /** 该物品在 8 队经验模式下需要多少资源，若不指定则默认为 (资源价格)*amountInSolo */
    experienceAmountInSolo?: number;
    /** 当资源使用经验购买时，资源将按照何种资源的价值（注意：不是价格）放大，若不指定则不放大 */
    amplifier?: BedwarsResourceType;
    /** 当资源使用经验购买时，资源将按照该种资源的价格的多少倍继续放大，若不指定则不放大 */
    multiplier?: number;
}

/** 物品附魔组件 */
export interface BedwarsItemEnchantmentComponent {
    /** 物品固有的附魔 */
    list?: lib.EnchantmentInfo[];
    /** （仅限非永久性物品可用）是否在玩家所在团队拥有锋利附魔升级时添加锋利附魔 */
    applySharpness?: boolean;
    /** （仅限非永久性物品可用）是否在玩家所在团队拥有缓冲靴子升级时添加摔落缓冲附魔 */
    applyFeatherFalling?: boolean;
}

/** 物品等级组件 */
export interface BedwarsItemTierComponent {
    /** 商店物品等级，对于堆叠式物品（format: itemGroup），当该玩家的对应物品升级的等级 = tier - 1 时允许购买；对于单个物品，该玩家的对应物品升级的等级 < tier 时允许购买 */
    tier: number;
    /** 显示当前等级和物品可升级提示 */
    showCurrentTier?: boolean;
    /** 物品是否会降级，同时显示降级提示 */
    loseTierUponDeath?: boolean;
}

/** 物品类商店物品基本信息 */
export const itemShopitemData: Record<string, BedwarsItemShopitemData> = {
    // ===== 方块 =====

    /** 羊毛，4 铁锭 -> 16 羊毛 @type {BedwarsItemShopitemData} */
    wool: {
        description: {
            format: "item",
            category: ItemShopCategory.Blocks,
            description: ["可用于搭桥穿越岛屿。搭出的桥的颜色会对应你的队伍颜色。"],
            isQuickBuy: true,
        },
        component: {
            id: "wool",
            amount: 16,
            resource: { type: BedwarsResourceType.Iron, amount: 4 },
            realItemId: { isColored: true },
        },
    },
    /** 硬化粘土（陶瓦），12 铁锭 -> 16 硬化粘土 @type {BedwarsItemShopitemData} */
    stainedHardenedClay: {
        description: {
            format: "item",
            category: ItemShopCategory.Blocks,
            description: ["用于保卫床的基础方块。"],
        },
        component: {
            id: "stained_hardened_clay",
            amount: 16,
            resource: { type: BedwarsResourceType.Iron, amount: 12 },
            realItemId: { isColored: true },
        },
    },
    /** 防爆玻璃，12 铁锭 -> 4 防爆玻璃 @type {BedwarsItemShopitemData} */
    blastProofGlass: {
        description: {
            format: "item",
            category: ItemShopCategory.Blocks,
            description: ["免疫爆炸。"],
        },
        component: {
            id: "blast_proof_glass",
            amount: 4,
            resource: { type: BedwarsResourceType.Iron, amount: 12 },
            realItemId: { isColored: true },
        },
    },
    /** 末地石，24 铁锭 -> 12 末地石 @type {BedwarsItemShopitemData} */
    endStone: {
        description: {
            format: "item",
            category: ItemShopCategory.Blocks,
            description: ["用于保卫床的坚固方块。"],
            isQuickBuy: true,
        },
        component: {
            id: "end_stone",
            amount: 12,
            resource: { type: BedwarsResourceType.Iron, amount: 24 },
        },
    },
    /** 梯子，4 铁锭 -> 8 梯子 @type {BedwarsItemShopitemData} */
    ladder: {
        description: {
            format: "item",
            category: ItemShopCategory.Blocks,
            description: ["可用于救助在树上卡住的猫。"],
        },
        component: {
            id: "ladder",
            amount: 8,
            resource: { type: BedwarsResourceType.Iron, amount: 4 },
            realItemId: { isVanilla: true },
        },
    },
    /** 木板，4 金锭 -> 16 木板 @type {BedwarsItemShopitemData} */
    planks: {
        description: {
            format: "item",
            category: ItemShopCategory.Blocks,
            description: ["用于保卫床的优质方块。能有效", "抵御镐子的破坏。"],
            isQuickBuy: true,
        },
        component: {
            id: "oak_planks",
            amount: 16,
            resource: { type: BedwarsResourceType.Gold, amount: 4 },
        },
    },
    /** 黑曜石，4 绿宝石 -> 4 黑曜石 @type {BedwarsItemShopitemData} */
    obsidian: {
        description: {
            format: "item",
            category: ItemShopCategory.Blocks,
            description: ["百分百保护你的床。"],
            modeEnabled: { rush: false },
        },
        component: {
            id: "obsidian",
            amount: 4,
            resource: { type: BedwarsResourceType.Emerald, amount: 4 },
        },
    },

    // ===== 近战 =====

    /** 石剑，10 铁锭 -> 1 石剑 @type {BedwarsItemShopitemData} */
    stoneSword: {
        description: {
            format: "item",
            category: ItemShopCategory.Melee,
        },
        component: {
            id: "stone_sword",
            amount: 1,
            resource: { type: BedwarsResourceType.Iron, amount: 10 },
            enchantment: { applySharpness: true },
            removeItem: ["bedwars:wooden_sword"],
        },
    },
    /** 铁剑，7 金锭 -> 1 铁剑 @type {BedwarsItemShopitemData} */
    ironSword: {
        description: {
            format: "item",
            category: ItemShopCategory.Melee,
            isQuickBuy: true,
        },
        component: {
            id: "iron_sword",
            amount: 1,
            resource: { type: BedwarsResourceType.Gold, amount: 7 },
            enchantment: { applySharpness: true },
            removeItem: ["bedwars:wooden_sword"],
        },
    },
    /** 钻石剑，3 绿宝石（非 8 队）或 4 绿宝石（8 队） -> 1 钻石剑 @type {BedwarsItemShopitemData} */
    diamondSword: {
        description: {
            format: "item",
            category: ItemShopCategory.Melee,
        },
        component: {
            id: "diamond_sword",
            amount: 1,
            resource: { type: BedwarsResourceType.Emerald, amount: 3, amountInSolo: 4 },
            enchantment: { applySharpness: true },
            removeItem: ["bedwars:wooden_sword"],
        },
    },
    /** 击退棒，5 金锭 -> 1 击退棒 @type {BedwarsItemShopitemData} */
    knockbackStick: {
        description: {
            format: "item",
            category: ItemShopCategory.Melee,
        },
        component: {
            id: "knockback_stick",
            amount: 1,
            resource: { type: BedwarsResourceType.Gold, amount: 5 },
            enchantment: { list: [{ id: "knockback", level: 1 }] },
        },
    },

    // ===== 盔甲 =====

    /** 永久的锁链盔甲，24 铁锭 -> 1 永久的锁链盔甲 @type {BedwarsItemShopitemData} */
    chainArmor: {
        description: {
            format: "item",
            category: ItemShopCategory.Armor,
            description: ["每次重生时，会获得锁链护腿和锁链靴子。"],
            isArmor: true,
        },
        component: {
            id: "chain_armor",
            amount: 1,
            resource: { type: BedwarsResourceType.Iron, amount: 24 },
            // enchantment: { applyFeatherFalling: true }, （该物品是永久性物品，指定此参数无效）,
            tier: { tier: 2 },
        },
    },
    /** 永久的铁盔甲，12 金锭 -> 1 永久的铁盔甲 @type {BedwarsItemShopitemData} */
    ironArmor: {
        description: {
            format: "item",
            category: ItemShopCategory.Armor,
            description: ["每次重生时，会获得铁护腿和铁靴子。"],
            isQuickBuy: true,
            isArmor: true,
        },
        component: {
            id: "iron_armor",
            amount: 1,
            resource: { type: BedwarsResourceType.Gold, amount: 12 },
            // enchantment: { applyFeatherFalling: true }, （该物品是永久性物品，指定此参数无效）
            tier: { tier: 3 },
        },
    },
    /** 永久的钻石盔甲，6 绿宝石 -> 1 永久的钻石盔甲 @type {BedwarsItemShopitemData} */
    diamondArmor: {
        description: {
            format: "item",
            category: ItemShopCategory.Armor,
            description: ["每次重生时，会获得钻石护腿和钻石靴子。"],
            isArmor: true,
        },
        component: {
            id: "diamond_armor",
            amount: 1,
            resource: { type: BedwarsResourceType.Emerald, amount: 6 },
            // enchantment: { applyFeatherFalling: true }, （该物品是永久性物品，指定此参数无效）
            tier: { tier: 4 },
        },
    },

    // ===== 工具 =====

    /** 永久的剪刀，20 铁锭 -> 1 永久的剪刀 @type {BedwarsItemShopitemData} */
    shears: {
        description: {
            format: "item",
            category: ItemShopCategory.Tools,
            description: ["适用于破坏羊毛，每次重生时会获得剪刀。"],
            isShears: true,
        },
        component: {
            id: "shears",
            amount: 1,
            resource: { type: BedwarsResourceType.Iron, amount: 20 },
        },
    },
    /** 镐 @type {BedwarsItemShopitemData} */
    pickaxe: {
        description: {
            format: "itemGroup",
            category: ItemShopCategory.Tools,
            isQuickBuy: true,
            isPickaxe: true,
        },
        components: [
            {
                id: "wooden_pickaxe",
                amount: 1,
                resource: { type: BedwarsResourceType.Iron, amount: 10 },
                tier: { tier: 1, showCurrentTier: true, loseTierUponDeath: true },
            },
            {
                id: "iron_pickaxe",
                amount: 1,
                resource: { type: BedwarsResourceType.Iron, amount: 10 },
                removeItem: ["bedwars:wooden_pickaxe"],
                tier: { tier: 2, showCurrentTier: true, loseTierUponDeath: true },
            },
            {
                id: "golden_pickaxe",
                amount: 1,
                resource: { type: BedwarsResourceType.Gold, amount: 3 },
                removeItem: ["bedwars:wooden_pickaxe", "bedwars:iron_pickaxe"],
                tier: { tier: 3, showCurrentTier: true, loseTierUponDeath: true },
            },
            {
                id: "diamond_pickaxe",
                amount: 1,
                resource: { type: BedwarsResourceType.Gold, amount: 6 },
                removeItem: ["bedwars:wooden_pickaxe", "bedwars:iron_pickaxe", "bedwars:golden_pickaxe"],
                tier: { tier: 4, showCurrentTier: true, loseTierUponDeath: true },
            },
        ],
    },
    /** 斧 @type {BedwarsItemShopitemData} */
    axe: {
        description: {
            format: "itemGroup",
            category: ItemShopCategory.Tools,
            isQuickBuy: true,
            isAxe: true,
        },
        components: [
            {
                id: "wooden_axe",
                amount: 1,
                resource: { type: BedwarsResourceType.Iron, amount: 10 },
                // enchantment: { applySharpness: true }, （该物品是永久性物品，指定此参数无效）
                tier: { tier: 1, showCurrentTier: true, loseTierUponDeath: true },
            },
            {
                id: "stone_axe",
                amount: 1,
                resource: { type: BedwarsResourceType.Iron, amount: 10 },
                // enchantment: { applySharpness: true }, （该物品是永久性物品，指定此参数无效）
                removeItem: ["bedwars:wooden_axe"],
                tier: { tier: 2, showCurrentTier: true, loseTierUponDeath: true },
            },
            {
                id: "iron_axe",
                amount: 1,
                resource: { type: BedwarsResourceType.Gold, amount: 3 },
                // enchantment: { applySharpness: true }, （该物品是永久性物品，指定此参数无效）
                removeItem: ["bedwars:wooden_axe", "bedwars:stone_axe"],
                tier: { tier: 3, showCurrentTier: true, loseTierUponDeath: true },
            },
            {
                id: "diamond_axe",
                amount: 1,
                resource: { type: BedwarsResourceType.Gold, amount: 6 },
                // enchantment: { applySharpness: true }, （该物品是永久性物品，指定此参数无效）
                removeItem: ["bedwars:wooden_axe", "bedwars:stone_axe", "bedwars:iron_axe"],
                tier: { tier: 4, showCurrentTier: true, loseTierUponDeath: true },
            },
        ],
    },

    // ===== 远程 =====

    /** 箭，2 金锭 -> 6 箭 @type {BedwarsItemShopitemData} */
    arrow: {
        description: {
            format: "item",
            category: ItemShopCategory.Ranged,
            isQuickBuy: true,
        },
        component: {
            id: "arrow",
            amount: 6,
            resource: { type: BedwarsResourceType.Gold, amount: 2 },
            realItemId: { isVanilla: true },
        },
    },
    /** 弓，12 金锭 -> 1 弓 @type {BedwarsItemShopitemData} */
    bow: {
        description: {
            format: "item",
            category: ItemShopCategory.Ranged,
            isQuickBuy: true,
        },
        component: {
            id: "bow",
            amount: 1,
            resource: { type: BedwarsResourceType.Gold, amount: 12 },
            realItemId: { isVanilla: true },
        },
    },
    /** 弓（力量 I），20 金锭 -> 1 弓（力量 I） @type {BedwarsItemShopitemData} */
    bowPower: {
        description: {
            format: "item",
            category: ItemShopCategory.Ranged,
        },
        component: {
            id: "bow_power",
            amount: 1,
            resource: { type: BedwarsResourceType.Gold, amount: 20 },
            realItemId: { id: "minecraft:bow" },
            enchantment: { list: [{ id: "power", level: 1 }] },
        },
    },
    /** 弓（力量 I，冲击 I），6 绿宝石 -> 1 弓（力量 I，冲击 I） @type {BedwarsItemShopitemData} */
    bowPowerPunch: {
        description: {
            format: "item",
            category: ItemShopCategory.Ranged,
        },
        component: {
            id: "bow_power_punch",
            amount: 1,
            resource: { type: BedwarsResourceType.Emerald, amount: 6 },
            realItemId: { id: "minecraft:bow" },
            enchantment: {
                list: [
                    { id: "power", level: 1 },
                    { id: "punch", level: 1 },
                ],
            },
        },
    },

    // ===== 药水 =====

    /** 速度药水，1 绿宝石 -> 1 速度药水 @type {BedwarsItemShopitemData} */
    speedPotion: {
        description: {
            format: "item",
            category: ItemShopCategory.Potions,
            description: ["§9速度 II（0:30）。"],
        },
        component: {
            id: "potion_speed",
            amount: 1,
            resource: { type: BedwarsResourceType.Emerald, amount: 1 },
            lore: ["§r§9迅捷 II (0:30)"],
        },
    },
    /** 跳跃药水，1 绿宝石 -> 1 跳跃药水 @type {BedwarsItemShopitemData} */
    jumpBoostPotion: {
        description: {
            format: "item",
            category: ItemShopCategory.Potions,
            description: ["§9跳跃提升 V（0:45）。"],
        },
        component: {
            id: "potion_jump_boost",
            amount: 1,
            resource: { type: BedwarsResourceType.Emerald, amount: 1 },
            lore: ["§r§9跳跃提升 V (0:45)"],
        },
    },
    /** 隐身药水，2 绿宝石 -> 1 隐身药水 @type {BedwarsItemShopitemData} */
    invisibilityPotion: {
        description: {
            format: "item",
            category: ItemShopCategory.Potions,
            description: ["§9完全隐身（0:30）。"],
            isQuickBuy: true,
            modeEnabled: { experience: false },
        },
        component: {
            id: "potion_invisibility",
            amount: 1,
            resource: { type: BedwarsResourceType.Emerald, amount: 2 },
            lore: ["§r§9隐身 (0:30)"],
        },
    },

    // ===== 实用道具 =====

    /** 金苹果，3 金锭 -> 1 金苹果 @type {BedwarsItemShopitemData} */
    goldenApple: {
        description: {
            format: "item",
            category: ItemShopCategory.Utility,
            description: ["全面治愈。"],
            isQuickBuy: true,
        },
        component: {
            id: "golden_apple",
            amount: 1,
            resource: { type: BedwarsResourceType.Gold, amount: 3 },
            realItemId: { isVanilla: true },
        },
    },
    /** 床虱，24 铁锭 -> 1 床虱 @type {BedwarsItemShopitemData} */
    bedBug: {
        description: {
            format: "item",
            category: ItemShopCategory.Utility,
            description: ["在雪球着陆的地方生成蠹虫，", "用于分散敌人注意力，持续15秒。"],
        },
        component: {
            id: "bed_bug",
            amount: 1,
            resource: { type: BedwarsResourceType.Iron, amount: 24 },
        },
    },
    /** 梦境守护者，120 铁锭 -> 1 梦境守护者 @type {BedwarsItemShopitemData} */
    dreamDefender: {
        description: {
            format: "item",
            category: ItemShopCategory.Utility,
            description: ["铁傀儡帮你守卫基地，", "持续4分钟。"],
        },
        component: {
            id: "dream_defender",
            amount: 1,
            resource: { type: BedwarsResourceType.Iron, amount: 120, multiplier: 2.5 },
        },
    },
    /** 火球，40 铁锭 -> 1 火球 @type {BedwarsItemShopitemData} */
    fireball: {
        description: {
            format: "item",
            category: ItemShopCategory.Utility,
            description: ["右键发射！击飞在桥上行走的敌人！"],
            isQuickBuy: true,
        },
        component: {
            id: "fireball",
            amount: 1,
            resource: { type: BedwarsResourceType.Iron, amount: 40 },
        },
    },
    /** TNT，8 金锭（非 8 队）或 4 金锭（8 队） -> 1 TNT @type {BedwarsItemShopitemData} */
    tnt: {
        description: {
            format: "item",
            category: ItemShopCategory.Utility,
            description: ["瞬间点燃，适用于摧毁沿途防御工事！"],
            isQuickBuy: true,
        },
        component: {
            id: "tnt",
            amount: 1,
            resource: { type: BedwarsResourceType.Gold, amount: 8, amountInSolo: 4 },
        },
    },
    /** 末影珍珠，4 绿宝石 -> 1 末影珍珠 @type {BedwarsItemShopitemData} */
    enderPearl: {
        description: {
            format: "item",
            category: ItemShopCategory.Utility,
            description: ["入侵敌人基地的最快方法。"],
        },
        component: {
            id: "ender_pearl",
            amount: 1,
            resource: { type: BedwarsResourceType.Emerald, amount: 4 },
            realItemId: { isVanilla: true },
        },
    },
    /** 水桶，3 金锭（非 8 队）或 2 金锭（8 队） -> 1 水桶 @type {BedwarsItemShopitemData} */
    waterBucket: {
        description: {
            format: "item",
            category: ItemShopCategory.Utility,
            description: ["能很好地降低来犯敌人的速度。", "也可以抵御来自TNT的伤害。"],
        },
        component: {
            id: "water_bucket",
            amount: 1,
            resource: { type: BedwarsResourceType.Gold, amount: 3, amountInSolo: 2 },
            realItemId: { isVanilla: true },
        },
    },
    /** 搭桥蛋，1 绿宝石 -> 1 搭桥蛋 @type {BedwarsItemShopitemData} */
    bridgeEgg: {
        description: {
            format: "item",
            category: ItemShopCategory.Utility,
            description: ["扔出蛋后，会在其飞行轨迹上生成一座桥。"],
        },
        component: {
            id: "bridge_egg",
            amount: 1,
            resource: { type: BedwarsResourceType.Emerald, amount: 1 },
        },
    },
    /** 魔法牛奶，4 金锭 -> 1 魔法牛奶 @type {BedwarsItemShopitemData} */
    magicMilk: {
        description: {
            format: "item",
            category: ItemShopCategory.Utility,
            description: ["使用后，30秒内避免触发陷阱。"],
            isQuickBuy: true,
        },
        component: {
            id: "magic_milk",
            amount: 1,
            resource: { type: BedwarsResourceType.Gold, amount: 4 },
        },
    },
    /** 海绵，3 金锭（非 8 队）或 2 金锭（8 队） -> 4 海绵 @type {BedwarsItemShopitemData} */
    sponge: {
        description: {
            format: "item",
            category: ItemShopCategory.Utility,
            description: ["用于吸收水分。"],
        },
        component: {
            id: "sponge",
            amount: 4,
            resource: { type: BedwarsResourceType.Gold, amount: 3, amountInSolo: 2 },
            realItemId: { isVanilla: true },
        },
    },
    // /** 紧凑式速建塔，24 铁锭 -> 1 紧凑式速建塔 @type {BedwarsItemShopitemData} */
    // conpactPopUpTower: {
    //     description: {
    //         format: "item",
    //         category: ItemShopCategory.Utility,
    //         description: ["建造一座速建塔！"],
    //     },
    //     component: {
    //         id: "conpactPopUpTower",
    //         amount: 1,
    //         resource: { type: BedwarsResourceType.Iron, amount: 24 },
    //     },
    // },

    // ===== 轮换道具 =====

    /** 床，2 钻石 -> 1 床 @type {BedwarsItemShopitemData} */
    bed: {
        description: {
            format: "item",
            category: ItemShopCategory.RotatingItems,
            description: ["在基岩上放置床以夺取点位，", "使敌方更快地减少分数！"],
            modeEnabled: { classic: false, experience: false, rush: false },
        },
        component: {
            id: "bed",
            amount: 1,
            resource: { type: BedwarsResourceType.Diamond, amount: 2 },
            realItemId: { isColored: true },
        },
    },
    /** 铁锭，(铁锭价值) 等级 -> 铁锭 @type {BedwarsItemShopitemData} */
    ironIngot: {
        description: {
            format: "item",
            category: ItemShopCategory.RotatingItems,
            description: ["向队友扔出此物品以分享你的经验。"],
            modeEnabled: { classic: false, capture: false, rush: false },
        },
        component: {
            id: "iron_ingot_shareable",
            amount: 1,
            resource: { type: BedwarsResourceType.Level, amount: 1, amplifier: BedwarsResourceType.Iron },
            lore: ["§r§7扔出此物品并拾起以获取经验。"],
        },
    },
    /** 金锭，(金锭价值) 等级 -> 金锭 @type {BedwarsItemShopitemData} */
    goldIngot: {
        description: {
            format: "item",
            category: ItemShopCategory.RotatingItems,
            description: ["向队友扔出此物品以分享你的经验。"],
            modeEnabled: { classic: false, capture: false, rush: false },
        },
        component: {
            id: "gold_ingot_shareable",
            amount: 1,
            resource: { type: BedwarsResourceType.Level, amount: 1, amplifier: BedwarsResourceType.Gold },
            lore: ["§r§7扔出此物品并拾起以获取经验。"],
        },
    },
    /** 绿宝石，(绿宝石价值) 等级 -> 绿宝石 @type {BedwarsItemShopitemData} */
    emeraldIngot: {
        description: {
            format: "item",
            category: ItemShopCategory.RotatingItems,
            description: ["向队友扔出此物品以分享你的经验。"],
            modeEnabled: { classic: false, capture: false, rush: false },
        },
        component: {
            id: "emerald_shareable",
            amount: 1,
            resource: { type: BedwarsResourceType.Level, amount: 1, amplifier: BedwarsResourceType.Emerald },
            lore: ["§r§7扔出此物品并拾起以获取经验。"],
        },
    },
};

// 团队升级类商店物品基本信息
/** 定义团队升级商店物品信息 */
export interface BedwarsUpgradeShopitemData {
    /** 团队升级类商店物品描述 */
    description: BedwarsUpgradeShopitemDescription;
    /** 团队升级类商店物品组件（单物品形式可用） */
    component?: BedwarsUpgradeShopitemComponent;
    /** 团队升级类商店物品组件（多物品形式可用） */
    components?: BedwarsUpgradeShopitemComponent[];
}

/** 团队升级类商店物品描述 */
export interface BedwarsUpgradeShopitemDescription {
    /** 商店物品形式 */
    format: "item" | "itemGroup";
    /** 商店物品分类 */
    category: "upgrade" | "trap";
    /** 商店物品简介，显示该团队升级的最根本用途 */
    description?: string[];
    /** 该物品在特定模式下是否启用 | 默认值：均为 true */
    modeEnabled?: BedwarsShopitemModeEnabledDescription;
}

/** 团队升级类商店物品组件 */
export interface BedwarsUpgradeShopitemComponent {
    /** 团队升级 ID */
    id: BedwarsTeamUpgradeType | BedwarsTrapType;
    /** 商店物品 ID */
    shopitemId: string;
    /** 在商店中显示为多少物品 */
    amount: number;
    /** 指定该物品的资源需求 */
    resource: BedwarsItemResourceComponent;
    /** 指定该物品的等级 */
    tier?: BedwarsUpgradeTierComponent;
}

// 团队升级类商店物品组件
/** 团队升级等级组件 */
export interface BedwarsUpgradeTierComponent {
    /** 团队升级等级，只有当该队伍的对应升级的等级 = tier - 1 时允许购买 */
    tier: number;
    /** （仅限多物品模式可用）显示该等级的用途，最后将显示为："tier级： thisTierDecription， resourceAmount 钻石" */
    thisTierDescription?: string[];
}

/** 团队升级类商店物品基本信息 */
export const upgradeShopitemData: Record<string, BedwarsUpgradeShopitemData> = {
    // --- 团队升级 ---

    /** 锋利附魔 @type {BedwarsUpgradeShopitemData} */
    sharpenedSwords: {
        description: {
            format: "item",
            category: "upgrade",
            description: ["你方所有成员的剑和斧将永久获得锋利I附魔！"],
        },
        component: {
            id: BedwarsTeamUpgradeType.SharpenedSwords,
            shopitemId: "bedwars:upgrade_sharpened_swords",
            amount: 1,
            resource: { type: BedwarsResourceType.Diamond, amount: 8, amountInSolo: 4 },
            tier: { tier: 1 },
        },
    },
    /** 盔甲强化 @type {BedwarsUpgradeShopitemData} */
    reinforcedArmor: {
        description: {
            format: "itemGroup",
            category: "upgrade",
            description: ["己方所有成员的盔甲将永久获得保护附魔！"],
        },
        components: [
            {
                id: BedwarsTeamUpgradeType.ReinforcedArmor,
                shopitemId: "bedwars:upgrade_reinforced_armor_tier_1",
                amount: 1,
                resource: { type: BedwarsResourceType.Diamond, amount: 5, amountInSolo: 2 },
                tier: { tier: 1, thisTierDescription: ["保护 I"] },
            },
            {
                id: BedwarsTeamUpgradeType.ReinforcedArmor,
                shopitemId: "bedwars:upgrade_reinforced_armor_tier_2",
                amount: 2,
                resource: { type: BedwarsResourceType.Diamond, amount: 10, amountInSolo: 4 },
                tier: { tier: 2, thisTierDescription: ["保护 II"] },
            },
            {
                id: BedwarsTeamUpgradeType.ReinforcedArmor,
                shopitemId: "bedwars:upgrade_reinforced_armor_tier_3",
                amount: 3,
                resource: { type: BedwarsResourceType.Diamond, amount: 20, amountInSolo: 8 },
                tier: { tier: 3, thisTierDescription: ["保护 III"] },
            },
            {
                id: BedwarsTeamUpgradeType.ReinforcedArmor,
                shopitemId: "bedwars:upgrade_reinforced_armor_tier_4",
                amount: 4,
                resource: { type: BedwarsResourceType.Diamond, amount: 30, amountInSolo: 16 },
                tier: { tier: 4, thisTierDescription: ["保护 IV"] },
            },
        ],
    },
    /** 疯狂矿工 @type {BedwarsUpgradeShopitemData} */
    maniacMiner: {
        description: {
            format: "itemGroup",
            category: "upgrade",
            description: ["己方所有成员获得永久急迫效果！"],
        },
        components: [
            {
                id: BedwarsTeamUpgradeType.ManiacMiner,
                shopitemId: "bedwars:upgrade_maniac_miner_tier_1",
                amount: 1,
                resource: { type: BedwarsResourceType.Diamond, amount: 4, amountInSolo: 2 },
                tier: { tier: 1, thisTierDescription: ["急迫 I"] },
            },
            {
                id: BedwarsTeamUpgradeType.ManiacMiner,
                shopitemId: "bedwars:upgrade_maniac_miner_tier_2",
                amount: 2,
                resource: { type: BedwarsResourceType.Diamond, amount: 6, amountInSolo: 4 },
                tier: { tier: 2, thisTierDescription: ["急迫 II"] },
            },
        ],
    },
    /** 锻炉 @type {BedwarsUpgradeShopitemData} */
    forge: {
        description: {
            format: "itemGroup",
            category: "upgrade",
            description: ["升级你岛屿资源池的生成速度和最大容量。"],
        },
        components: [
            {
                id: BedwarsTeamUpgradeType.Forge,
                shopitemId: "bedwars:upgrade_forge_tier_1",
                amount: 1,
                resource: { type: BedwarsResourceType.Diamond, amount: 4, amountInSolo: 2 },
                tier: { tier: 1, thisTierDescription: ["+50%资源"] },
            },
            {
                id: BedwarsTeamUpgradeType.Forge,
                shopitemId: "bedwars:upgrade_forge_tier_2",
                amount: 2,
                resource: { type: BedwarsResourceType.Diamond, amount: 8, amountInSolo: 4 },
                tier: { tier: 2, thisTierDescription: ["+100%资源"] },
            },
            {
                id: BedwarsTeamUpgradeType.Forge,
                shopitemId: "bedwars:upgrade_forge_tier_3",
                amount: 3,
                resource: { type: BedwarsResourceType.Diamond, amount: 12, amountInSolo: 6 },
                tier: { tier: 3, thisTierDescription: ["生成绿宝石"] },
            },
            {
                id: BedwarsTeamUpgradeType.Forge,
                shopitemId: "bedwars:upgrade_forge_tier_4",
                amount: 4,
                resource: { type: BedwarsResourceType.Diamond, amount: 16, amountInSolo: 8 },
                tier: { tier: 4, thisTierDescription: ["+200%资源"] },
            },
        ],
    },
    /** 治愈池 @type {BedwarsUpgradeShopitemData} */
    healPool: {
        description: {
            format: "item",
            category: "upgrade",
            description: ["基地附近的队伍成员将获得生命恢复效果！"],
        },
        component: {
            id: BedwarsTeamUpgradeType.HealPool,
            shopitemId: "bedwars:upgrade_heal_pool",
            amount: 1,
            resource: { type: BedwarsResourceType.Diamond, amount: 3, amountInSolo: 1 },
            tier: { tier: 1 },
        },
    },
    /** 缓冲靴子 @type {BedwarsUpgradeShopitemData} */
    cushionedBoots: {
        description: {
            format: "itemGroup",
            category: "upgrade",
            description: ["你队伍的靴子获得了永久摔落缓冲！"],
        },
        components: [
            {
                id: BedwarsTeamUpgradeType.CushionedBoots,
                shopitemId: "bedwars:upgrade_cushioned_boots_tier_1",
                amount: 1,
                resource: { type: BedwarsResourceType.Diamond, amount: 2, amountInSolo: 1 },
                tier: { tier: 1, thisTierDescription: ["摔落缓冲 I"] },
            },
            {
                id: BedwarsTeamUpgradeType.CushionedBoots,
                shopitemId: "bedwars:upgrade_cushioned_boots_tier_2",
                amount: 2,
                resource: { type: BedwarsResourceType.Diamond, amount: 4, amountInSolo: 2 },
                tier: { tier: 2, thisTierDescription: ["摔落缓冲 II"] },
            },
        ],
    },
    /** 末影龙增益 @type {BedwarsUpgradeShopitemData} */
    dragonBuff: {
        description: {
            format: "item",
            category: "upgrade",
            description: ["你的队伍在绝杀模式中将会有两条末影龙，而不是一条！"],
            modeEnabled: { classic: false, capture: false, experience: false, rush: false },
        },
        component: {
            id: BedwarsTeamUpgradeType.DragonBuff,
            shopitemId: "bedwars:upgrade_dragon_buff",
            amount: 1,
            resource: { type: BedwarsResourceType.Diamond, amount: 5 },
            tier: { tier: 1 },
        },
    },

    // --- 陷阱 ---

    /** 失明陷阱 @type {BedwarsUpgradeShopitemData} */
    blindnessTrap: {
        description: {
            format: "item",
            category: "trap",
            description: ["造成失明与缓慢效果，持续8秒。"],
        },
        component: {
            id: BedwarsTrapType.BlindnessTrap,
            shopitemId: "bedwars:upgrade_blindness_trap",
            amount: 1,
            resource: { type: BedwarsResourceType.Diamond, amount: 1 },
        },
    },
    /** 反击陷阱 @type {BedwarsUpgradeShopitemData} */
    counterOffensiveTrap: {
        description: {
            format: "item",
            category: "trap",
            description: ["赋予基地附近的队友速度 II 与跳跃提升 II", "效果，持续15秒。"],
        },
        component: {
            id: BedwarsTrapType.CounterOffensiveTrap,
            shopitemId: "bedwars:upgrade_counter_offensive_trap",
            amount: 1,
            resource: { type: BedwarsResourceType.Diamond, amount: 1 },
        },
    },
    /** 显影陷阱 @type {BedwarsUpgradeShopitemData} */
    revealTrap: {
        description: {
            format: "item",
            category: "trap",
            description: ["显示隐身的玩家，", "及其名称与队伍名。"],
        },
        component: {
            id: BedwarsTrapType.RevealTrap,
            shopitemId: "bedwars:upgrade_reveal_trap",
            amount: 1,
            resource: { type: BedwarsResourceType.Diamond, amount: 1 },
        },
    },
    /** 挖掘疲劳陷阱 @type {BedwarsUpgradeShopitemData} */
    minerFatigueTrap: {
        description: {
            format: "item",
            category: "trap",
            description: ["造成挖掘疲劳效果，持续8秒。"],
        },
        component: {
            id: BedwarsTrapType.MinerFatigueTrap,
            shopitemId: "bedwars:upgrade_miner_fatigue_trap",
            amount: 1,
            resource: { type: BedwarsResourceType.Diamond, amount: 1 },
        },
    },
};

/** 陷阱信息 */
export interface BedwarsTrapInformation {
    /** 陷阱信息的图标物品 */
    icon: string;
    /** 陷阱信息显示为何种名字 */
    name: string;
    /** 是否为有效的陷阱，有效陷阱将显示为绿色标题 */
    isValid?: boolean;
}

/** 陷阱信息 */
export const trapInformationData: Record<string, BedwarsTrapInformation> = {
    /** 无陷阱 @type {BedwarsTrapInformation} */
    noTrap: {
        icon: "minecraft:light_gray_stained_glass",
        name: "无陷阱！",
    },
    /** 失明陷阱 @type {BedwarsTrapInformation} */
    blindnessTrap: {
        icon: "minecraft:tripwire_hook",
        isValid: true,
        name: "失明陷阱",
    },
    /** 反击陷阱 @type {BedwarsTrapInformation} */
    counterOffensiveTrap: {
        icon: "minecraft:feather",
        isValid: true,
        name: "反击陷阱",
    },
    /** 显影陷阱 @type {BedwarsTrapInformation} */
    revealTrap: {
        icon: "minecraft:redstone_torch",
        isValid: true,
        name: "显影陷阱",
    },
    /** 挖掘疲劳陷阱 @type {BedwarsTrapInformation} */
    minerFatigueTrap: {
        icon: "minecraft:iron_pickaxe",
        isValid: true,
        name: "挖掘疲劳陷阱",
    },
};

// ===== 更新日志数据 =====

/** 更新日志 */
export const updateLog = {
    version1_0: ["该版本是初代版本，使用 SAPI 实现了起床战争经典模式和夺点模式的基础功能。"],
    version1_1: [
        "§l性能优化",
        "§7- §l§b重要更新§r§7 全面重写脚本底层，以应对糟糕的性能问题表现。",
        "§7- 我们预期，该版本的性能优化理论上应该比1.0版本要更好。",
        "§7- 大幅度优化了商店的性能和表现",
        "§l结构加载",
        "§7- §l§b重要更新§r§7 结构加载现在是一个一个岛屿地加载（甚至是一个岛屿的一部分一部分地加载），而不再是所有结构同时加载",
        "§7- 现在每个结构都有自己的加载时间，如果结构大小比较大，加载时间就会比较长，反之则会比较短",
        "§7- 采用这种异步加载方式，对于某些较小的地图来说，这种加载方式可以兼顾加载速度和性能，对于某些较大的地图来说，虽然加载速度会变慢，但是理论上应该可以在结构加载时提供更好的服务端性能",
        "§l设置 UI",
        "§7- §l§b重要更新§r§7 添加了一个新的设置菜单，仅管理员可使用并获取。", // debug 应该在非管理员使用该物品报错
        "§7- 移除了以前的全部/scriptevent命令，现在将其中的功能全部移动到了设置菜单中。",
        "§7- 现在设置能够在设置完成后自动备份数据，能够在/reload、重启地图、重启服务器前恢复以前设置的数据。",
        "§7- 新增以下设置：地图清除速度、地图加载速度、玩家人数上限、玩家自主选队、资源设置、击杀样式设置、无效队伍检测、虚空可扔物品、备份与恢复设置、开发者设置。",
        "§7- 现在在设置清除地图和加载地图速度为较快、快和非常快后，清除和加载速度分别会达到默认状态的 150%%、200%% 和 400%%",
        "§l击杀样式",
        "§7- §l§b重要更新§r§7 在玩家杀死玩家、破坏床后，现在可以显示为独特的击杀消息。",
        "§7- 可以在设置启用以允许玩家个性化击杀样式，或启用随机击杀样式防止选择困难。",
        "§7- 一共加入了10种击杀样式§o§7（其中有一种是整活）§r。",
        "§7- 现在铁傀儡和蠹虫在击杀玩家后，会为其主人增加击杀数并显示独特的击杀消息。",
        "§l自主选队",
        "§7- §l§b重要更新§r§7 在开始游戏前，玩家现在可以自己选择要加入的队伍。",
        "§7- 默认是关闭的，以对应Hypixel，然而你可以在设置启用以允许玩家选择队伍。",
        "§7- 只允许一个队伍比另一个队伍最多多出 1 名玩家§7（比如不允许3 3 3 1的组队方法）。",
        "§l新地图",
        "§7- §l§b重要更新§r§7 新增8张4队地图：伊斯特伍德（Eastwood）、野餐（Treenan）、海盗船（Swashbuckle）、方尖碑（Obelisk）、海岸（Ashore）、竞技场（Lectus）、石头城堡（Stonekeep）、入侵（Invasion）",
        "§7- §l§b重要更新§r§7 新增3张8队地图：瀑布（Waterfall）、乐园（Playground）、灯塔（Lighthouse）。",
        "§7- 所有的地图都有特定的最低建造高度上限和特定的治愈池范围。",
        "§l商店",
        "§7- §l§b重要更新§r§7 现在全新的商店设计，商人UI现在采用非共享UI，不同的玩家将看到不同的内容。",
        "§7- 将以前的“方块与物品”和“武器与盔甲”商人合二为一，成为物品商店，物品商店采用类似于 Hypixel 的标签页设计，包含 9 大分类：快速购买、方块、近战、盔甲、工具、远程、药水、实用道具、轮换物品。",
        "§7- 现在镐子和斧头不再摊开放置了，而是在一个格子之内。",
        "§7- 现在除非和商人交互，否则不会再误锁物品栏，并且只要和商人交易后小角度切换视角即可解锁物品栏。",
        "§7- 修复了梯子定价为4个金锭的问题，改为了4个铁锭。",
        "§7- 将商店的高等级盔甲改为了靴子（以前是胸甲）。",
        "§7- 将“这是个陷阱！”更名为“失明陷阱”；将“报警陷阱”更名为“显影陷阱”；移除了“末影龙增益”团队升级，改为了“缓冲靴子”。",
        "§7- 现在商店物品的提示框也和Hypixel保持了高度一致。",
        "§7- 现在团队升级在已解锁后或陷阱排满后会显示出来，而不是显示为花费。",
        "§7- 现在不再允许两个玩家同时打开一个商人的 UI，如果检查到此情况会立刻关闭这两名玩家的 UI",
        "§l经验模式",
        "§7- §l§b重要更新§r§7 隆重推出——经验模式！",
        "§7- 玩家获取的铁锭、金锭、绿宝石会转化为经验，转化量（资源价值）可在设置调整，钻石不会转化为经验",
        "§7- 在经验模式下，物品商店接收经验，而非铁锭、金锭和绿宝石，物品的售价是随着铁锭价格、金锭价格、绿宝石价格而等比例放大的，放大比例可在设置调整",
        "§7- 在商店新增了可共享的铁锭、金锭和绿宝石，扔出这些物品再拾起即可获取对应的经验值，在商店中的价格随着这三样物品的价值的变动而变动",
        "§7- 团队升级商人没有变化，依旧接收钻石",
        "§7- 调整了经验模式的资源生成速率，可在设置调整，以使中岛的资源生成效率要快于队伍岛，但钻石的生成速率没有变化",
        "§7- 经验模式禁用了隐身药水",
        "§l疾速模式",
        "§7- §l§b重要更新§r§7 正式推出——疾速模式！",
        "§7- 所有队伍的床都默认得到 3 层保护：木板 → 羊毛 → 防爆玻璃",
        "§7- 所有资源的生成速度全部拉满，所有队伍都默认获得 4 级锻炉",
        "§7- 开始游戏后 15 分钟床自毁，床自毁后 15 分钟游戏结束",
        "§7- 玩家可以右键任意一种剑开启搭桥模式，在搭桥模式下玩家放置羊毛后会在玩家放置羊毛的方向上每 0.1 秒延伸 1 个羊毛，合计延伸 5 个羊毛；在搭桥模式下，再次使用剑关闭搭桥模式",
        "§7- 疾速模式禁用了黑曜石",
        "§l物品",
        "§7- 搭桥蛋现在不再会将已搭好的桥清空掉某些部分，也不再能在安全区放置方块了",
        "§7- 现在梦境守护者的使用能够适应玩家所交互的方块面，并降低了梦境守护者的伤害",
        "§7- §l§b重要更新§r§7 现在爆炸施加向量采用新式算法：以前，爆炸只会对玩家施加y方向上的速度，具体表现为抬高，但不添加水平方向的速度；现在，爆炸根据爆炸位置和玩家位置的连线向量进行计算，这意味着爆炸将带来更加强力而真实的冲击效果",
        "§7- 现在弓击中敌方后会提示敌方剩余的血量。",
        "§7- 修复了在弓击中同队玩家时会多次响起音效的问题。",
        "§7- 修复了末影珍珠的出界检测会包括顶面的问题，这个问题可能导致向上扔的末影珍珠被吞掉。",
        "§l游戏内容",
        "§7- §l§b重要更新§r§7 现在玩家不再能在资源点、商人或队伍出生点附近放置方块。",
        "§7- §l§b重要更新§r§7 现在其他队伍的玩家不再能开启其他队伍的箱子，除非该队伍已被淘汰。",
        "§7- 提高了本模组的最低版本需求到1.21.100。",
        "§7- 修复了灰队的铁傀儡无法辨认剩余时长的问题。",
        "§7- 修复了地毯可能会被冲掉并使玩家获得地毯的问题。",
        "§7- 修复了在最高处或最低处平搭依然会阻止搭路的问题。",
        "§7- 修复了启用创造模式玩家可破坏方块的设置后，生存模式的玩家也能破坏方块的问题。",
        "§7- 将包图标改成了床。",
        "§7- 将创造模式的判断准则改为了判断是否为管理员玩家。",
        "§7- 更改了铁锻炉的图标为熔炉",
        "§7- §l§b重要更新§r§7 在杂项设置中新增了一个新设置「信息板末行信息」，用于更改游戏右侧信息板末尾一行显示的内容，这对开服务器的服主可能会比较有用",
        "§7- 在杂项设置中新增了一个新设置「购买物品通知」，用于控制在购买物品类物品后是否通知玩家，不影响团队升级类物品",
        "§7- 现在末影龙的落点高度是根据地图的最低高度而设定的，而非锁定在(0,60,0)落点",
        "§7- §l§b重要更新§r§7 新增主动旁观模式！可以在「设置 - 旁观模式设置」中启用，以允许主动旁观",
        "§7- §l§b重要更新§r§7 现在旁观者可以抬头以打开传送 UI！可以在「设置 - 旁观模式设置」中启用，以允许旁观传送",
        "§7- 修复了无法破坏蕨的问题",
        "§7- 修复了床自毁会提示所有玩家的问题，现在不再对旁观玩家提示床自毁",
        "§7- 修复了在被铁傀儡、蠹虫攻击后，不会解除隐身效果的问题",
        "§7- 现在开始游戏后不再提示无效队伍已被淘汰",
        "§l资源生成",
        "§7- 现在所有的单挑模式的地图的铁锭、金锭生成速度都是非单挑模式生成速度的60%%。",
        "§l信息板",
        "§7- 现在游戏前信息板的人数信息显示为§a(当前人数)/(上限人数)§r。",
        "§7- 现在游戏前信息板在等待更多玩家进入时，“等待中...”的后面现在会显示还需要多少玩家进入。",
        "§7- 现在游戏前信息板会显示版本了。",
    ],
    versionTest: [
        "§c请注意：当前版本仍处于测试阶段。功能可能不稳定，可能会随时修改、移除。造成不便敬请见谅！",
        "§l漏洞修复",
        "§7- #82 修复了在被铁傀儡、蠹虫攻击后，不会解除隐身效果的问题",
        "§7- #94 现在开始游戏后不再提示无效队伍已被淘汰",
        "§7- #95 现在使用特定资源包一次性扔出所有商店物品后，不再导致商店物品可被获取",
    ],
};
