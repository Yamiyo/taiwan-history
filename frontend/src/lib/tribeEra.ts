// 時間軸聯動部落狀態：只用 tribes.json 已有的欄位（migrations 的年份與地點、notable_events、events）。
// 沒有年份的遷徙、沒有記載的時代一律回報「資料不足」，不推測年份。
import type { Tribe, Migration } from "./indigenous";

export type TribePos = { lat: number; lng: number };
export type TribeEra = {
  /** 標記位置（沒有帶年份的遷徙資料時，維持 tribes.json 的 location） */
  pos: TribePos;
  /** fixed：沒有帶年份的遷徙；before：第一段遷徙之前（在起點）；moving：遷徙期間（位置是示意）；after：已完成遷徙（在終點） */
  phase: "fixed" | "before" | "moving" | "after";
  /** before／moving／after 時，對應的那一段遷徙 */
  migration?: Migration;
  /** 這個時代範圍內（與時代有重疊）的遷徙 */
  migrationsInEra: Migration[];
  /** 這個時代範圍內的 notable_events */
  notable: NonNullable<Tribe["notable_events"]>;
  /** 這個時代範圍內、tribe.events 連到的事件 id */
  linkedEventIds: string[];
  /** 這個時代有任何資料（標亮部落用） */
  active: boolean;
  /** 這個時代完全沒有資料 */
  noData: boolean;
  /** 資料裡有幾段遷徙沒有年份（無法放上時間軸） */
  undated: number;
};

const dated = (m: Migration): m is Migration & { year_start: number; year_end: number } => m.year_start != null && m.year_end != null;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * 某部落在 year 年的狀態。range 是目前時代的起訖年（含）。
 * shortcut: 有好幾段遷徙時間重疊（例：泰雅族 Pinsbukan），只採「開始得最晚」的那一段；遷徙期間的位置是起訖點之間的直線內插，只表示「正在移動」，不是史料中的路線。
 */
export function tribeAtYear(t: Tribe, year: number, range: { start: number; end: number }, eventYearOf: (id: string) => number | undefined): TribeEra {
  const ms = (t.migrations ?? []).filter(dated).sort((a, b) => a.year_start - b.year_start);
  const undated = (t.migrations ?? []).length - ms.length;
  let pos: TribePos = t.location;
  let phase: TribeEra["phase"] = "fixed";
  let migration: Migration | undefined;
  if (ms.length) {
    if (year < ms[0].year_start) { phase = "before"; migration = ms[0]; pos = ms[0].from; }
    else {
      const m = [...ms].reverse().find((x) => x.year_start <= year)!;
      migration = m;
      if (year <= m.year_end) {
        phase = "moving";
        const k = m.year_end > m.year_start ? (year - m.year_start) / (m.year_end - m.year_start) : 0.5;
        pos = { lat: mix(m.from.lat, m.to.lat, k), lng: mix(m.from.lng, m.to.lng, k) };
      } else { phase = "after"; pos = m.to; }
    }
  }
  const migrationsInEra = ms.filter((m) => m.year_start <= range.end && m.year_end >= range.start);
  const notable = (t.notable_events ?? []).filter((e) => e.year >= range.start && e.year <= range.end);
  const linkedEventIds = (t.events ?? []).filter((id) => { const y = eventYearOf(id); return y != null && y >= range.start && y <= range.end; });
  const active = migrationsInEra.length + notable.length + linkedEventIds.length > 0;
  return { pos, phase, migration, migrationsInEra, notable, linkedEventIds, active, noData: !active, undated };
}
