// 地圖上的大型資料（行政區劃、族群、部落）。與首頁分開打包，首頁畫出來後才用 import() 載入，
// 避免這幾百 KB 的 JSON 擠在第一個長任務裡（手機 Lighthouse TBT）。
import territoriesData from "@/data/territories.json";
import indigenousGroupsData from "@/data/indigenous-groups.json";
import tribesData from "@/data/tribes.json";
import type { Territory } from "./territories";
import type { Tribe, IndigenousGroup } from "./indigenous";

export type MapData = { TERRITORIES: Territory[]; GROUPS: IndigenousGroup[]; TRIBES: Tribe[]; GROUP_COLORS: Record<string, string> };
const GROUPS = indigenousGroupsData.groups as unknown as IndigenousGroup[];
const data: MapData = {
  TERRITORIES: territoriesData.territories as unknown as Territory[],
  GROUPS,
  TRIBES: tribesData.tribes as unknown as Tribe[],
  GROUP_COLORS: Object.fromEntries(GROUPS.map((g) => [g.id, g.territory_color])),
};
export default data;
