// *-*-*-*-*-*-* 击杀样式 *-*-*-*-*-*-*
// 定义击杀样式，并储存一个玩家的击杀样式管理器。

import type { Player, RawMessage } from "@minecraft/server";
import type { BedwarsPlayer } from "../main";

/** 代表击杀样式的数据。 */
export interface KillStyleData {
    /** 击杀样式的名称，应指定为语言文件键名。 */
    name: string;
}

/** 代表一种击杀样式。 */
class KillStyle {
    constructor(id: string, data: KillStyleData) {
        this.id = id;
    }

    /** 击杀样式的 ID。 */
    readonly id: string;

    /** 击杀样式的语言文件键名。 */
    readonly name: string;

    // ===== 击杀玩家的消息 =====

    /** 获取击杀玩家的消息。 */
    getKillPlayerMessage(killer: BedwarsPlayer, victim: BedwarsPlayer): RawMessage {
        // [TODO] 根据两位玩家的队伍，只返回一个 RawMessage，用于其他函数调用
        // 需要从 main.ts 迁移过来
    }

    /** 显示击杀玩家的消息。 */
    showKillPlayerMessage(killer: BedwarsPlayer, victim: BedwarsPlayer) {
        // [TODO] 根据两位玩家的队伍，对世界播放特有的击杀消息
        // 需要从 main.ts 迁移过来
    }

    // ===== 破坏床的消息 =====

    /** 获取破坏床的消息。 */
    getBedDestroyMessage(breaker: BedwarsPlayer): RawMessage {
        // [TODO] 根据破坏者的队伍，只返回一个 RawMessage，用于其他函数调用
        // 需要从 main.ts 迁移过来
    }

    /** 显示破坏床的消息。 */
    showBedDestroyMessage(breaker: BedwarsPlayer) {
        // [TODO] 根据破坏者的队伍，对世界播放特有的破坏床的消息
        // 需要从 main.ts 迁移过来
    }
}

/** 代表一个起床战争的击杀样式管理器。 */
class KillStyleManager {
    constructor() {}

    /** 击杀样式数据，键名代表玩家 ID，值为玩家使用的击杀样式。 */
    private readonly currentData: Map<string, KillStyle> = new Map();

    /** 设置玩家的击杀样式。 */
    set(player: Player, killStyleId: string) {
        player.setDynamicProperty("bedwars:killStyle", killStyleId);

        // [TODO] 这里首先需要判定保存的设置是否是注册表中的有效设置，
        // 如果不是的话则需要使用默认设置 default（这个可以保证一定存在）并保存
        // 如果存在的话则向玩家的 "bedwars:killStyle" 动态属性中保存击杀样式 ID
    }

    /** 获取玩家的击杀样式。 */
    get(player: Player): KillStyle {
        // [TODO] 首先查询 currentData 中有没有玩家的设置：
        // - 如果有：直接返回这个 KillStyle；
        // - 如果没有，获取玩家的 "bedwars:killStyle" 动态属性，检查玩家保存的击杀样式是否有效
        //     - 如果没有已保存的动态属性，或者已保存的动态属性不是注册表中的有效设置，
        //       set 一个 default 的击杀样式，然后向 currentData 新增设置，最后返回这个设置
        //     - 如果有已保存的有效设置，向 currentData 新增这个设置，最后返回这个设置
    }

    /** 对玩家展示设置 UI。 */
    show(player: Player) {
        // [TODO] 将 showKillStyleUI 按照本文件架构重新组织新增一个 UI
    }
}

/** 代表一个起床战争的击杀样式玩家设置，只对特定玩家生效。 */
export const killStyleManager = new KillStyleManager();
