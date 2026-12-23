// *-*-*-*-*-*-* 锻炉 *-*-*-*-*-*-*
// 最高 IV 级，提升资源生成速度，并在 III 级时开始生成绿宝石。

import { ResourceType } from "../../system/common";
import type { TeamUpgradeDefinition } from "../../system/team";

/** 锻炉。 */
export const forge: TeamUpgradeDefinition = {
    description: {
        id: "forge",
    },
    shopData: {
        iconId: "bedwars:upgrade_forge_tier_1",
        description: [{ text: "升级你岛屿资源池的生成速度和最大容量。" }],
        tiers: [
            {
                iconId: "bedwars:upgrade_forge_tier_1",
                price: { resource: ResourceType.Diamond, amount: 4 },
                priceInSolo: { resource: ResourceType.Diamond, amount: 2 },
                tierDescription: [{ text: "+50%资源" }],
            },
            {
                iconId: "bedwars:upgrade_forge_tier_2",
                price: { resource: ResourceType.Diamond, amount: 8 },
                priceInSolo: { resource: ResourceType.Diamond, amount: 4 },
                tierDescription: [{ text: "+100%资源" }],
            },
            {
                iconId: "bedwars:upgrade_forge_tier_3",
                price: { resource: ResourceType.Diamond, amount: 12 },
                priceInSolo: { resource: ResourceType.Diamond, amount: 6 },
                tierDescription: [{ text: "生成绿宝石" }],
            },
            {
                iconId: "bedwars:upgrade_forge_tier_4",
                price: { resource: ResourceType.Diamond, amount: 16 },
                priceInSolo: { resource: ResourceType.Diamond, amount: 8 },
                tierDescription: [{ text: "+200%资源" }],
            },
        ],
    },
    components: {
        upgrade: upgrade => {
            const tier = upgrade.currentTier;
            const team = upgrade.team;
            if (tier === 1) {
                team.ironSpawner.spawnSpeedMultiplier = 1.5;
                team.ironSpawner.tier++;
                team.goldSpawner.spawnSpeedMultiplier = 1.5;
                team.goldSpawner.tier++;
            } else if (tier === 2) {
                team.ironSpawner.spawnSpeedMultiplier = 2;
                team.ironSpawner.tier++;
                team.goldSpawner.spawnSpeedMultiplier = 2;
                team.goldSpawner.tier++;
            } else if (tier === 3) {
                team.emeraldSpawner.enabled = true;
            } else if (tier === 4) {
                team.ironSpawner.spawnSpeedMultiplier = 3;
                team.ironSpawner.tier++;
                team.goldSpawner.spawnSpeedMultiplier = 3;
                team.goldSpawner.tier++;
            }
        },
    },
};
