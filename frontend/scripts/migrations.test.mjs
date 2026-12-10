import test from "node:test";
import assert from "node:assert/strict";
import { routeSegments, arcPoints, parseSegId, segId } from "../src/lib/migrationRoutes.ts";
import { islandAt, PATCHES, displayElevationAt } from "../src/lib/geo.ts";
import tribesData from "../src/data/tribes.json" with { type: "json" };
import islands from "../src/data/taiwan-islands.json" with { type: "json" };

const TRIBES = tribesData.tribes;
const total = TRIBES.reduce((n, t) => n + (t.migrations?.length ?? 0), 0);
const by = (segs, id) => segs.filter((s) => s.tribeId === id);

test("圖層關、沒選部落：不畫任何路線", () => {
  assert.equal(routeSegments(TRIBES, 2000, false, null).length, 0);
});
test("圖層打開：只畫已開始、有年份的段；年份往後只會增加", () => {
  const years = [1500, 1700, 1800, 1900, 2000, 2030];
  let prev = 0;
  for (const y of years) {
    const segs = routeSegments(TRIBES, y, true, null);
    assert.ok(segs.every((s) => s.dated && s.m.year_start <= y), `${y} 年不該畫還沒開始或沒有年份的段`);
    assert.ok(segs.length >= prev);
    prev = segs.length;
  }
  const dated = TRIBES.flatMap((t) => t.migrations ?? []).filter((m) => m.year_start != null && m.year_end != null).length;
  assert.equal(routeSegments(TRIBES, 2030, true, null).length, dated);
  assert.ok(dated < total, "資料裡有沒有年份的段，不能放上時間軸");
});
test("approximate 的段用虛線，年代明確的用實線", () => {
  const segs = routeSegments(TRIBES, 2030, true, null);
  for (const s of segs) assert.equal(s.dashed, s.m.approximate);
  assert.ok(segs.some((s) => s.dashed) && segs.some((s) => !s.dashed));
});
test("選到部落（圖層關）：只畫該部落，沒有年份的段也畫，且一律虛線", () => {
  const segs = routeSegments(TRIBES, 2030, false, "thao-ita");
  assert.ok(segs.length === 2 && segs.every((s) => s.tribeId === "thao-ita" && !s.dated && s.dashed));
  // 年份在遷徙開始前：已開始的段才畫
  assert.equal(by(routeSegments(TRIBES, 1800, false, "rukai-kochapogan"), "rukai-kochapogan").length, 0);
  assert.equal(by(routeSegments(TRIBES, 1975, false, "rukai-kochapogan"), "rukai-kochapogan").length, 1);
});
test("段落 id 可還原", () => {
  assert.deepEqual(parseSegId(segId("a-b", 3)), { tribeId: "a-b", index: 3 });
});
test("弧線：起點與終點不變、中段高於兩端", () => {
  const a = [0, 0.1, 0], b = [1, 0.2, 0];
  const p = arcPoints(a, b, 16);
  assert.equal(p.length, 17);
  assert.deepEqual(p[0], a); assert.deepEqual(p[16].map((v) => +v.toFixed(9)), b);
  assert.ok(p[8][1] > Math.max(a[1], b[1]));
});

test("小琉球、龜山島有海岸多邊形，點在島上判得出來，旁邊的海面不是陸地", () => {
  const ids = islands.islands.map((i) => i.id);
  assert.ok(ids.includes("xiaoliuqiu") && ids.includes("guishan"));
  assert.equal(islandAt(22.34, 120.37), "xiaoliuqiu");
  assert.equal(islandAt(24.85, 121.95), "guishan");
  assert.equal(islandAt(22.40, 120.30), null);
  assert.equal(islandAt(24.84, 122.05), null);
  assert.ok(displayElevationAt(24.85, 121.95) > 0);
  assert.ok(PATCHES[0].polygons.length > 20, "主圖的海岸要包含兩座小島");
});

test("搜尋：同名同時代的地區合併後，指向年份最早的一筆（花蓮港廳 1909 年那筆搜得到）", async () => {
  const { buildIndex, search } = await import("../src/lib/search.ts");
  const terr = (await import("../src/data/territories.json", { with: { type: "json" } })).default.territories;
  const idx = buildIndex({ events: [], territories: terr, tribes: [], groups: [], eraNameOf: (id) => id });
  const hit = search(idx, "花蓮港廳").find((g) => g.kind === "territory").hits[0];
  assert.equal(hit.id, "japan-1909-11");
  assert.match(hit.sub, /1909–1945/);
});
