export type Era = { id: string; name: string; start: number; end: number; width: number; color: string; /** 時代內的分段錨點 [年, 位置 0~1]；省略時為等比例 */ anchors?: [number, number][] };

/**
 * 時代分段（年份採常見學術通說的分期；width 為時間軸像素寬度，非等比例）。
 * 史前 -30000..1624 共用一段固定寬度，內部以錨點壓縮刻度（舊石器、南島語族、公元後各佔一段），避免畫面被拉得過長。
 */
export const ERAS: Era[] = [
  // 時代色取自各時代的代表材質：陶土、熱蘭遮城磚、明鄭青花、清代土金、日治鳥居朱、戒嚴墨紫、民主化青灰、地震土灰、現代海藍
  { id: "prehistory", name: "原住民／史前", start: -30000, end: 1624, width: 520, color: "#8b6f47", anchors: [[-30000, 0], [-3000, 0.22], [200, 0.55], [1544, 0.78], [1624, 1]] },
  { id: "dutch-spanish", name: "荷西時期", start: 1624, end: 1662, width: 260, color: "#a8553f" },
  { id: "zheng", name: "鄭氏時期", start: 1662, end: 1683, width: 180, color: "#2f5f7f" },
  { id: "qing", name: "清治時期", start: 1683, end: 1895, width: 340, color: "#9c7a3c" },
  { id: "japan", name: "日治時期", start: 1895, end: 1945, width: 380, color: "#8e4a49" },
  { id: "martial-law", name: "二二八與戒嚴", start: 1945, end: 1987, width: 760, color: "#55506a", anchors: [[1945, 0], [1952, 0.5], [1960, 0.78], [1987, 1]] },
  { id: "democracy", name: "民主化", start: 1987, end: 1999, width: 220, color: "#476b6b" },
  { id: "quake", name: "九二一地震", start: 1999, end: 2000, width: 180, color: "#7a6a5a" },
  { id: "modern", name: "現代", start: 2000, end: 2030, width: 460, color: "#3f5a6e" },
];

export const TOTAL_WIDTH = ERAS.reduce((s, e) => s + e.width, 0);

/** 各時代左緣的像素位置 */
export const ERA_LEFTS: number[] = ERAS.reduce<number[]>((a, e, i) => (a.push(i ? a[i - 1] + ERAS[i - 1].width : 0), a), []);

export function eraIndexOf(year: number): number {
  const i = ERAS.findIndex((e) => year < e.end);
  return i < 0 ? ERAS.length - 1 : Math.max(0, i);
}

/** 年份 -> 時間軸 x（分段線性；超出範圍會夾在兩端） */
const anchorsOf = (e: Era): [number, number][] => e.anchors ?? [[e.start, 0], [e.end, 1]];
/** 分段線性內插：from 欄位 -> to 欄位（0 = 年、1 = 位置） */
function interp(a: [number, number][], v: number, from: 0 | 1): number {
  const to = 1 - from;
  let k = 0;
  while (k < a.length - 2 && v >= a[k + 1][from]) k++;
  const t = (v - a[k][from]) / (a[k + 1][from] - a[k][from]);
  return a[k][to] + Math.min(1, Math.max(0, t)) * (a[k + 1][to] - a[k][to]);
}
export function yearToX(year: number): number {
  const i = eraIndexOf(year);
  const e = ERAS[i];
  return ERA_LEFTS[i] + interp(anchorsOf(e), Math.max(e.start, year), 0) * e.width;
}

/** 時間軸 x -> 年份（yearToX 的反函數） */
export function xToYear(x: number): number {
  const cx = Math.min(TOTAL_WIDTH, Math.max(0, x));
  let i = ERAS.length - 1;
  while (i > 0 && cx < ERA_LEFTS[i]) i--;
  const e = ERAS[i];
  return interp(anchorsOf(e), Math.min(1, Math.max(0, (cx - ERA_LEFTS[i]) / e.width)), 1);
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

/**
 * 上一件／下一件。events 需已依年份排序。
 * 「全部」模式在所有事件間移動；單一時代模式走到該時代邊緣時，跳到相鄰時代（略過沒有事件的時代）的第一件／最後一件。
 * 整條時間軸的頭尾回傳 null（箭頭才禁用）。回傳的 eraId 為應切換到的篩選。
 */
export function stepEvent<T extends { id: string; era: string }>(events: T[], selectedId: string, eraId: string, d: 1 | -1): { id: string; eraId: string } | null {
  const cur = events.find((e) => e.id === selectedId);
  if (!cur) return null;
  if (eraId === ALL || !eraById(eraId)) {
    const n = events[events.indexOf(cur) + d];
    return n ? { id: n.id, eraId } : null;
  }
  const inEra = eventsInEra(events, eraId);
  const n = inEra[inEra.indexOf(cur) + d];
  if (n) return { id: n.id, eraId };
  for (let i = ERAS.findIndex((e) => e.id === eraId) + d; i >= 0 && i < ERAS.length; i += d) {
    const list = eventsInEra(events, ERAS[i].id);
    if (list.length) return { id: (d > 0 ? list[0] : list[list.length - 1]).id, eraId: ERAS[i].id };
  }
  return null;
}
