// *-*-*-*-*-*-* 地图注册表 *-*-*-*-*-*-*
// 记录所有的地图。

import type { MapData } from "../system/map";
import { cryptic } from "./map/twoTeam/cryptic";
import { frost } from "./map/twoTeam/frost";
import { garden } from "./map/twoTeam/garden";
import { lionTemple } from "./map/twoTeam/lionTemple";
import { picnic as twoTeamPicnic } from "./map/twoTeam/picnic";
import { ruins } from "./map/twoTeam/ruins";
import { aquarium } from "./map/fourTeam/aquarium";
import { archway } from "./map/fourTeam/archway";
import { ashore } from "./map/fourTeam/ashore";
import { boletum } from "./map/fourTeam/boletum";
import { carapace } from "./map/fourTeam/carapace";
import { chained } from "./map/fourTeam/chained";
import { eastwood } from "./map/fourTeam/eastwood";
import { invasion } from "./map/fourTeam/invasion";
import { lectus } from "./map/fourTeam/lectus";
import { obelisk } from "./map/fourTeam/obelisk";
import { orchid } from "./map/fourTeam/orchid";
import { picnicFourTeam } from "./map/fourTeam/picnic";
import { stonekeep } from "./map/fourTeam/stonekeep";
import { swashbuckle } from "./map/fourTeam/swashbuckle";
import { amazon } from "./map/eightTeam/amazon";
import { deadwood } from "./map/eightTeam/deadwood";
import { glacier } from "./map/eightTeam/glacier";
import { lighthouse } from "./map/eightTeam/lighthouse";
import { playground } from "./map/eightTeam/playground";
import { rooftop } from "./map/eightTeam/rooftop";
import { waterfall } from "./map/eightTeam/waterfall";
import { picnicCapture } from "./map/capture/picnic";

/** 所有的 2 队地图。 */
export const twoTeamMaps: Record<string, MapData> = {
    cryptic: cryptic,
    frost: frost,
    garden: garden,
    lionTemple: lionTemple,
    picnic: twoTeamPicnic,
    ruins: ruins,
};

/** 所有的 4 队地图。 */
export const fourTeamMaps: Record<string, MapData> = {
    aquarium: aquarium,
    archway: archway,
    ashore: ashore,
    boletum: boletum,
    carapace: carapace,
    chained: chained,
    eastwood: eastwood,
    invasion: invasion,
    lectus: lectus,
    obelisk: obelisk,
    orchid: orchid,
    picnic: picnicFourTeam,
    stonekeep: stonekeep,
    swashbuckle: swashbuckle,
};

/** 所有的 8 队地图。 */
export const eightTeamMaps: Record<string, MapData> = {
    amazon: amazon,
    deadwood: deadwood,
    glacier: glacier,
    lighthouse: lighthouse,
    playground: playground,
    rooftop: rooftop,
    waterfall: waterfall,
};

/** 所有的 2 队夺点模式地图。 */
export const twoTeamCaptureMaps: Record<string, MapData> = {
    picnic: picnicCapture,
};
