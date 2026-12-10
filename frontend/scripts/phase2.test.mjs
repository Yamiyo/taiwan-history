import test from "node:test";
import assert from "node:assert/strict";
import { buildIndex, search, normalize } from "../src/lib/search.ts";
import { tribeAtYear } from "../src/lib/tribeEra.ts";
import { countGroups, filterTribesByGroup, filterTerritoriesByType, countByType, toggleIn, boundsOf, TERRITORY_TYPES } from "../src/lib/filters.ts";
import { freeArea } from "../src/lib/screenLayout.ts";
import { ERAS } from "../src/lib/timeline.ts";
import events from "../src/data/events.json" with { type: "json" };
import round3 from "../src/data/events.round3.json" with { type: "json" };
import terr from "../src/data/territories.json" with { type: "json" };
import groupsData from "../src/data/indigenous-groups.json" with { type: "json" };
import tribesData from "../src/data/tribes.json" with { type: "json" };

const EVENTS = [...events, ...round3];
const GROUPS = groupsData.groups, TRIBES = tribesData.tribes, TERRITORIES = terr.territories;
const eraNameOf = (id) => ERAS.find((e) => e.id === id)?.name;
const index = buildIndex({ events: EVENTS, territories: TERRITORIES, tribes: TRIBES, groups: GROUPS, eraNameOf });
const kinds = (q) => Object.fromEntries(search(index, q).map((g) => [g.kind, g.hits]));

test("normalize：臺＝台、大小寫、空白", () => {
  assert.equal(normalize("臺北 Taipei"), "台北taipei");
});
test("搜尋「二二八」找得到事件，結果標出時代", () => {
  const h = kinds("二二八").event;
  assert.ok(h?.length && h[0].eraName && h[0].sub.includes(h[0].eraName));
});
test("搜尋「台北」：事件、地區分組，臺／台視為同字，且每筆地區帶時代", () => {
  const r = kinds("台北");
  assert.ok(r.territory?.length);
  assert.ok(r.territory.every((h) => h.sub.includes("・")));
  assert.deepEqual(search(index, "臺北").map((g) => g.hits.length), search(index, "台北").map((g) => g.hits.length));
});
test("搜尋「西拉雅」：找得到族群", () => {
  assert.ok(kinds("西拉雅").group?.some((h) => h.title.includes("西拉雅")));
});
test("同名同時代的地區合成一筆", () => {
  const names = index.filter((e) => e.kind === "territory").map((e) => `${e.eraName}|${e.title}`);
  assert.equal(new Set(names).size, names.length);
});
test("英文與別名也能搜；空字串沒有結果；每類最多 limit 筆", () => {
  assert.ok(search(index, "Siraya").length > 0);
  assert.deepEqual(search(index, "  "), []);
  for (const g of search(index, "台", 3)) assert.ok(g.hits.length <= 3);
});
test("結果依相符程度排序：完全相同排在最前", () => {
  const g = GROUPS[0];
  assert.equal(kinds(g.name).group[0].id, g.id);
});

test("篩選：依族群篩部落（複選）、空陣列不篩", () => {
  assert.equal(filterTribesByGroup(TRIBES, []).length, TRIBES.length);
  const ids = [GROUPS[0].id, GROUPS[1].id];
  const out = filterTribesByGroup(TRIBES, ids);
  assert.ok(out.length > 0 && out.every((t) => ids.includes(t.group_id)));
});
test("篩選：依類型篩地區；每種資料裡的類型都有中文標籤", () => {
  const labelled = new Set(TERRITORY_TYPES.map((t) => t.type));
  for (const t of TERRITORIES) assert.ok(labelled.has(t.type), `缺標籤：${t.type}`);
  const counts = countByType(TERRITORIES);
  assert.equal(Object.values(counts).reduce((a, b) => a + b, 0), TERRITORIES.length);
  const out = filterTerritoriesByType(TERRITORIES, ["county", "city"]);
  assert.ok(out.length === (counts.county ?? 0) + (counts.city ?? 0));
  assert.equal(filterTerritoriesByType(TERRITORIES, []).length, TERRITORIES.length);
});
test("toggleIn 不改原陣列", () => {
  const a = ["x"];
  assert.deepEqual(toggleIn(a, "y"), ["x", "y"]);
  assert.deepEqual(toggleIn(a, "x"), []);
  assert.deepEqual(a, ["x"]);
});
test("族群數量從資料算；每個族群都有外框中心", () => {
  const c = countGroups(GROUPS);
  assert.equal(c.total, c.recognized + c.pingpu + GROUPS.filter((g) => g.category === "subgroup").length);
  for (const g of GROUPS) {
    const b = boundsOf(g.traditional_territory);
    assert.ok(b && b.lat > 20 && b.lat < 27 && b.span > 0, g.id);
  }
});

