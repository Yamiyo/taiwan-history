// 遷徙路線：從 tribes.json 的 migrations 挑出「時間軸年份以前已開始」的段落，給地圖畫弧線。
// 只用資料已有的起訖點與年份；沒有年份的段落不放上時間軸（只在選到該部落時畫出，一律虛線）。
import type { Tribe, Migration } from "./indigenous";

export interface RouteSeg {
  /** `部落 id#段落序號`（序號是 tribe.migrations 的原始順序） */
  id: string;
  tribeId: string;
  groupId: string;
  index: number;
  m: Migration;
  /** 年代有明確起訖（可放上時間軸）。false = 年代不詳 */
  dated: boolean;
  /** 虛線：年代或起訖點只是約略，或年代不詳 */
  dashed: boolean;
}

export const segId = (tribeId: string, index: number) => `${tribeId}#${index}`;
export const parseSegId = (id: string): { tribeId: string; index: number } => {
  const k = id.lastIndexOf("#");
  return { tribeId: id.slice(0, k), index: Number(id.slice(k + 1)) };
};
const isDated = (m: Migration) => m.year_start != null && m.year_end != null;

/**
 * 要畫的路線段落。
 * - all：圖層「遷徙路線」打開，畫 tribes 裡每個部落（呼叫端已依族群篩選）。只畫 year_start <= year 的段，沒有年份的不畫。
 * - selectedId：選到的部落一律畫出（圖層關著也畫），同樣只畫已開始的段，另外加上沒有年份的段。
 */
export function routeSegments(tribes: Tribe[], year: number, all: boolean, selectedId: string | null): RouteSeg[] {
  const out: RouteSeg[] = [];
  for (const t of tribes) {
    const sel = t.id === selectedId;
    if (!all && !sel) continue;
    (t.migrations ?? []).forEach((m, index) => {
      const dated = isDated(m);
      if (dated ? (m.year_start as number) > year : !sel) return;
      out.push({ id: segId(t.id, index), tribeId: t.id, groupId: t.group_id, index, m, dated, dashed: m.approximate || !dated });
    });
  }
  return out;
}

/** 二次貝茲弧線（取樣 n+1 點）。控制點在中點上方，弧高隨距離增加，上限 maxLift */
export function arcPoints(a: [number, number, number], b: [number, number, number], n = 32): [number, number, number][] {
  const len = Math.hypot(b[0] - a[0], b[2] - a[2]);
  const lift = Math.min(0.9, 0.12 + 0.3 * len);
  const c: [number, number, number] = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 2 * lift, (a[2] + b[2]) / 2]; // 控制點高度 2*lift → 弧頂約高 lift
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    pts.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1], u * u * a[2] + 2 * u * t * c[2] + t * t * b[2]]);
  }
  return pts;
}
