import test from "node:test";
import assert from "node:assert/strict";
import { REGIONS, WORLD, segmentAt, worldAt } from "../src/lib/world.ts";
import events from "../src/data/events.json" with { type: "json" };

test("每個地區的區段首尾相接並涵蓋 -30000..2030", () => {
  for (const r of REGIONS) {
    const s = WORLD.regions[r.id];
    assert.equal(s[0].start, -30000);
    assert.equal(s.at(-1).end, 2030);
    for (let i = 1; i < s.length; i++) assert.equal(s[i].start, s[i - 1].end, `${r.id} #${i}`);
  }
});
test("年份對應：起點含、終點不含", () => {
  const cn = WORLD.regions.china;
  assert.equal(segmentAt(cn, 1644).label, "清");
  assert.equal(segmentAt(cn, 1643).label, "明");
  assert.equal(segmentAt(cn, 1895).label, "清");
  assert.equal(segmentAt(cn, 1912).label, "中華民國（中國大陸）");
  assert.match(segmentAt(cn, 1949).label, /中華人民共和國/);
});
test("worldAt 對台灣歷史上的年份回傳四個地區", () => {
  const w = Object.fromEntries(worldAt(1624).map((r) => [r.id, r.seg.label]));
  assert.equal(w.china, "明");
  assert.equal(w.japan, "江戶");
  assert.equal(w.europe, "大航海與宗教改革");
  assert.equal(w.americas, "殖民地時期");
  assert.equal(Object.keys(w).length, 4);
});
test("超出範圍的年份夾到首尾；每個事件年份都有結果", () => {
  assert.equal(segmentAt(WORLD.regions.japan, 3000).label, "令和");
  assert.equal(segmentAt(WORLD.regions.japan, -99999).label, "舊石器時代");
  for (const e of events) assert.equal(worldAt(e.year).length, 4, e.id);
});
test("日治時期的日本是明治→昭和", () => {
  assert.equal(segmentAt(WORLD.regions.japan, 1895).label, "明治");
  assert.equal(segmentAt(WORLD.regions.japan, 1930).label, "昭和");
});
