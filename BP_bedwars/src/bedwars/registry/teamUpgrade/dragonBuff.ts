// *-*-*-*-*-*-* 末影龙增益 *-*-*-*-*-*-*
// 最高 I 级，使队伍在绝杀模式中多生成一条末影龙。

import { ModeType, ResourceType } from "../../system/common";
import type { TeamUpgradeDefinition } from "../../system/team";

/** 末影龙增益。 */
export const dragonBuff: TeamUpgradeDefinition = {
    description: {
        id: "dragonBuff",
    },
    shopData: {
        iconId: "bedwars:upgrade_dragon_buff",
        description: [{ text: "你的队伍在绝杀模式中将会有两条末影龙，而不是一条！" }],
        tiers: [
            {
                price: { resource: ResourceType.Diamond, amount: 5 },
            },
        ],
        disabledMode: {
            [ModeType.Classic]: true,
            [ModeType.Capture]: true,
            [ModeType.Experience]: true,
            [ModeType.Rush]: true,
        },
    },
    components: {
        upgrade: upgrade => {
            upgrade.team.dragonAmount = upgrade.team.dragonAmount + 1;
        },
    },
};
