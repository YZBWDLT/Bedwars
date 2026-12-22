import { magicMilk } from "./item/magicMilk";
import { wool } from "./item/wool";
import { stainedHardenedClay } from "./item/stainedHardenedClay";
import { blastProofGlass } from "./item/blastProofGlass";
import { endStone } from "./item/endStone";
import { ladder } from "./item/ladder";
import { planks } from "./item/planks";
import { obsidian } from "./item/obsidian";
import { arrow } from "./item/arrow";
import { bow } from "./item/bow";
import { speedPotion } from "./item/speedPotion";
import { jumpBoostPotion } from "./item/jumpBoostPotion";
import { invisibilityPotion } from "./item/invisibilityPotion";
import { goldenApple } from "./item/goldenApple";
import { bedBug } from "./item/bedBug";
import { dreamDefender } from "./item/dreamDefender";
import { fireball } from "./item/fireball";
import { tnt } from "./item/tnt";
import { enderPearl } from "./item/enderPearl";
import { waterBucket } from "./item/waterBucket";
import { bridgeEgg } from "./item/bridgeEgg";
import { sponge } from "./item/sponge";
import { knockbackStick } from "./item/knockbackStick";
import { bowPower } from "./item/bowPower";
import { bowPowerPunch } from "./item/bowPowerPunch";
import { armor } from "./item/armor";
import { pickaxe } from "./item/pickaxe";
import { axe } from "./item/axe";
import { shears } from "./item/shears";
import { sword } from "./item/sword";
import { bed } from "./item/bed";

/** 所有的物品定义。 */
export const itemDefinitions = [
    // 方块
    wool,
    stainedHardenedClay,
    blastProofGlass,
    endStone,
    ladder,
    planks,
    obsidian,

    // 近战
    sword,
    knockbackStick,

    // 盔甲
    armor,

    // 工具
    pickaxe,
    axe,
    shears,

    // 远程
    arrow,
    bow,
    bowPower,
    bowPowerPunch,

    // 药水
    speedPotion,
    jumpBoostPotion,
    invisibilityPotion,

    // 实用道具
    goldenApple,
    bedBug,
    dreamDefender,
    fireball,
    tnt,
    enderPearl,
    waterBucket,
    bridgeEgg,
    magicMilk,
    sponge,

    // 轮换物品
    bed,
];
