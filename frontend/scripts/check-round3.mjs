// node --experimental-strip-types scripts/check-round3.mjs
// 檢查第三輪擴充資料：事件、行政區、族群、部落、傷亡、黏土場景之間的對應與座標。
import { islandAt } from "../src/lib/geo.ts";
import { ERAS, eraIndexOf, subEraAt, eraById } from "../src/lib/timeline.ts";
import { getTerritoriesAt } from "../src/lib/territories.ts";
import base from "../src/data/events.json" with { type: "json" };
import r3 from "../src/data/events.round3.json" with { type: "json" };
import territories from "../src/data/territories.json" with { type: "json" };
import groups from "../src/data/indigenous-groups.json" with { type: "json" };
import tribes from "../src/data/tribes.json" with { type: "json" };
import casualties from "../src/data/casualties.json" with { type: "json" };
import guides from "../src/data/era-guides.json" with { type: "json" };

let fail = 0;
const check = (name, ok, extra = "") => { if (!ok) { console.log("FAIL", name, extra); fail++; } };
const all = [...base, ...r3];
const ids = new Set(all.map((e) => e.id));

check("事件 id 不重複", ids.size === all.length);
for (const e of r3) {
  const tag = `${e.id} ${e.title}`;
  check(`${tag}：年份落在所屬時代`, ERAS[eraIndexOf(e.year)].name === e.era, `(${e.year} -> ${ERAS[eraIndexOf(e.year)].name})`);
  check(`${tag}：sub_era 與年份一致`, subEraAt(e.year)?.name === e.sub_era);
  check(`${tag}：座標落在海岸線內`, islandAt(e.lat, e.lng) === (e.island ?? "taiwan"), `(${e.lat}, ${e.lng} -> ${islandAt(e.lat, e.lng)})`);
  check(`${tag}：有來源`, e.sources.length >= 1 && e.sources.every((s) => s.url.startsWith("https://")));
  check(`${tag}：中英標題摘要與其他稱呼`, !!(e.title && e.title_en && e.summary && e.summary_en) && e.aka.length >= 1);
  if (e.severity === "major") check(`${tag}：重大事件要有想一想`, !!e.reflection);
}

// 多邊形
const polys = (g) => (g.type === "Polygon" ? [g.coordinates] : g.coordinates);
const inRing = (r, x, y) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, yi] = r[i], [xj, yj] = r[j]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
const inGeom = (g, x, y) => polys(g).some(([o, ...h]) => inRing(o, x, y) && !h.some((r) => inRing(r, x, y)));

const T = territories.territories;
for (const t of T) {
  check(`勢力 ${t.id}：時代存在`, ERAS.some((e) => e.id === t.era_id));
  check(`勢力 ${t.id}：標籤點在範圍內`, inGeom(t.geometry, ...t.center));
  check(`勢力 ${t.id}：標籤點在陸地上`, islandAt(t.center[1], t.center[0]) !== null, `${t.center}`);
  for (const p of t.places ?? []) check(`勢力 ${t.id}：據點 ${p.name} 在範圍內`, inGeom(t.geometry, p.lng, p.lat));
}
// 同一時代、同一年份同時顯示的範圍不應重疊（每 0.02 度取樣）。
// Phase 1 起同一時代內會依年份切換（getTerritoriesAt），「府」這類 outline_only 外框本來就包住下轄的縣廳，不算重疊。
for (const era of ERAS.filter((e) => T.some((t) => t.era_id === e.id))) {
  const years = [...new Set(T.filter((t) => t.era_id === era.id).flatMap((t) => [t.year_start, t.year_end]))];
  let overlap = 0, at = null, gap = 0, gapAt = null;
  for (const year of years) {
    const list = getTerritoriesAt(T, era.id, year).filter((t) => !t.outline_only);
    for (let y = 21.9; y < 25.35; y += 0.02) for (let x = 119.95; x < 122.05; x += 0.02) {
      if (!islandAt(y, x)) continue;
      const n = list.filter((t) => inGeom(t.geometry, x, y)).length;
      if (n > 1) { overlap++; at ??= year; }
      if (era.id === "roc" && n === 0) { gap++; gapAt ??= year; } // 中華民國時期整座本島每一年都應該有縣市
    }
  }
  check(`${era.id}：同一年份的勢力範圍不重疊`, overlap === 0, `(${overlap} 個取樣點重疊，最早在 ${at} 年)`);
  if (era.id === "roc") check("roc：每一年本島每個陸地取樣點都有縣市（無縫隙）", gap === 0, `(${gap} 個取樣點沒有縣市，最早在 ${gapAt} 年)`);
}

const G = groups.groups;
const gid = new Set(G.map((g) => g.id));
check("族群：政府認定 17 族（含 2026 年核定的西拉雅族）", G.filter((g) => g.category === "recognized").length === 17, `(${G.filter((g) => g.category === "recognized").length})`);
for (const g of G) for (const t of g.tribes) check(`族群 ${g.id}：部落 ${t} 存在`, tribes.tribes.some((x) => x.id === t));
for (const g of G) for (const e of g.events) check(`族群 ${g.id}：事件 ${e} 存在`, ids.has(e));
for (const t of tribes.tribes) {
  check(`部落 ${t.id}：族群存在`, gid.has(t.group_id));
  check(`部落 ${t.id}：在陸地上`, islandAt(t.location.lat, t.location.lng) !== null, `${t.location.lat},${t.location.lng}`);
  for (const e of t.events) check(`部落 ${t.id}：事件 ${e} 存在`, ids.has(e));
}
for (const id of Object.keys(casualties.events)) check(`傷亡 ${id}：事件存在`, ids.has(id));
for (const era of ERAS) check(`時代重點：${era.name} 有資料`, guides.guides.some((g) => g.era_id === era.id));
for (const era of ERAS) check(`時代「${era.name}」>= 2 件事件`, all.filter((e) => e.era === era.name).length >= 2);
for (const s of ERAS.flatMap((e) => e.subs ?? [])) { check(`子時期「${s.name}」>= 2 件事件`, all.filter((e) => e.sub_era === s.name).length >= 2); check(`時代重點：子時期 ${s.name} 有資料`, guides.guides.some((g) => g.era_id === s.id)); }
check("所有事件的 era 都是現存時代名稱，且無孤兒 id", all.every((e) => ERAS.some((x) => x.name === e.era)) && T.every((t) => ERAS.some((x) => x.id === t.era_id)) && guides.guides.every((g) => eraById(g.era_id)));

console.log(`事件 ${all.length} 件（第三輪 ${r3.length} 件）、勢力範圍 ${T.length} 塊、族群 ${G.length} 個、部落 ${tribes.tribes.length} 個`);
console.log(fail ? `${fail} 項未通過` : "全部通過");
process.exit(fail ? 1 : 0);
