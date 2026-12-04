import raw from "../data/world-eras.json" with { type: "json" };

/** 世界對照：列是台灣時代（史前分四段），欄是地區。start/end 為該格所述時期起訖年（負數為公元前）。 */
export type EraCell = { name: string; lead: string; years: string; start: number; end: number; event: string; src: string[] };
export type EraRow = { id: string; eraId: string; label: string; years: string; start: number; end: number };
export type EraRegion = { id: string; name: string };
export type EraSource = { title: string; url: string };
export const WORLD_ERAS = raw as unknown as {
  rows: EraRow[]; regions: EraRegion[]; sources: Record<string, EraSource>; cells: Record<string, Record<string, EraCell>>;
};

/** 該時代對應的列（史前有四列） */
export const rowsOfEra = (eraId: string) => WORLD_ERAS.rows.filter((r) => r.eraId === eraId);
/** 目前應高亮的列：同一時代內挑含該年份的列；找不到就取第一列。eraId 無效回傳 undefined */
export function currentRow(eraId: string, year: number): EraRow | undefined {
  const rs = rowsOfEra(eraId);
  return rs.find((r) => year >= r.start && year < r.end) ?? rs[0];
}
export const cellSources = (c: EraCell): EraSource[] => c.src.map((k) => WORLD_ERAS.sources[k]).filter(Boolean);
