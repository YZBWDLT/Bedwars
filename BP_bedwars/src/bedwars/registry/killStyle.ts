// *-*-*-*-*-*-* 击杀样式注册表 *-*-*-*-*-*-*
// 记录所有可能的击杀样式。

import type { KillStyleData } from "../system/features/killStyle";

/** 所有的击杀样式设置，第一项为默认样式。 */
export const killStyles: KillStyleData[] = [
    // [debug] 这里暂时没有用语言文件键名，之后加，下同
    { id: "default", name: "默认" },
    { id: "flame", name: "火焰" },
    { id: "west", name: "西部" },
    { id: "glory", name: "光荣" },
    { id: "pirate", name: "海盗" },
    { id: "love", name: "爱情" },
    { id: "christmas", name: "圣诞老人工坊" },
    { id: "meme", name: "表情包" },
    { id: "pack", name: "打包" },
    { id: "newThreeKingdom", name: "新三国（原创）" },
];
