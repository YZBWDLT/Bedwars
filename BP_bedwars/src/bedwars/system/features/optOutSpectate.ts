// *-*-*-*-*-*-* 主动旁观 *-*-*-*-*-*-*
// 控制玩家的主动旁观设置。

import * as lib from "../../lib";
import { world, type Player } from "@minecraft/server";
import { informAllPlayers, informPlayer } from "../common";
import type { BedwarsGame } from "../game";

// #region 类型定义

/** 代表主动旁观的所有可能状态。 */
export enum OptOutSpectateState {
    /** 从不旁观。 */
    None = "none",

    /** 仅下局旁观。 */
    NextGame = "nextGame",

    /** 总是旁观。 */
    Always = "always",
}

// #endregion

// #region 主动旁观管理器

/** 代表一个起床战争的主动旁观管理器，控制和主动旁观相关的各种设置。 */
export class OptOutSpectateManager {
    constructor(game: BedwarsGame) {
        this.game = game;

        // 读取地图保存的主动旁观启用设置
        this.isEnabled = (world.getDynamicProperty("bedwars:optOutSpectateEnabled") as boolean | undefined) ?? true;
    }

    /** 此管理器使用的起床战争游戏。 */
    readonly game: BedwarsGame;

    // #region - 设置

    /** 是否启用了主动旁观。
     * - 如果启用（默认），在所有玩家的设置中都可以调整主动旁观设置；
     * - 如果禁用，无论玩家使用何种设置，都不能主动旁观。
     */
    isEnabled: boolean = true;

    /** 对玩家展示管理员设置 UI，可调控主动旁观设置。 */
    async showAdminSettings(player: Player, back: () => void) {
        const form = new lib.CustomForm(player, "旁观模式设置", "modal");
        form.header("主动旁观启用设置")
            .label("控制地图是否启用主动旁观。")
            .divider()
            .toggle("启用", value => (this.isEnabled = value), {
                default: this.isEnabled,
                tooltip: `开始游戏前是否允许玩家选择主动观战。当前值：§a${this.isEnabled}`,
            })
            .toggle(
                "恢复默认设置",
                value => {
                    if (value) this.isEnabled = true;
                },
                { tooltip: "将上述选项设置为我们预设的默认设置。", default: false },
            );

        const reason = await form.show();

        if (reason === lib.ScreenClosedReason.ServerClosed) {
            // 提示开启了主动旁观的玩家
            if (!this.isEnabled)
                lib.PlayerUtils.getAll().forEach(player => {
                    const savedState = this.getSaved(player);
                    if (savedState === OptOutSpectateState.NextGame)
                        informPlayer(player, "§c房主已关闭主动旁观。请注意，你将参加下一局的游戏！");
                    else if (savedState === OptOutSpectateState.Always)
                        informPlayer(player, "§c房主已关闭主动旁观。请注意，你将参加之后的游戏！");
                });

            // 保存设置
            world.setDynamicProperty("bedwars:optOutSpectateEnabled", this.isEnabled);
        }
        if (reason !== lib.ScreenClosedReason.UserBusy) back();
    }

    // #endregion

    // #region - 数据管理

    /** 设置玩家的主动旁观状态。 */
    set(player: Player, state: OptOutSpectateState) {
        player.setDynamicProperty("bedwars:optOutSpectate", state);
    }

    /** 获取玩家的主动旁观状态。 */
    get(player: Player): OptOutSpectateState {
        if (!this.isEnabled) return OptOutSpectateState.None;
        return this.getSaved(player);
    }

    /** 获取玩家已保存的主动旁观状态，不受「是否启用」影响。 */
    private getSaved(player: Player): OptOutSpectateState {
        return (player.getDynamicProperty("bedwars:optOutSpectate") as OptOutSpectateState | undefined) ?? OptOutSpectateState.None;
    }

    // #endregion

    // #region - 玩家 UI

    /** 对玩家展示主动旁观设置 UI。 */
    show(player: Player): void {
        /** 所有可选的旁观状态及其显示名称。 */
        const stateList = [
            { state: OptOutSpectateState.None, name: "不旁观" },
            { state: OptOutSpectateState.NextGame, name: "仅下局旁观" },
            { state: OptOutSpectateState.Always, name: "之后的所有游戏都旁观" },
        ];

        // 玩家当前的状态
        const currentState = this.get(player);
        const currentStateName = stateList.find(item => item.state === currentState)?.name ?? stateList[0].name;
        const form = new lib.CustomForm(player, "旁观模式设置", "action");
        form.header("旁观模式设置")
            .label("选择之后的游戏是否主动观战，选择的结果会对所有玩家公告。")
            .label("§7在选择了主动观战后，你将不能自主选队，当前已有的选队信息也将移除。")
            .label(`当前使用的设置：§a${currentStateName}`)
            .divider();

        // 每个状态对应一个按钮，点击后立即生效并公告
        stateList.forEach(({ name, state }) => {
            form.button(name, () => {
                form.close();

                this.set(player, state);
                const selectedStateName = stateList.find(item => item.state === state)?.name ?? stateList[0].name;
                informAllPlayers(`§6${player.name}§a已选择旁观模式：§6${selectedStateName}`);
                // 如果玩家开启了主动观战，则移除玩家的选队信息
                if (state !== OptOutSpectateState.None) this.game.teamSelectManager.setPlayer(player);
            });
        });

        form.show();
    }

    // #endregion
}

// #endregion
