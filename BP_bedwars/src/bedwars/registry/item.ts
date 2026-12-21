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
import { waterBucket } from "./item/waterBucket";
import { sponge } from "./item/sponge";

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

    // 远程
    arrow,
    bow,

    // 药水
    speedPotion,
    jumpBoostPotion,
    invisibilityPotion,

    // 实用道具
    goldenApple,
    waterBucket,
    magicMilk,
    sponge,
];
