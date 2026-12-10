// node --experimental-strip-types scripts/check-events-live.mjs
// 檢查上線用 src/data/events.json。
import { islandAt } from "../src/lib/geo.ts";
import { ERAS, eraIndexOf, subEraAt } from "../src/lib/timeline.ts";
import events from "../src/data/events.json" with { type: "json" };

// 2026-12-11 使用者決定採用霧社事件現場、228 Incident h、小林村（VOA）、Guang Fu 921；美麗島雜誌封面與 921 pic 仍不用
const BANNED = ["Formosa%20-%20The%20Magazine", "921%20pic", "921_pic"];
let fail = 0;
const check = (name, ok, extra = "") => { console.log(ok ? "PASS" : "FAIL", name, extra); if (!ok) fail++; };

check("事件數 >= 31（第一輪 20 + 第二輪 11）", events.length >= 31, `(${events.length})`);
check("id 不重複", new Set(events.map((e) => e.id)).size === events.length);
check("無 placeholder", events.every((e) => !("placeholder" in e)));
for (const era of ERAS) {
  const n = events.filter((e) => e.era === era.name).length;
  for (const s of era.subs ?? []) check(`子時期「${s.name}」>= 2 件`, events.filter((e) => e.sub_era === s.name).length >= 2);
  check(`時代「${era.name}」>= 2 件`, n >= 2, `(${n})`);
}
for (const e of events) {
  const tag = `${e.id} ${e.title}`;
  check(`${tag}：year 落在所屬時代`, ERAS[eraIndexOf(e.year)].name === e.era);
  check(`${tag}：sub_era 與年份一致`, (subEraAt(e.year)?.name ?? undefined) === e.sub_era);
  check(`${tag}：>= 1 個來源且為 https`, e.sources.length >= 1 && e.sources.every((s) => s.url.startsWith("http")));
  const isl = e.island ?? "taiwan";
  check(`${tag}：座標落在「${isl}」的海岸多邊形內（含離島）`, islandAt(e.lat, e.lng) === isl, `(${e.lat}, ${e.lng} -> ${islandAt(e.lat, e.lng)})`);
  check(`${tag}：來源標題非空`, e.sources.every((s) => s.title.length > 3));
  check(`${tag}：中英標題摘要、其他稱呼`, !!(e.title && e.title_en && e.summary && e.summary_en) && e.aka.length >= 1);
  check(`${tag}：照片皆有 attribution、授權連結、Commons 外連`, e.photos.every((p) => p.attribution && p.license && p.license_url.startsWith("https://") && p.url.startsWith("https://commons.wikimedia.org/")));
  check(`${tag}：無禁用照片`, e.photos.every((p) => !BANNED.some((b) => p.url.includes(b))));
  if (e.severity === "major") {
    check(`${tag}：major 有想一想`, !!e.reflection);
    check(`${tag}：major >= 1 張 ok 照片`, e.photos.length >= 1, `(${e.photos.length})`);
  }
}
const R2 = events.filter((e) => e.id.startsWith("n-"));
check("第二輪新增事件 = 11", R2.length === 11, `(${R2.length})`);
check("離島事件：金門、綠島、馬祖各 >= 1", ["kinmen", "green", "matsu"].every((i) => events.some((e) => e.island === i)));
check("major 事件照片皆有授權（含想像畫標示）", events.filter((e) => e.severity === "major").every((e) => e.photos.length >= 1 && e.photos.every((p) => p.license && p.license_url)));
const all = JSON.stringify(events);
check("無「約 680 人上下」舊句", !all.includes("680 人上下"));
check("d-19 已改先通車句", events.find((e) => e.id === "d-19").summary.includes("板橋至左營先通車"));
check("d-05 想像畫已標", events.find((e) => e.id === "d-05").photos.some((p) => p.imagined));
check("d-10 傷亡現場照片標 sensitive 並有警告文字", events.find((e) => e.id === "d-10").photos.some((p) => p.url.includes("The%20scene%20of%20the%20Wushe") && p.sensitive && p.warning));
check("sensitive 照片都有警告文字", events.every((e) => e.photos.every((p) => !p.sensitive || (typeof p.warning === "string" && p.warning.length > 5))));
console.log(`major ${events.filter((e) => e.severity === "major").length} 件，照片 ${events.reduce((n, e) => n + e.photos.length, 0)} 張`);
process.exit(fail ? 1 : 0);
