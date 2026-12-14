// *-*-*-*-*-*-* 击杀样式 *-*-*-*-*-*-*
// 定义击杀样式，并储存一个玩家的击杀样式管理器。

import { world, type Player, type RawMessage } from "@minecraft/server";
import * as lib from "../lib";
import type { BedwarsPlayer, BedwarsTeam } from "../main";
import { killStyles } from "../registry/killStyle";
import { informPlayer, DeathType } from "./bedwarsLib";
import { TeamType } from "./team";

/** 代表击杀样式的数据。 */
export interface KillStyleData {
    /** 击杀样式的 ID。 */
    id: string;

    /** 击杀样式的名称，应指定为语言文件键名。 */
    name: string;
}

/** 默认的击杀样式，为注册表中的第一项。 */
export const defaultKillStyle: KillStyleData = killStyles[0];

/** 代表一种击杀样式。 */
class KillStyle {
    constructor(data: KillStyleData) {
        this.id = data.id;
        this.name = data.name;
    }

    /** 击杀样式的 ID。 */
    readonly id: string;

    /** 击杀样式的语言文件键名。 */
    readonly name: string;

    // ===== 击杀玩家的消息 =====

    /** 获取击杀玩家的消息。 */
    getKillPlayerMessage(killerName: string, victimName: string, deathType: DeathType, hasBed = true): RawMessage | RawMessage[] {
        const killMessage: RawMessage = { translate: `message.kill.${deathType}.${this.id}`, with: [victimName, killerName] };
        // 被击杀的队伍已经没有床时，本次击杀为最终击杀
        if (!hasBed) return [killMessage, { translate: "message.finalKill" }];
        return killMessage;
    }

    /** 显示击杀玩家的消息。 */
    showKillPlayerMessage(killer: BedwarsPlayer, victim: BedwarsPlayer, deathType: DeathType): void {
        world.sendMessage(this.getKillPlayerMessage(killer.player.nameTag, victim.player.nameTag, deathType, victim.team?.bedIsExist));
    }

    // ===== 破坏床的消息 =====

    /** 获取破坏床的消息。
     * @param isSelfBed 是否为该队伍自己的床，如果是的话则返回「你的床 XXX」而非「X 队的床 XXX」。
     */
    getBedDestroyMessage(breakerName: string, team: TeamType, isSelfBed = false): RawMessage {
        if (isSelfBed)
            return {
                translate: `message.bedDestroyed.${this.id}`,
                with: { rawtext: [{ translate: "message.selfBed" }, { text: breakerName }] },
            };
        return {
            translate: `message.bedDestroyed.${this.id}`,
            with: {
                rawtext: [
                    { translate: "message.otherBed", with: { rawtext: [{ translate: `team.${team}` }] } },
                    { text: breakerName },
                ],
            },
        };
    }

    /** 显示破坏床的消息。 */
    showBedDestroyMessage(breaker: BedwarsPlayer, team: BedwarsTeam): void {
        // 对于被破坏床的队伍：提示标题，播放凋灵死亡音效，并显示自己的床被破坏的消息
        team.players.forEach(playerData => {
            const player = playerData.player;
            if (!player.isValid) return;
            lib.PlayerUtils.notify(player, {
                title: { translate: "title.bedDestroyed" },
                subtitle: { translate: "subtitle.bedDestroyed" },
                sound: "mob.wither.death",
                message: ["\n", this.getBedDestroyMessage(breaker.player.nameTag, team.id, true), "\n "],
            });
        });

        // 对于其他队伍和旁观玩家：播放末影龙音效（末影龙的音量很大，因此提高 12 格），并显示其他队伍的床被破坏的消息
        breaker.system.mode.map.getAllPlayerData({ excludeTeams: [team.id] }).forEach(playerData => {
            const player = playerData.player;
            if (!player.isValid) return;
            lib.PlayerUtils.notify(player, {
                sound: "mob.enderdragon.growl",
                soundOptions: { location: lib.Vector3Utils.add(player.location, 0, 12, 0) },
                message: ["\n", this.getBedDestroyMessage(breaker.player.nameTag, team.id), "\n "],
            });
        });
    }
}

