// *-*-*-*-*-*-* 商人注册表 *-*-*-*-*-*-*
// 记录所有的商人。

import type { TraderDefinition } from "../system/shop";
import { itemTrader } from "./trader/item";
import { teamUpgradeTrader } from "./trader/teamUpgrade";

/** 所有的商人定义，键名为商人 ID。 */
export const traderDefinitions: Record<string, TraderDefinition> = {
    item: itemTrader,
    teamUpgrade: teamUpgradeTrader,
};
