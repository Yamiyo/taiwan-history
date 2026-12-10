// 搜尋：事件（title、title_en、aka）、地區（name、name_local、name_en）、部落（name、name_native、name_historic）、族群（name、name_native、name_en）。
// 索引在第一次打開搜尋時才建（buildIndex 由元件在那時呼叫）。
import type { Territory } from "./territories";
import type { Tribe, IndigenousGroup } from "./indigenous";

export type SearchKind = "event" | "territory" | "tribe" | "group";
export const KIND_LABEL: Record<SearchKind, string> = { event: "事件", territory: "地區", tribe: "部落", group: "族群" };
export const KIND_ORDER: SearchKind[] = ["event", "territory", "tribe", "group"];

export type Entry = {
  kind: SearchKind;
  id: string;
  title: string;
  /** 結果第二行：時代與年份、所屬族群等 */
  sub: string;
  /** 事件：時代名稱；地區：era_id。部落與族群沒有 */
  eraName?: string;
  year?: number;
  /** 已正規化的比對字串；第一個是主要名稱 */
  keys: string[];
};
export type Hit = Entry & { score: number };

type EventLike = { id: string; era: string; year: number; year_label: string; title: string; title_en: string; aka: string[] };
export type IndexInput = {
  events: EventLike[];
  territories: Territory[];
  tribes: Tribe[];
  groups: IndigenousGroup[];
  /** era_id -> 時代名稱 */
  eraNameOf: (eraId: string) => string | undefined;
};

/** 全形轉半形、轉小寫、「臺」視為「台」、去掉空白與間隔符號，讓「台北」「臺北」「Taipei」都能比對 */
export const normalize = (s: string): string => s.normalize("NFKC").toLowerCase().replace(/臺/g, "台").replace(/[\s·・、，,.\-_'’]/g, "");

const keysOf = (...xs: (string | undefined | string[])[]): string[] => xs.flat().filter((x): x is string => !!x).map(normalize).filter(Boolean);

export function buildIndex(d: IndexInput): Entry[] {
  const out: Entry[] = [];
  for (const e of d.events) out.push({ kind: "event", id: e.id, title: e.title, sub: `${e.era}・${e.year_label}`, eraName: e.era, year: e.year, keys: keysOf(e.title, e.title_en, e.aka) });
  // 同名同時代的地區（例：臺北縣在不同年份的多筆）合成一筆，指向最早的一筆，年份顯示整段範圍
  const seen = new Map<string, Entry & { y1: number }>();
  for (const t of d.territories) {
    const era = d.eraNameOf(t.era_id) ?? t.era_id;
    const k = `${t.era_id}|${normalize(t.name)}`;
    const prev = seen.get(k);
    if (prev) {
      // 資料裡的順序不一定依年份（花蓮港廳：1920–1945 排在 1909–1919 前面），要指向年份最早的一筆
      if (t.year_start < (prev.year ?? Infinity)) { prev.id = t.id; prev.year = t.year_start; }
      prev.y1 = Math.max(prev.y1, t.year_end);
      prev.sub = `${era}・${prev.year}–${prev.y1}`;
      continue;
    }
    const en: Entry & { y1: number } = { kind: "territory", id: t.id, title: t.name, sub: `${era}・${t.year_start}–${t.year_end}`, eraName: t.era_id, year: t.year_start, y1: t.year_end, keys: keysOf(t.name, t.name_local, t.name_en) };
    seen.set(k, en);
    out.push(en);
  }
  const groupName = new Map(d.groups.map((g) => [g.id, g.name]));
  for (const t of d.tribes) out.push({ kind: "tribe", id: t.id, title: t.name, sub: `${groupName.get(t.group_id) ?? ""}・${t.region}`, keys: keysOf(t.name, t.name_native, t.name_historic) });
  for (const g of d.groups) out.push({ kind: "group", id: g.id, title: g.name, sub: g.name_native, keys: keysOf(g.name, g.name_native, g.name_en) });
  return out;
}

/** 0：完全相同；1：主要名稱開頭；2：主要名稱包含；3：其他名稱相同／開頭；4：其他名稱包含；null：不符合 */
function scoreOf(keys: string[], q: string): number | null {
  let best: number | null = null;
  keys.forEach((k, i) => {
    const at = k.indexOf(q);
    if (at < 0) return;
    const s = k === q ? (i ? 3 : 0) : at === 0 ? (i ? 3 : 1) : i ? 4 : 2;
    if (best === null || s < best) best = s;
  });
  return best;
}

/** 搜尋；結果依類別（事件、地區、部落、族群）分組，組內依相符程度與年份排序。每類最多 limit 筆，more 為被截掉的筆數 */
export function search(index: Entry[], query: string, limit = 6): { kind: SearchKind; hits: Hit[]; more: number }[] {
  const q = normalize(query);
  if (!q) return [];
  const hits: Hit[] = [];
  for (const e of index) { const s = scoreOf(e.keys, q); if (s !== null) hits.push({ ...e, score: s }); }
  return KIND_ORDER.map((kind) => {
    const all = hits.filter((h) => h.kind === kind).sort((a, b) => a.score - b.score || (a.year ?? 0) - (b.year ?? 0));
    return { kind, hits: all.slice(0, limit), more: Math.max(0, all.length - limit) };
  }).filter((g) => g.hits.length);
}