/** 代表一个起床战争的击杀样式管理器。 */
class KillStyleManager {
    constructor() {}

    /** 击杀样式数据，键名代表玩家 ID，值为玩家使用的击杀样式。 */
    private readonly currentData: Map<string, KillStyle> = new Map();

    /** 获取击杀样式数据。传入无效 ID 时回退为默认样式。 */
    private getData(killStyleId?: string): KillStyleData {
        return killStyles.find(killStyle => killStyle.id === killStyleId) ?? defaultKillStyle;
    }

    /** 设置玩家的击杀样式。传入无效 ID 时回退为默认样式。 */
    set(player: Player, killStyleId?: string): KillStyle {
        // 校验是否为注册表中的有效设置，无效时使用默认样式
        const killStyleData = this.getData(killStyleId);
        player.setDynamicProperty("bedwars:killStyle", killStyleData.id);
        const killStyle = new KillStyle(killStyleData);
        this.currentData.set(player.id, killStyle);
        return killStyle;
    }

    /** 获取玩家的击杀样式。 */
    get(player: Player): KillStyle {
        // 优先使用已缓存的设置
        const cachedKillStyle = this.currentData.get(player.id);
        if (cachedKillStyle) return cachedKillStyle;

        // 没有缓存时，查询玩家保存的设置，然后直接应用之
        const savedId = player.getDynamicProperty("bedwars:killStyle") as string | undefined;
        return this.set(player, savedId);
    }

    /** 对玩家展示设置 UI。 */
    show(player: Player): void {
        /** 当前使用的击杀样式。 */
        const currentStyle = this.get(player);

        /** 显示指定击杀样式的效果预览页。 */
        const previewPage = async (killStyleId: string, killStyleName: string) => {
            const previewForm = new lib.CustomForm(player, `${killStyleName} 效果预览`, "action");
            previewForm
                .header(`${killStyleName} 效果预览`)
                .button(
                    "确认",
                    () => {
                        this.set(player, killStyleId);
                        informPlayer(player, { translate: "message.killStyle.success", with: [killStyleName] });
                    },
                    { imageDetails: { imageSrc: "textures/ui/confirm" } },
                )
                .divider();

            // 挨个预览各类死亡消息
            const killStyle = new KillStyle(this.getData(killStyleId));
            const deathTypes: DeathType[] = [
                DeathType.BeKilled,
                DeathType.BeKilledVoid,
                DeathType.BeShot,
                DeathType.BeKilledFall,
                DeathType.BeKilledGolem,
            ];
            deathTypes.forEach(deathType => {
                previewForm.label(killStyle.getKillPlayerMessage(player.name, "§c玩家", deathType) as RawMessage);
            });
            previewForm.label(killStyle.getBedDestroyMessage(`§9${player.name}`, TeamType.Red));

            const reason = await previewForm.show();
            // 未确认即关闭时，回到样式选择页
            if (reason !== lib.ScreenClosedReason.UserBusy) this.show(player);
        };

        const mainForm = new lib.CustomForm(player, "击杀样式设置", "action");
        mainForm
            .header("击杀样式设置")
            .label("当你击杀玩家或破坏床时，都会显示一条独特的击杀信息！")
            .label("§7点击任意样式，可以预览这些击杀信息。")
            .label(`当前使用的样式：§a${currentStyle.name}`)
            .divider();

        // 每个击杀样式对应一个按钮，点击后进入效果预览页
        killStyles.forEach(style => {
            mainForm.button(style.id === currentStyle.id ? `${style.name}（当前）` : style.name, () => {
                mainForm.close();
                previewPage(style.id, style.name);
            });
        });

        mainForm.show();
    }
}

/** 代表一个起床战争的击杀样式玩家设置，只对特定玩家生效。 */
export const killStyleManager = new KillStyleManager();