const noEvents = () => undefined;
const kav = TRIBES.find((t) => t.id === "kavalan-kaliawan");
test("部落狀態：遷徙前在起點、期間在兩點之間、之後在終點", () => {
  const m = kav.migrations[0];
  const rng = { start: 1624, end: 1683 };
  const before = tribeAtYear(kav, m.year_start - 50, rng, noEvents);
  assert.equal(before.phase, "before");
  assert.deepEqual(before.pos, m.from);
  const mid = tribeAtYear(kav, (m.year_start + m.year_end) / 2, rng, noEvents);
  assert.equal(mid.phase, "moving");
  assert.ok(mid.pos.lat < m.from.lat && mid.pos.lat > m.to.lat);
  const after = tribeAtYear(kav, m.year_end + 1, rng, noEvents);
  assert.equal(after.phase, "after");
  assert.deepEqual(after.pos, m.to);
});
test("部落狀態：沒有年份的遷徙不放上時間軸，位置維持原座標，並計入 undated", () => {
  const t = TRIBES.find((x) => x.id === "tao-imowrod");
  const s = tribeAtYear(t, 1800, { start: 1683, end: 1895 }, noEvents);
  assert.equal(s.phase, "fixed");
  assert.deepEqual(s.pos, t.location);
  assert.equal(s.undated, 1);
  assert.equal(s.migration, undefined);
});
test("部落狀態：時代內沒有任何資料就是 noData，不編造", () => {
  const t = TRIBES.find((x) => x.id === "tao-imowrod");
  const s = tribeAtYear(t, 1700, { start: 1683, end: 1895 }, noEvents);
  assert.equal(s.noData, true);
  assert.equal(s.active, false);
});
test("部落狀態：大事、連到的事件落在時代內才算 active", () => {
  const t = TRIBES.find((x) => x.id === "sinkan-tribe");
  const ne = t.notable_events[0];
  const inEra = tribeAtYear(t, ne.year, { start: ne.year - 10, end: ne.year + 10 }, noEvents);
  assert.equal(inEra.active, true);
  assert.equal(inEra.notable.length, 1);
  const out = tribeAtYear({ ...t, notable_events: [], migrations: [], events: ["x"] }, 1900, { start: 1895, end: 1945 }, (id) => (id === "x" ? 1700 : undefined));
  assert.equal(out.noData, true);
  const linked = tribeAtYear({ ...t, notable_events: [], migrations: [], events: ["x"] }, 1900, { start: 1895, end: 1945 }, (id) => (id === "x" ? 1900 : undefined));
  assert.deepEqual(linked.linkedEventIds, ["x"]);
});

test("可見區：左側高面板（族群總覽）也要避開", () => {
  const a = freeArea(1440, 900, [{ x0: 20, y0: 76, x1: 350, y1: 620 }, { x0: 1020, y0: 76, x1: 1420, y1: 680 }]);
  assert.equal(a.x0, 350);
  assert.equal(a.x1, 1020);
  // 手機：底部抽屜仍走原本的規則
  const m = freeArea(390, 844, [{ x0: 10, y0: 520, x1: 380, y1: 650 }]);
  assert.equal(m.x0, 0);
  assert.equal(m.y1, 520);
});
