// 族群總覽與圖層篩選用的純函式
import type { IndigenousGroup, Tribe } from "./indigenous";
import type { Territory } from "./territories";

/** territories.json 的 type 欄位 -> 中文標籤（順序即圖層面板的順序） */
export const TERRITORY_TYPES: { type: string; label: string }[] = [
  { type: "colonial", label: "殖民政權" },
  { type: "uncontrolled", label: "未納入管轄" },
  { type: "prefecture", label: "府／州" },
  { type: "county", label: "縣" },
  { type: "subprefecture", label: "廳／直隸州" },
  { type: "municipality", label: "直轄市" },
  { type: "city", label: "市" },
  { type: "bureau", label: "管理局／軍管區" },
];
export const territoryTypeLabel = (type: string): string => TERRITORY_TYPES.find((x) => x.type === type)?.label ?? type;

/** 族群分類標籤 */
export const GROUP_CATEGORY_LABEL: Record<string, string> = { recognized: "政府認定", pingpu: "平埔族群", subgroup: "支系" };

/** 族群數量：全部從資料算 */
export function countGroups(groups: IndigenousGroup[]): { total: number; recognized: number; pingpu: number } {
  return { total: groups.length, recognized: groups.filter((g) => g.category === "recognized").length, pingpu: groups.filter((g) => g.category === "pingpu").length };
}

/** 依族群篩部落。ids 為空表示不篩 */
export function filterTribesByGroup<T extends Pick<Tribe, "group_id">>(tribes: T[], ids: readonly string[]): T[] {
  return ids.length ? tribes.filter((t) => ids.includes(t.group_id)) : tribes;
}
/** 依類型篩地區。types 為空表示不篩 */
export function filterTerritoriesByType<T extends Pick<Territory, "type">>(list: T[], types: readonly string[]): T[] {
  return types.length ? list.filter((t) => types.includes(t.type)) : list;
}
/** 各類型有幾個地區 */
export function countByType(list: Pick<Territory, "type">[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const t of list) out[t.type] = (out[t.type] ?? 0) + 1;
  return out;
}
/** 複選：有就移除、沒有就加入（不改原陣列） */
export function toggleIn<T>(list: readonly T[], v: T): T[] {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

/** 傳統領域的外框中心與跨度（度）。鏡頭用它把整個領域放在可見區中央 */
export function boundsOf(g: { coordinates: unknown }): { lat: number; lng: number; span: number } | null {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  const walk = (c: unknown): void => {
    if (!Array.isArray(c)) return;
    if (typeof c[0] === "number" && typeof c[1] === "number") {
      x0 = Math.min(x0, c[0]); x1 = Math.max(x1, c[0]); y0 = Math.min(y0, c[1]); y1 = Math.max(y1, c[1]);
    } else c.forEach(walk);
  };
  walk(g.coordinates);
  return Number.isFinite(x0) ? { lat: (y0 + y1) / 2, lng: (x0 + x1) / 2, span: Math.max(x1 - x0, y1 - y0) } : null;
}
