import raw from "../data/inventions.json" with { type: "json" };
import eras from "../data/world-eras.json" with { type: "json" };

export type InventionSource = { title: string; url: string; scope: "world" | "taiwan" };
export type Invention = {
  id: string; name: string; name_en: string; emoji: string;
  year: number; approx: boolean; region: string; place?: string; summary: string;
  taiwan: { year: number | null; approx: boolean; note: string };
  sources: InventionSource[];
};
const DATA = raw as unknown as { regions_extra: { id: string; name: string }[]; inventions: Invention[] };
export const INVENTIONS: Invention[] = [...DATA.inventions].sort((a, b) => a.year - b.year);

/** 發明地區名稱：九個對照地區，加上「其他」 */
export const regionName = (inv: Invention): string =>
  inv.place ?? [...(eras.regions as { id: string; name: string }[]), ...DATA.regions_extra].find((r) => r.id === inv.region)?.name ?? inv.region;

/** 從首次出現到首次到台灣相差幾年；到台年份未知時為 null */
export const gapYears = (inv: Invention): number | null => (inv.taiwan.year == null ? null : inv.taiwan.year - inv.year);

/** 發明年份落在 [start, end) 內的項目（時代列用） */
export const inventionsInRange = (start: number, end: number) => INVENTIONS.filter((i) => i.year >= start && i.year < end);

/** 該年前後 span 年內的發明，離得近的在前，最多 max 項 */
export function inventionsNear(year: number, span = 30, max = 3): Invention[] {
  return INVENTIONS.filter((i) => Math.abs(i.year - year) <= span)
    .sort((a, b) => Math.abs(a.year - year) - Math.abs(b.year - year) || a.year - b.year)
    .slice(0, max);
}
