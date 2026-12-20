// *-*-*-*-*-*-* 团队升级注册表 *-*-*-*-*-*-*
// 记录所有的团队升级。

import * as lib from "../lib";
import { EnchantmentType, Player, system } from "@minecraft/server";
import type { BedwarsTeam, TeamTrapDefinition, TeamUpgradeDefinition } from "../system/team";
import { ModeType, ResourceType, warnPlayer } from "../system/common";

/** 所有的团队升级。 */
export const teamUpgrades: Record<string, TeamUpgradeDefinition> = {
    /** 锋利附魔。 */
    sharpenedSwords: {
        description: {
            id: "sharpenedSwords",
        },
        shopData: {
            iconId: "bedwars:upgrade_sharpened_swords",
            description: [{ text: "你方所有成员的剑和斧将永久获得锋利I附魔！" }],
            tiers: [
                {
                    price: { resource: ResourceType.Diamond, amount: 8 },
                    priceInSolo: { resource: ResourceType.Diamond, amount: 4 },
                },
            ],
        },
        components: {
            applyEnchantments: upgrade => {
                return { level: upgrade.currentTier, type: new EnchantmentType("sharpness") };
            },
        },
    },

    /** 盔甲强化。 */
    reinforcedArmor: {
        description: {
            id: "reinforcedArmor",
        },
        shopData: {
            iconId: "bedwars:upgrade_reinforced_armor",
            description: [{ text: "己方所有成员的盔甲将永久获得保护附魔！" }],
            tiers: [
                {
                    price: { resource: ResourceType.Diamond, amount: 5 },
                    priceInSolo: { resource: ResourceType.Diamond, amount: 2 },
                    tierDescription: [{ text: "保护 I" }],
                },
                {
                    price: { resource: ResourceType.Diamond, amount: 10 },
                    priceInSolo: { resource: ResourceType.Diamond, amount: 4 },
                    tierDescription: [{ text: "保护 II" }],
                },
                {
                    price: { resource: ResourceType.Diamond, amount: 20 },
                    priceInSolo: { resource: ResourceType.Diamond, amount: 8 },
                    tierDescription: [{ text: "保护 III" }],
                },
                {
                    price: { resource: ResourceType.Diamond, amount: 30 },
                    priceInSolo: { resource: ResourceType.Diamond, amount: 16 },
                    tierDescription: [{ text: "保护 IV" }],
                },
            ],
        },
        components: {
            applyEnchantments: upgrade => {
                return { level: upgrade.currentTier, type: new EnchantmentType("protection") };
            },
        },
    },

    /** 治愈池。 */
    healPool: {
        description: {
            id: "healPool",
        },
        shopData: {
            iconId: "minecraft:beacon",
            description: [{ text: "基地附近的队伍成员将获得生命恢复效果！" }],
            tiers: [
                {
                    price: { resource: ResourceType.Diamond, amount: 3 },
                    priceInSolo: { resource: ResourceType.Diamond, amount: 1 },
                },
            ],
        },
        components: {
            applyEffect: upgrade => {
                return { effectId: "regeneration", amplifier: 0, range: upgrade.game.map.healPoolRadius };
            },
        },
    },

    /** 疯狂矿工。 */
    maniacMiner: {
        description: {
            id: "maniacMiner",
        },
        shopData: {
            iconId: "bedwars:upgrade_maniac_miner",
            description: [{ text: "己方所有成员获得永久急迫效果！" }],
            tiers: [
                {
                    price: { resource: ResourceType.Diamond, amount: 4 },
                    priceInSolo: { resource: ResourceType.Diamond, amount: 2 },
                    tierDescription: [{ text: "急迫 I" }],
                },
                {
                    price: { resource: ResourceType.Diamond, amount: 6 },
                    priceInSolo: { resource: ResourceType.Diamond, amount: 4 },
                    tierDescription: [{ text: "急迫 II" }],
                },
            ],
        },
        components: {
            applyEffect: upgrade => {
                return { effectId: "haste", amplifier: upgrade.currentTier - 1 };
            },
        },
    },

    /** 锻炉。 */
    forge: {
        description: {
            id: "forge",
        },
        shopData: {
            iconId: "minecraft:furnace",
            description: [{ text: "升级你岛屿资源池的生成速度和最大容量。" }],
            tiers: [
                {
                    price: { resource: ResourceType.Diamond, amount: 4 },
                    priceInSolo: { resource: ResourceType.Diamond, amount: 2 },
                    tierDescription: [{ text: "+50%资源" }],
                },
                {
                    price: { resource: ResourceType.Diamond, amount: 8 },
                    priceInSolo: { resource: ResourceType.Diamond, amount: 4 },
                    tierDescription: [{ text: "+100%资源" }],
                },
                {
                    price: { resource: ResourceType.Diamond, amount: 12 },
                    priceInSolo: { resource: ResourceType.Diamond, amount: 6 },
                    tierDescription: [{ text: "生成绿宝石" }],
                },
                {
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
    },

    /** 缓冲靴子。 */
    cushionedBoots: {
        description: {
            id: "cushionedBoots",
        },
        shopData: {
            iconId: "bedwars:upgrade_cushioned_boots",
            description: [{ text: "你队伍的靴子获得了永久摔落缓冲！" }],
            tiers: [
                {
                    price: { resource: ResourceType.Diamond, amount: 2 },
                    priceInSolo: { resource: ResourceType.Diamond, amount: 1 },
                    tierDescription: [{ text: "摔落缓冲 I" }],
                },
                {
                    price: { resource: ResourceType.Diamond, amount: 4 },
                    priceInSolo: { resource: ResourceType.Diamond, amount: 2 },
                    tierDescription: [{ text: "摔落缓冲 II" }],
                },
            ],
        },
        components: {
            applyEnchantments: upgrade => {
                return { level: upgrade.currentTier, type: new EnchantmentType("feather_falling") };
            },
        },
    },

    /** 末影龙增益。 */
    dragonBuff: {
        description: {
            id: "dragonBuff",
        },
        shopData: {
            iconId: "minecraft:dragon_egg",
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
    },
};

/** 对队内的所有玩家广播陷阱消息。
 * @param trapSnakeCaseId 需要输入陷阱 ID 对应的下划线形式，例如：`blindnessTrap` -> `blindness_trap`。
 */
function broadcastTrapMessage(team: BedwarsTeam, trapSnakeCaseId: string) {
    team.game.getPlayers({ includeTeams: [team.id] }).forEach(playerData => {
        lib.PlayerUtils.notify(playerData.player, {
            title: { translate: "title.trapTriggered" },
            subtitle: {
                translate: "subtitle.trapTriggered",
                with: { rawtext: [{ translate: `message.bedwars:upgrade_${trapSnakeCaseId}` }] },
            },
        });
        warnPlayer(playerData.player, {
            translate: "message.trapTriggered",
            with: { rawtext: [{ translate: `message.bedwars:upgrade_${trapSnakeCaseId}` }] },
        });
    });
}

/** 所有的团队陷阱。 */
export const teamTraps: Record<string, TeamTrapDefinition> = {
    /** 失明陷阱。 */
    blindnessTrap: {
        description: {
            id: "blindnessTrap",
        },
        shopData: {
            description: [{ text: "造成失明与缓慢效果，持续8秒。" }],
            iconId: "minecraft:tripwire_hook",
        },
        components: {
            onEnemyEntered: (enemy, trap) => {
                broadcastTrapMessage(trap.team, "blindness_trap");
                enemy.player.addEffect("blindness", 160);
                enemy.player.addEffect("slowness", 160);
            },
        },
    },

    /** 反击陷阱。 */
    counterOffensiveTrap: {
        description: {
            id: "counterOffensiveTrap",
        },
        shopData: {
            description: [{ text: "赋予基地附近的队友速度 II 与跳跃提升 II" }, { text: "效果，持续15秒。" }],
            iconId: "minecraft:feather",
        },
        components: {
            onEnemyEntered: (enemy, trap) => {
                const team = trap.team;
                broadcastTrapMessage(team, "counter_offensive_trap");
                // 对在床附近的玩家施加效果
                trap.game
                    .getPlayers({ includeTeams: [team.id] })
                    .filter(alivePlayer => lib.EntityUtils.isNearby(alivePlayer.player, team.bedLocation, 25))
                    .forEach(alivePlayer => {
                        alivePlayer.player.addEffect("jump_boost", 300, { amplifier: 1 });
                        alivePlayer.player.addEffect("speed", 300, { amplifier: 1 });
                    });
            },
        },
    },

    /** 显影陷阱。 */
    revealTrap: {
        description: {
            id: "revealTrap",
        },
        shopData: {
            description: [{ text: "显示隐身的玩家，" }, { text: "及其名称与队伍名。" }],
            iconId: "minecraft:redstone_torch",
        },
        components: {
            onEnemyEntered: (enemy, trap) => {
                /** 向玩家播放报警音效 */
                const playsound = async (player: Player) => {
                    // 合计播放 28 次循环，每次循环播放 1 低 1 高两种音效
                    for (let i = 0; i < 28; i++) {
                        player.playSound("note.pling", { pitch: 1.5, location: player.location });
                        await system.waitTicks(2);
                        player.playSound("note.pling", { pitch: 1.7, location: player.location });
                        await system.waitTicks(2);
                    }
                };

                // 对入侵者播放音效，并移除入侵者的隐身效果
                playsound(enemy.player);
                enemy.player.removeEffect("invisibility");

                // 对本队玩家播放音效，设置标题并在聊天栏提醒玩家
                trap.game.getPlayers({ includeTeams: [trap.team.id] }).forEach(player => {
                    playsound(player.player);
                    lib.PlayerUtils.notify(player.player, {
                        title: { translate: "title.trapTriggered.revealTrap" },
                        subtitle: {
                            translate: "subtitle.trapTriggered.revealTrap",
                            with: [`${enemy.team?.getTeamNameWithColor()}`, `${enemy.player.nameTag}`],
                        },
                    });
                    warnPlayer(player.player, {
                        translate: "message.trapTriggered.revealTrap",
                        with: [`${enemy.team?.getTeamNameWithColor()}`, `${enemy.player.nameTag}`],
                    });
                });
            },
        },
    },

    /** 挖掘疲劳陷阱。 */
    minerFatigueTrap: {
        description: {
            id: "minerFatigueTrap",
        },
        shopData: {
            description: [{ text: "造成挖掘疲劳效果，持续8秒。" }],
            iconId: "minecraft:iron_pickaxe",
        },
        components: {
            onEnemyEntered: (enemy, trap) => {
                broadcastTrapMessage(trap.team, "miner_fatigue_trap");
                enemy.player.addEffect("mining_fatigue", 200);
            },
        },
    },
};
