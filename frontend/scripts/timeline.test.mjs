import test from "node:test";
import assert from "node:assert/strict";
import { ERAS, TOTAL_WIDTH, yearToX, xToYear, eraIndexOf, formatYear } from "../src/lib/timeline.ts";

test("yearToX is monotonic and bounded", () => {
  let prev = -1;
  for (let y = -30000; y <= 2030; y += 7) {
    const x = yearToX(y);
    assert.ok(x >= prev && x >= 0 && x <= TOTAL_WIDTH);
    prev = x;
  }
});
test("era boundaries land on cumulative widths", () => {
  assert.equal(yearToX(-30000), 0);
  assert.equal(yearToX(1624), ERAS[0].width);
  assert.equal(yearToX(2030), TOTAL_WIDTH);
});
test("prehistory is compressed", () => {
  assert.ok(yearToX(1624) < 600); // 3 萬年只佔約 520 px
  assert.ok(yearToX(-3000) < yearToX(200) && yearToX(200) < yearToX(1544) && yearToX(1544) < yearToX(1624));
});
test("round trip", () => {
  for (const y of [-30000, -3000, -500, 1630, 1800, 1920, 1960, 1999.5, 2010]) assert.ok(Math.abs(xToYear(yearToX(y)) - y) < 1e-6);
});
test("eraIndexOf / formatYear", () => {
  assert.equal(ERAS[eraIndexOf(1999)].id, "quake");
  assert.equal(ERAS[eraIndexOf(1945)].id, "martial-law");
  assert.equal(formatYear(-3000), "前3000年");
});

import { ALL, eventsInEra, eraById, eraIdAtX } from "../src/lib/timeline.ts";
import events from "../src/data/events.json" with { type: "json" };
test("eventsInEra：只回傳該時代事件", () => {
  const out = eventsInEra(events, "dutch-spanish");
  assert.ok(out.length >= 2 && out.every((e) => e.era === "荷西時期"));
  assert.ok(events.filter((e) => e.era === "荷西時期").length === out.length);
});
test("eventsInEra：all／未知 id 回傳全部", () => {
  assert.equal(eventsInEra(events, ALL).length, events.length);
  assert.equal(eventsInEra(events, "nope").length, events.length);
});
test("每個時代都有事件，且 eraIdAtX 與 yearToX 一致", () => {
  for (const e of ERAS) {
    assert.ok(eventsInEra(events, e.id).length >= 2, e.id);
    assert.equal(eraIdAtX(yearToX((e.start + e.end) / 2)), e.id);
    assert.equal(eraById(e.id).name, e.name);
  }
});
