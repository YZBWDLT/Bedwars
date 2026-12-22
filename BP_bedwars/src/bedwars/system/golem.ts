// *-*-*-*-*-*-* 傀儡 *-*-*-*-*-*-*
// 控制游戏中各种傀儡的运行。
// 傀儡都是有死亡计时的，在游戏中，这个计时会通过 TextPrimitive 展现在这些实体的头顶。
// 到时之后将立刻杀死这些实体。
// 如果一名玩家被傀儡杀死，会显示是被谁的傀儡杀死。

import * as minecraft from "@minecraft/server";
import * as lib from "../lib";
import { TeamType } from "./common";
import type { BedwarsTeam } from "./team";
import type { BedwarsPlayer } from "./player";
import type { BedwarsGame } from "./game";
import type { BedwarsItem, BedwarsItemGolemDescription } from "./item";

/** 傀儡的生命信息。 */
export interface GolemData {
    /** 傀儡的信息。 */
    readonly entity: minecraft.Entity;

    /** 傀儡所属的队伍。 */
    readonly team: BedwarsTeam;

    /** 傀儡的主人。 */
    readonly owner: BedwarsPlayer;

    /** 傀儡当前的存活倒计时。单位：秒。 */
    lifeLeft: number;

    /** 傀儡的名称。返回绑定到傀儡的文本图元。 */
    nameTag: minecraft.TextPrimitive;

    /** 召唤该傀儡时使用的定义。 */
    readonly golemDescription: BedwarsItemGolemDescription;

    /** 上一次更新名称时显示的计时条格数，用于避免重复设置名称。 */
    displayedSegments: number;
}

/** 代表一个傀儡管理器。 */
export class GolemManager {
    constructor(game: BedwarsGame) {
        this.game = game;
    }

    /** 本局起床战争游戏。 */
    readonly game: BedwarsGame;

    /** 当前的所有傀儡信息。键为傀儡实体的 ID。 */
    private golems: Map<string, GolemData> = new Map();

    /** 向系统新增一只傀儡。 */
    add(item: BedwarsItem, owner: BedwarsPlayer, location: minecraft.Vector3): minecraft.Entity | undefined {
        // 如果给定的物品信息没有傀儡数据，直接终止
        const golemDescription = item.itemDefinition.description.golemData;
        if (!golemDescription) return;

        // 如果使用此物品的玩家为旁观者，直接终止
        const team = owner.team;
        if (!team) return;

        // 生成傀儡并绑定队伍数据
        const golemEntity = lib.EntityUtils.add(golemDescription.entityId, location);
        golemEntity.triggerEvent(`team_${team.id}`);

        // 为傀儡绑定一个文本图元作为名称
        const nameTag = lib.TextDisplayUtils.addEntity("", golemEntity);
        const golemData: GolemData = {
            entity: golemEntity,
            lifeLeft: golemDescription.maxLifeTime,
            displayedSegments: golemDescription.barSegments,
            team,
            owner,
            nameTag,
            golemDescription,
        };
        this.golems.set(golemEntity.id, golemData);
        nameTag.setText(this.getName(golemData));

        // 立刻让傀儡锁定离它最近的敌对玩家
        const nearestEnemy = this.getNearestEnemy(golemData);
        if (nearestEnemy) {
            golemEntity.applyDamage(0.01, {
                cause: minecraft.EntityDamageCause.entityAttack,
                damagingEntity: nearestEnemy.player,
            });
        }

        // 开始执行时间线
        this.startTimer();
        return golemEntity;
    }

    /** 获取傀儡信息。如果一个实体不是傀儡，则返回`undefined`。 */
    get(golemEntity: minecraft.Entity): GolemData | undefined {
        return this.golems.get(golemEntity.id);
    }

    /** 监听傀儡时间线。 */
    private startTimer() {
        lib.gameSystem.subscribeTimeline(
            "golemTimer",
            () => {
                this.golems.forEach((golemData, golemId) => {
                    const { entity, nameTag } = golemData;

                    // 如果实体已不存在，则移除该傀儡的信息
                    if (!entity.isValid) {
                        this.golems.delete(golemId);
                        return;
                    }

                    // 计时，当剩余的存活计时为 0 时，立刻杀死实体
                    golemData.lifeLeft--;
                    if (golemData.lifeLeft <= 0) {
                        this.golems.delete(golemId);
                        entity.kill();
                        return;
                    }

                    // 只有显示的格数发生变化时才更新名称
                    const remainingSegments = this.getRemainingSegments(golemData);
                    if (remainingSegments === golemData.displayedSegments) return;

                    golemData.displayedSegments = remainingSegments;
                    nameTag.setText(this.getName(golemData));
                });
                return this.golems.size > 0;
            },
            20,
        );
    }

    /** 获取傀儡剩余显示格数。 */
    private getRemainingSegments(golemData: GolemData): number {
        const { maxLifeTime, barSegments } = golemData.golemDescription;
        return Math.ceil((golemData.lifeLeft * barSegments) / maxLifeTime);
    }

    /** 获取傀儡的名称。 */
    private getName(golemData: GolemData): minecraft.RawMessage {
        const { team, golemDescription } = golemData;
        const { barSegments } = golemDescription;

        // 计算名称中的计时条
        const remainingSegments = this.getRemainingSegments(golemData);
        const timePassedColor = team.id === TeamType.Gray ? "§8" : "§7";
        const timerBar = "■".repeat(remainingSegments) + timePassedColor + "■".repeat(barSegments - remainingSegments);

        // 生成名称，实体名称使用原版实体的本地化键
        const entityNameId = golemDescription.entityId.replace(/^minecraft:/, "");
        return {
            rawtext: [
                {
                    text: `§8[§r${team.getTeamColor()}${timerBar}§8]\n§l${team.getTeamColor()}${team.getTeamName()}队 §r${team.getTeamColor()}`,
                },
                { translate: `entity.${entityNameId}.name` },
            ],
        };
    }

    /** 获取离傀儡最近的敌对玩家。 */
    private getNearestEnemy(golemData: GolemData): BedwarsPlayer | undefined {
        const { entity, team } = golemData;
        const location = entity.location;
        const maxDistanceSquared = 16 ** 2;
        return this.game
            .getPlayers({ includeDeadPlayer: false, excludeTeams: [team.id] })
            .map(playerData => ({
                playerData,
                distanceSquared: lib.Vector3Utils.distance(playerData.player.location, location, true),
            }))
            .filter(({ distanceSquared }) => distanceSquared <= maxDistanceSquared)
            .sort((data1, data2) => data1.distanceSquared - data2.distanceSquared)[0]?.playerData;
    }
}
