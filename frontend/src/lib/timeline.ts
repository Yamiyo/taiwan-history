type Anchors = [number, number][];
export type SubEra = { id: string; name: string; start: number; end: number; width: number; color: string; /** 子時期內的分段錨點 [年, 位置 0~1]；省略時為等比例 */ anchors?: Anchors };
export type Era = { id: string; name: string; start: number; end: number; width: number; color: string; /** 時代內的分段錨點 [年, 位置 0~1]；省略時為等比例 */ anchors?: Anchors; /** 子時期（只有中華民國時期有）；寬度加總 = 時代寬度 */ subs?: SubEra[] };

/**
 * 中華民國時期（1945–今）的子時期。分期採常見通說：
 * 戰後與戒嚴 1945–1987（至 1987 年 7 月解嚴）、民主化 1987–2000（解嚴到 2000 年第一次政黨輪替；1996 總統直選、1999 九二一地震都在此段）、現代 2000–今。
 */
export const ROC_SUBS: SubEra[] = [
  { id: "martial-law", name: "戰後與戒嚴", start: 1945, end: 1987, width: 760, color: "#55506a", anchors: [[1945, 0], [1952, 0.5], [1960, 0.78], [1987, 1]] },
  { id: "democracy", name: "民主化", start: 1987, end: 2000, width: 400, color: "#476b6b" },
  { id: "modern", name: "現代", start: 2000, end: 2030, width: 460, color: "#3f5a6e" },
];
const ROC_WIDTH = ROC_SUBS.reduce((s, e) => s + e.width, 0);
/** 子時期錨點接成整個中華民國時期的錨點（同年的重複點只留一個） */
const ROC_ANCHORS: Anchors = (() => {
  const out: Anchors = [];
  let x = 0;
  for (const s of ROC_SUBS) {
    for (const [y, p] of s.anchors ?? [[s.start, 0], [s.end, 1]] as Anchors) if (!out.length || out[out.length - 1][0] !== y) out.push([y, (x + p * s.width) / ROC_WIDTH]);
    x += s.width;
  }
  return out;
})();

/**
 * 時代分段（年份採常見學術通說的分期；width 為時間軸像素寬度，非等比例）。
 * 史前 -30000..1624 共用一段固定寬度，內部以錨點壓縮刻度（舊石器、南島語族、公元後各佔一段），避免畫面被拉得過長。
 */
