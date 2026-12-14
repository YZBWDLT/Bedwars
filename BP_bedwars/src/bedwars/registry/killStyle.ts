// *-*-*-*-*-*-* 击杀样式注册表 *-*-*-*-*-*-*
// 记录所有可能的击杀样式。

import type { KillStyleData } from "../system/killStyle";

/** 所有的击杀样式设置，键名为 ID，值为击杀样式数据。 */
export const killStyles: Record<string, KillStyleData> = {
    default: {
        name: "默认", // [debug] 这里暂时没有用语言文件键名，之后加，下同
    },
    flame: {
        name: "火焰",
    },
    west: {
        name: "西部",
    },
    glory: {
        name: "光荣",
    },
    pirate: {
        name: "海盗",
    },
    love: {
        name: "爱情",
    },
    christmas: {
        name: "圣诞老人工坊",
    },
    meme: {
        name: "表情包",
    },
    pack: {
        name: "打包",
    },
    newThreeKingdom: {
        name: "新三国（原创）",
    },
};
