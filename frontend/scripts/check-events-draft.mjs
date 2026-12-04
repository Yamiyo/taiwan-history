// node --experimental-strip-types scripts/check-events-draft.mjs
// 檢查 src/data/events.draft.json：數量、時代覆蓋、來源、座標在島內、major 事件有反思問題。
import { islandAt } from "../src/lib/geo.ts";
import { ERAS, eraIndexOf, subEraAt } from "../src/lib/timeline.ts";
import events from "../src/data/events.draft.json" with { type: "json" };

let fail = 0;
const check = (name, ok, extra = "") => { console.log(ok ? "PASS" : "FAIL", name, extra); if (!ok) fail++; };

check("事件數 >= 31", events.length >= 31, `(${events.length})`);
check("id 不重複", new Set(events.map((e) => e.id)).size === events.length);
for (const era of ERAS) {
  const n = events.filter((e) => e.era === era.name).length;
  for (const s of era.subs ?? []) check(`子時期「${s.name}」>= 2 件`, events.filter((e) => e.sub_era === s.name).length >= 2);
  check(`時代「${era.name}」>= 2 件`, n >= 2, `(${n})`);
}
const names = new Set(ERAS.map((e) => e.name));
for (const e of events) {
  const tag = `${e.id} ${e.title}`;
  check(`${tag}：時代名稱有效`, names.has(e.era));
  check(`${tag}：year 落在所屬時代`, ERAS[eraIndexOf(e.year)].name === e.era, `(year ${e.year})`);
  check(`${tag}：sub_era 與年份一致`, (subEraAt(e.year)?.name ?? undefined) === e.sub_era);
  check(`${tag}：>= 1 個來源`, e.sources.length >= 1, `(${e.sources.length})`);
  check(`${tag}：來源皆有 http 狀態`, e.sources.every((s) => s.http !== undefined && s.url.startsWith("http")));
  check(`${tag}：來源皆標 verified`, e.sources.every((s) => ["content", "status-only", "unverified"].includes(s.verified)));
  check(`${tag}：座標在對應島嶼內（含離島）`, islandAt(e.lat, e.lng) === (e.island ?? "taiwan"), `(${e.lat}, ${e.lng})`);
  check(`${tag}：有中英文標題與摘要`, !!(e.title && e.title_en && e.summary && e.summary_en));
  if (e.severity === "major") {
    check(`${tag}：major 有反思問題`, !!e.reflection);
    check(`${tag}：major 有照片候選或已註明`, e.photos.length >= 1 || /無照片|尚未找到照片/.test(e.note ?? ""));
  }
}
const urls = events.flatMap((e) => e.sources.map((s) => s.url));
const bad = events.flatMap((e) => e.sources.filter((s) => s.http !== 200).map((s) => s.url));
console.log(`來源連結 ${urls.length} 筆（不重複 ${new Set(urls).size}），非 200：${bad.length}`);
console.log(`major ${events.filter((e) => e.severity === "major").length} 件，照片候選 ${events.reduce((n, e) => n + e.photos.length, 0)} 張`);
process.exit(fail ? 1 : 0);