export const ERAS: Era[] = [
  // 時代色取自各時代的代表材質：陶土、熱蘭遮城磚、明鄭青花、清代土金、日治鳥居朱、中華民國靛藍（子時期：戒嚴墨紫、民主化青灰、現代海藍）
  { id: "prehistory", name: "原住民／史前", start: -30000, end: 1624, width: 520, color: "#8b6f47", anchors: [[-30000, 0], [-3000, 0.22], [200, 0.55], [1544, 0.78], [1624, 1]] },
  { id: "dutch-spanish", name: "荷西時期", start: 1624, end: 1662, width: 260, color: "#a8553f" },
  { id: "zheng", name: "鄭氏時期", start: 1662, end: 1683, width: 180, color: "#2f5f7f" },
  { id: "qing", name: "清治時期", start: 1683, end: 1895, width: 340, color: "#9c7a3c" },
  { id: "japan", name: "日治時期", start: 1895, end: 1945, width: 380, color: "#8e4a49" },
  { id: "roc", name: "中華民國時期", start: 1945, end: 2030, width: ROC_WIDTH, color: "#44507a", anchors: ROC_ANCHORS, subs: ROC_SUBS },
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

/** 時代篩選：ALL 表示全部。篩選 id 可以是時代，也可以是子時期 */
export const ALL = "all";
export const eraById = (id: string): Era | SubEra | undefined => ERAS.find((e) => e.id === id) ?? ROC_SUBS.find((e) => e.id === id);
/** 子時期所屬的時代（時代本身回傳自己） */
export const topEraOf = (id: string): Era | undefined => ERAS.find((e) => e.id === id || e.subs?.some((s) => s.id === id));
export const isSubEra = (id: string) => ROC_SUBS.some((s) => s.id === id);
/** 年份所屬子時期（沒有子時期的時代回傳 undefined） */
export const subEraAt = (year: number): SubEra | undefined => (year >= ROC_SUBS[0].start ? ROC_SUBS.find((s) => year < s.end) ?? ROC_SUBS.at(-1) : undefined);
type EraTagged = { era: string; year?: number; sub_era?: string };
/** 事件是否屬於該時代／子時期篩選（ALL 與未知 id 視為屬於） */
export function inEraScope(e: EraTagged, eraId: string): boolean {
  const era = eraById(eraId);
  if (!era) return true;
  return isSubEra(eraId) ? e.sub_era === era.name : e.era === era.name;
}
/** 只留下屬於該時代／子時期的事件；ALL 或未知 id 回傳全部 */
export function eventsInEra<T extends EraTagged>(events: T[], eraId: string): T[] {
  return eraById(eraId) ? events.filter((e) => inEraScope(e, eraId)) : events;
}
/** 時間軸 x -> 該位置所屬時代 id；目前篩選是子時期、且仍在同一時代內時，回傳該位置的子時期 */
export function eraIdAtX(x: number, current?: string): string {
  const year = xToYear(x);
  const top = ERAS[eraIndexOf(year)];
  if (top.subs && current && isSubEra(current)) return subEraAt(year)!.id;
  return top.id;
}
/** 選了某事件後，篩選應該變成什麼：事件仍在目前篩選內就不動；篩選是子時期時換成事件的子時期，否則換成事件的時代 */
export function eraIdForEvent(e: EraTagged, current: string): string {
  if (current === ALL || inEraScope(e, current)) return current;
  const top = ERAS.find((x) => x.name === e.era);
  if (!top) return current;
  const sub = top.subs && isSubEra(current) ? top.subs.find((s) => s.name === e.sub_era) : undefined;
  return (sub ?? top).id;
}

/**
 * 上一件／下一件。events 需已依年份排序。
 * 「全部」模式在所有事件間移動；單一時代（或子時期）模式走到邊緣時，跳到相鄰範圍（略過沒有事件的）的第一件／最後一件。
 * 篩選是子時期時，相鄰範圍包含其他子時期；是時代時只看時代。整條時間軸的頭尾回傳 null（箭頭才禁用）。回傳的 eraId 為應切換到的篩選。
 */
export function stepEvent<T extends { id: string } & EraTagged>(events: T[], selectedId: string, eraId: string, d: 1 | -1): { id: string; eraId: string } | null {
  const cur = events.find((e) => e.id === selectedId);
  if (!cur) return null;
  if (eraId === ALL || !eraById(eraId)) {
    const n = events[events.indexOf(cur) + d];
    return n ? { id: n.id, eraId } : null;
  }
  const inEra = eventsInEra(events, eraId);
  const n = inEra[inEra.indexOf(cur) + d];
  if (n) return { id: n.id, eraId };
  const scopes: { id: string }[] = isSubEra(eraId) ? ERAS.flatMap((e) => e.subs ?? [e]) : ERAS;
  for (let i = scopes.findIndex((e) => e.id === eraId) + d; i >= 0 && i < scopes.length; i += d) {
    const list = eventsInEra(events, scopes[i].id);
    if (list.length) return { id: (d > 0 ? list[0] : list[list.length - 1]).id, eraId: scopes[i].id };
  }
  return null;
}

/**
 * 程式捲動（選事件後把它捲到中央）是否已到位。
 * 平滑捲動的時間隨距離與機器速度變動，固定計時器在長距離時會提早放行，
 * 捲動途中的位置就被當成使用者拖到的時代。改看實際位置：到達目標（或被兩端夾住）才算結束。
 */
export function scrollArrived(left: number, target: number, max: number): boolean {
  const goal = Math.min(max, Math.max(0, target));
  return Math.abs(left - goal) <= 2;
}
