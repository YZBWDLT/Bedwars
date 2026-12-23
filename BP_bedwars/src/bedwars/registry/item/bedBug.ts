// *-*-*-*-*-*-* 床虱 *-*-*-*-*-*-*
// 床虱是一种实用道具。
// 掷出后，会在命中的位置生成一只属于投掷者队伍的蠹虫，持续 15 秒。

import { ShopCategory, ResourceType } from "../../system/common";
import type { BedwarsItemDefinition } from "../../system/item";

/** 床虱。 */
export const bedBug: BedwarsItemDefinition = {
    description: {
        id: "bedBug",
        golemData: {
            entityId: "minecraft:silverfish",
            maxLifeTime: 15,
            barSegments: 5,
        },
    },
    shopData: {
        category: ShopCategory.Utility,
        iconId: "bedwars:shopitem_bed_bug",
        description: [{ text: "在雪球着陆的地方生成蠹虫，" }, { text: "用于分散敌人注意力，持续15秒。" }],
        price: { resource: ResourceType.Iron, amount: 24 },
        resultId: "bedwars:bed_bug",
    },
    components: {
        // 床虱击中后，在命中位置生成一只属于投掷者队伍的蠹虫
        projectileHit: {
            triggerIds: ["bedwars:bed_bug"],
            run: (playerData, item, projectile, hit) => {
                playerData.game.golemManager.add(item, playerData, hit.location);
            },
        },
    },
};
