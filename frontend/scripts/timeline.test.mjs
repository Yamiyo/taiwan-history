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
  assert.equal(ERAS[eraIndexOf(1999)].id, "roc");
  assert.equal(ERAS[eraIndexOf(1945)].id, "roc");
  assert.equal(subEraAt(1999).id, "democracy");
  assert.equal(subEraAt(1945).id, "martial-law");
  assert.equal(subEraAt(2000).id, "modern");
  assert.equal(subEraAt(1900), undefined);
  assert.equal(formatYear(-3000), "前3000年");
});

import { ALL, ROC_SUBS, eventsInEra, eraById, eraIdAtX, eraIdForEvent, subEraAt, topEraOf } from "../src/lib/timeline.ts";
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
test("中華民國時期：子時期寬度相加 = 時代寬度，首尾相接", () => {
  const roc = eraById("roc");
  assert.equal(roc.subs.reduce((n, s) => n + s.width, 0), roc.width);
  assert.equal(roc.subs[0].start, roc.start);
  assert.equal(roc.subs.at(-1).end, roc.end);
  for (let i = 1; i < roc.subs.length; i++) assert.equal(roc.subs[i].start, roc.subs[i - 1].end);
});
test("eventsInEra：中華民國時期含所有子時期事件，子時期只含自己的；九二一在民主化", () => {
  const all = eventsInEra(events, "roc");
  assert.ok(all.length >= 6 && all.every((e) => e.era === "中華民國時期" && e.sub_era));
  let n = 0;
  for (const s of ROC_SUBS) {
    const l = eventsInEra(events, s.id);
    assert.ok(l.length >= 2, s.id);
    for (const e of l) assert.equal(subEraAt(e.year).name, s.name, e.id);
    n += l.length;
  }
  assert.equal(n, all.length);
  assert.ok(eventsInEra(events, "democracy").some((e) => e.title.includes("九二一")));
});
test("eraIdAtX：選子時期時拖動只在中華民國時期內換子時期；選時代時維持時代", () => {
  const x = yearToX(1995);
  assert.equal(eraIdAtX(x), "roc");
  assert.equal(eraIdAtX(x, "roc"), "roc");
  assert.equal(eraIdAtX(x, "martial-law"), "democracy");
  assert.equal(eraIdAtX(yearToX(1800), "martial-law"), "qing");
  assert.equal(topEraOf("modern").id, "roc");
});
test("eraIdForEvent：事件在篩選內不動；子時期篩選跨到別的子時期；跨出時代回時代", () => {
  const e = events.find((x) => x.sub_era === "民主化");
  assert.equal(eraIdForEvent(e, "roc"), "roc");
  assert.equal(eraIdForEvent(e, "democracy"), "democracy");
  assert.equal(eraIdForEvent(e, "martial-law"), "democracy");
  assert.equal(eraIdForEvent(e, "japan"), "roc");
  assert.equal(eraIdForEvent(e, ALL), ALL);
});

import { stepEvent } from "../src/lib/timeline.ts";
import evs from "../src/data/events.json" with { type: "json" };
const sorted = evs.slice().sort((a, b) => a.year - b.year);
const ofEra = (n) => sorted.filter((e) => e.era === n);
test("stepEvent：史前最後一件 › 跳到荷西時期第一件並換時代", () => {
  const last = ofEra("原住民／史前").at(-1);
  const r = stepEvent(sorted, last.id, "prehistory", 1);
  assert.equal(r.eraId, "dutch-spanish");
  assert.equal(r.id, ofEra("荷西時期")[0].id);
});
test("stepEvent：荷西第一件 ‹ 回到史前最後一件", () => {
  const r = stepEvent(sorted, ofEra("荷西時期")[0].id, "dutch-spanish", -1);
  assert.deepEqual(r, { id: ofEra("原住民／史前").at(-1).id, eraId: "prehistory" });
});
test("stepEvent：時代內正常前進，不換時代", () => {
  const l = ofEra("日治時期");
  const r = stepEvent(sorted, l[0].id, "japan", 1);
  assert.deepEqual(r, { id: l[1].id, eraId: "japan" });
});
test("stepEvent：只有整條時間軸頭尾回 null", () => {
  assert.equal(stepEvent(sorted, sorted[0].id, "prehistory", -1), null);
  const last = sorted.at(-1);
  assert.equal(stepEvent(sorted, last.id, "roc", 1), null);
  assert.equal(stepEvent(sorted, last.id, "modern", 1), null);
  assert.equal(stepEvent(sorted, sorted[0].id, ALL, -1), null);
});
test("stepEvent：全部模式在所有事件間移動、篩選維持 all", () => {
  for (let i = 0; i < sorted.length - 1; i++) assert.deepEqual(stepEvent(sorted, sorted[i].id, ALL, 1), { id: sorted[i + 1].id, eraId: ALL });
});
test("stepEvent：逐件走完整條，每個事件恰好走過一次且時代篩選與事件一致", () => {
  let id = sorted[0].id, era = "prehistory", n = 1;
  for (let r; (r = stepEvent(sorted, id, era, 1)); n++) { id = r.id; era = r.eraId; assert.equal(eraById(era).name, sorted.find((e) => e.id === id).era); }
  assert.equal(n, sorted.length);
});
test("stepEvent：選子時期時，跨子時期與跨時代都可用箭頭", () => {
  const dem = eventsInEra(sorted, "democracy"), mar = eventsInEra(sorted, "martial-law"), mod = eventsInEra(sorted, "modern");
  assert.deepEqual(stepEvent(sorted, dem.at(-1).id, "democracy", 1), { id: mod[0].id, eraId: "modern" });
  assert.deepEqual(stepEvent(sorted, dem[0].id, "democracy", -1), { id: mar.at(-1).id, eraId: "martial-law" });
  assert.deepEqual(stepEvent(sorted, mar[0].id, "martial-law", -1), { id: ofEra("日治時期").at(-1).id, eraId: "japan" });
  assert.deepEqual(stepEvent(sorted, ofEra("日治時期").at(-1).id, "japan", 1), { id: ofEra("中華民國時期")[0].id, eraId: "roc" });
});
test("stepEvent：略過沒有事件的時代", () => {
  const sub = sorted.filter((e) => e.era !== "鄭氏時期");
  const r = stepEvent(sub, sub.filter((e) => e.era === "荷西時期").at(-1).id, "dutch-spanish", 1);
  assert.equal(r.eraId, "qing");
});
