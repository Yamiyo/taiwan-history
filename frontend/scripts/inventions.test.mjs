import test from "node:test";
import assert from "node:assert/strict";
import { INVENTIONS, gapYears, inventionsInRange, inventionsNear, regionName } from "../src/lib/inventions.ts";
import { WORLD_ERAS } from "../src/lib/worldEras.ts";
import raw from "../src/data/inventions.json" with { type: "json" };

const regionIds = new Set([...WORLD_ERAS.regions.map((r) => r.id), ...raw.regions_extra.map((r) => r.id)]);

test("至少 30 項，id 不重複，必要的發明都在", () => {
  assert.ok(INVENTIONS.length >= 30);
  assert.equal(new Set(INVENTIONS.map((i) => i.id)).size, INVENTIONS.length);
  for (const id of ["woodblock-printing", "gunpowder", "compass", "caravel", "telescope", "steam-engine", "railway", "steamship", "telegraph", "telephone", "light-bulb", "automobile", "airplane", "radio", "film", "television", "penicillin", "atomic-bomb", "transistor", "satellite", "computer", "internet", "mobile-phone", "high-speed-rail"])
    assert.ok(INVENTIONS.some((i) => i.id === id), id);
});
test("每項都有中英名、說明、來源（https）", () => {
  for (const i of INVENTIONS) {
    for (const k of ["name", "name_en", "summary"]) assert.ok(typeof i[k] === "string" && i[k].length > 0, `${i.id}.${k}`);
    assert.ok(i.sources.length >= 1, `${i.id} 沒有來源`);
    for (const s of i.sources) { assert.match(s.url, /^https:\/\//, i.id); assert.ok(s.title && ["world", "taiwan"].includes(s.scope), i.id); }
  }
});
test("年份是數字；到台年份是數字或 null，null 時有說明", () => {
  for (const i of INVENTIONS) {
    assert.ok(Number.isFinite(i.year), `${i.id}.year`);
    assert.ok(i.taiwan.year === null || Number.isFinite(i.taiwan.year), `${i.id}.taiwan.year`);
    assert.ok(i.taiwan.note.length > 0, `${i.id} 缺到台說明`);
    if (i.taiwan.year !== null) assert.ok(i.sources.some((s) => s.scope === "taiwan"), `${i.id} 有到台年份卻沒有台灣來源`);
  }
});
test("差距年數 = 到台年份 − 發明年份；null 時為 null；不為負", () => {
  assert.equal(gapYears(INVENTIONS.find((i) => i.id === "railway")), 1891 - 1825);
  assert.equal(gapYears(INVENTIONS.find((i) => i.id === "satellite")), 1999 - 1957);
  assert.equal(gapYears(INVENTIONS.find((i) => i.id === "gunpowder")), null);
  for (const i of INVENTIONS) { const g = gapYears(i); assert.ok(g === null || g >= 0, i.id); }
});
test("地區存在於 world-eras 的 regions（或「other」且有 place）", () => {
  for (const i of INVENTIONS) {
    assert.ok(regionIds.has(i.region), `${i.id}: ${i.region}`);
    if (i.region === "other") assert.ok(i.place, `${i.id} 缺 place`);
    assert.ok(regionName(i).length > 0);
  }
});
test("印刷術、火藥、指南針標為中國先發明", () => {
  for (const id of ["woodblock-printing", "gunpowder", "compass"]) assert.equal(INVENTIONS.find((i) => i.id === id).region, "china");
});
test("inventionsInRange 與 inventionsNear", () => {
  assert.ok(inventionsInRange(1895, 1945).some((i) => i.id === "airplane"));
  const n = inventionsNear(1891);
  assert.ok(n.length <= 3 && n.every((i) => Math.abs(i.year - 1891) <= 30));
  assert.deepEqual(inventionsNear(-20000), []);
});
