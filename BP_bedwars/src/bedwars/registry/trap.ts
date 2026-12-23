// *-*-*-*-*-*-* 团队陷阱注册表 *-*-*-*-*-*-*
// 记录所有的团队陷阱。

import type { TeamTrapDefinition } from "../system/team";
import { blindnessTrap } from "./trap/blindnessTrap";
import { counterOffensiveTrap } from "./trap/counterOffensiveTrap";
import { revealTrap } from "./trap/revealTrap";
import { minerFatigueTrap } from "./trap/minerFatigueTrap";

/** 所有的团队陷阱。 */
export const teamTraps: Record<string, TeamTrapDefinition> = {
    blindnessTrap,
    counterOffensiveTrap,
    revealTrap,
    minerFatigueTrap,
};
