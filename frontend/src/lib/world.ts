import raw from "../data/world.json" with { type: "json" };

export type WorldSegment = { start: number; end: number; label: string; label_en?: string; note?: string };
export type RegionId = "china" | "japan" | "europe" | "americas";
export const REGIONS: { id: RegionId; name: string }[] = [
  { id: "china", name: "中國" }, { id: "japan", name: "日本" }, { id: "europe", name: "歐洲" }, { id: "americas", name: "美洲" },
];
export const WORLD = raw as unknown as { regions: Record<RegionId, WorldSegment[]>; sources: { title: string; url: string }[] };

/** 區段含 start、不含 end；超出範圍時夾到首尾 */
export function segmentAt(segs: WorldSegment[], year: number): WorldSegment {
  const s = segs.find((x) => year >= x.start && year < x.end);
  return s ?? (year < segs[0].start ? segs[0] : segs[segs.length - 1]);
}
/** 同一年份，四個地區各自的時期／政權 */
export function worldAt(year: number) {
  return REGIONS.map((r) => ({ ...r, seg: segmentAt(WORLD.regions[r.id], year) }));
}
