// *-*-*-*-*-*-* 主动旁观 *-*-*-*-*-*-*
// 控制玩家的主动旁观设置。

import * as lib from "../lib";
import { world, type Player } from "@minecraft/server";
import { informPlayer } from "./bedwarsLib";

// ===== 玩家设置 =====

/** 代表主动旁观的所有可能状态。 */
export enum OptOutSpectateState {
    /** 从不旁观。 */
    None = "none",

    /** 仅下局旁观。 */
    NextGame = "nextGame",

    /** 总是旁观。 */
    Always = "always",
}

/** 代表一个起床战争的主动旁观管理器，控制和主动旁观相关的各种设置。 */
class optOutSpectateManager {
    constructor() {}

    /** 是否启用了主动旁观。
     * - 如果启用（默认），在所有玩家的设置中都可以调整主动旁观设置；
     * - 如果禁用，无论玩家使用何种设置，都不能主动旁观。
     */
    isEnabled: boolean = true;

    /** 设置玩家的主动旁观状态。 */
    set(player: Player, state: OptOutSpectateState) {
        player.setDynamicProperty("bedwars:optOutSpectate", state);
    }

    /** 获取玩家的主动旁观状态。 */
    get(player: Player): OptOutSpectateState {
        if (!this.isEnabled) return OptOutSpectateState.None;
        return (player.getDynamicProperty("bedwars:optOutSpectate") as OptOutSpectateState) ?? OptOutSpectateState.None;
    }

    /** 对玩家展示主动旁观设置 UI。 */
    show(player: Player) {
        // [TODO] 将 showSpectatorModeUI 按照本文件架构重新组织新增一个 UI
    }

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
                    if (optOutSpectate.get(player) === OptOutSpectateState.NextGame)
                        informPlayer(player, "§c房主已关闭主动旁观。请注意，你将参加下一局的游戏！");
                    else if (optOutSpectate.get(player) === OptOutSpectateState.Always)
                        informPlayer(player, "§c房主已关闭主动旁观。请注意，你将参加之后的游戏！");
                });

            // 保存设置
            world.setDynamicProperty("bedwars:optOutSpectateEnabled", this.isEnabled);
        }
        if (reason !== lib.ScreenClosedReason.UserBusy) back();
    }
}

/** 起床战争的主动旁观管理器，控制和主动旁观相关的各种设置。 */
export const optOutSpectate = new optOutSpectateManager();
