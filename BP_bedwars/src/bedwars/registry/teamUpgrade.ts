// *-*-*-*-*-*-* 团队升级注册表 *-*-*-*-*-*-*
// 记录所有的团队升级。

import type { TeamUpgradeDefinition } from "../system/team";
import { sharpenedSwords } from "./teamUpgrade/sharpenedSwords";
import { reinforcedArmor } from "./teamUpgrade/reinforcedArmor";
import { healPool } from "./teamUpgrade/healPool";
import { maniacMiner } from "./teamUpgrade/maniacMiner";
import { forge } from "./teamUpgrade/forge";
import { cushionedBoots } from "./teamUpgrade/cushionedBoots";
import { dragonBuff } from "./teamUpgrade/dragonBuff";

/** 所有的团队升级。 */
export const teamUpgrades: Record<string, TeamUpgradeDefinition> = {
    sharpenedSwords,
    reinforcedArmor,
    healPool,
    maniacMiner,
    forge,
    cushionedBoots,
    dragonBuff,
};
