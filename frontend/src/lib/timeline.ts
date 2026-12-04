export type Era = { id: string; name: string; start: number; end: number; width: number; color: string };

/**
 * 時代分段（年份採常見學術通說的分期；width 為時間軸像素寬度，非等比例）。
 * 史前 -3000..1624 共用一段固定寬度（壓縮刻度），避免畫面被拉得過長。
 */
export const ERAS: Era[] = [
  { id: "prehistory", name: "原住民／史前", start: -3000, end: 1624, width: 360, color: "#8fb98a" },
  { id: "dutch-spanish", name: "荷西時期", start: 1624, end: 1662, width: 220, color: "#6aa7c9" },
  { id: "zheng", name: "鄭氏時期", start: 1662, end: 1683, width: 180, color: "#c98f6a" },
  { id: "qing", name: "清治時期", start: 1683, end: 1895, width: 440, color: "#c9b36a" },
  { id: "japan", name: "日治時期", start: 1895, end: 1945, width: 320, color: "#d17f8f" },
  { id: "martial-law", name: "二二八與戒嚴", start: 1945, end: 1987, width: 340, color: "#9a8cc4" },
  { id: "democracy", name: "民主化", start: 1987, end: 1999, width: 220, color: "#5fb3a6" },
  { id: "quake", name: "九二一地震", start: 1999, end: 2000, width: 180, color: "#b87a7a" },
  { id: "modern", name: "現代", start: 2000, end: 2030, width: 280, color: "#7fa3d9" },
];

export const TOTAL_WIDTH = ERAS.reduce((s, e) => s + e.width, 0);

/** 各時代左緣的像素位置 */
export const ERA_LEFTS: number[] = ERAS.reduce<number[]>((a, e, i) => (a.push(i ? a[i - 1] + ERAS[i - 1].width : 0), a), []);

export function eraIndexOf(year: number): number {
  const i = ERAS.findIndex((e) => year < e.end);
  return i < 0 ? ERAS.length - 1 : Math.max(0, i);
}

/** 年份 -> 時間軸 x（分段線性；超出範圍會夾在兩端） */
export function yearToX(year: number): number {
  const i = eraIndexOf(year);
  const e = ERAS[i];
  const t = Math.min(1, Math.max(0, (year - e.start) / (e.end - e.start)));
  return ERA_LEFTS[i] + t * e.width;
}

/** 時間軸 x -> 年份（yearToX 的反函數） */
export function xToYear(x: number): number {
  const cx = Math.min(TOTAL_WIDTH, Math.max(0, x));
  let i = ERAS.length - 1;
  while (i > 0 && cx < ERA_LEFTS[i]) i--;
  const e = ERAS[i];
  return e.start + ((cx - ERA_LEFTS[i]) / e.width) * (e.end - e.start);
}

export const formatYear = (y: number) => (y < 0 ? `前${-y}年` : `${y}年`);

/** 時代篩選：ALL 表示全部 */
export const ALL = "all";
export const eraById = (id: string) => ERAS.find((e) => e.id === id);
/** 只留下屬於該時代的事件；ALL 或未知 id 回傳全部 */
export function eventsInEra<T extends { era: string }>(events: T[], eraId: string): T[] {
  const era = eraById(eraId);
  return era ? events.filter((e) => e.era === era.name) : events;
}
/** 時間軸 x -> 該位置所屬時代 id */
export const eraIdAtX = (x: number) => ERAS[eraIndexOf(xToYear(x))].id;
