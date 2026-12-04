import test from "node:test";
import assert from "node:assert/strict";
import { islandAt } from "../src/lib/geo.ts";
import names from "../src/data/names.json" with { type: "json" };

test("名稱演進至少 8 筆，且每筆有年代、說明、來源", () => {
  assert.ok(names.names.length >= 8);
  for (const n of names.names) {
    assert.ok(n.year_label && n.summary && n.name, n.id);
    assert.ok(n.sources.length >= 1 && n.sources.every((s) => s.url.startsWith("http") && s.verified === true), n.id);
  }
});
test("地名演進至少 10 筆，座標在陸地內，每筆有原因與來源", () => {
  assert.ok(names.places.length >= 10);
  assert.equal(new Set(names.places.map((p) => p.id)).size, names.places.length);
  for (const p of names.places) {
    assert.ok(p.old_name && p.new_name && p.reason && p.year_label, p.id);
    assert.notEqual(islandAt(p.lat, p.lng), null, `${p.id} 座標不在陸地`);
    assert.ok(p.sources.length >= 1 && p.sources.every((s) => s.url.startsWith("http") && s.verified === true), p.id);
  }
});
test("戰後地名演進：至少 6 筆 1945 年以後的改名，且含新北市、桃園市、鳳山區", () => {
  const after = names.places.filter((p) => p.year >= 1945);
  assert.ok(after.length >= 6, String(after.length));
  const all = after.map((p) => p.new_name).join("|");
  for (const k of ["新北市", "桃園市", "鳳山區", "陽明山"]) assert.ok(all.includes(k), k);
});
test("必要的名稱都有：大員、福爾摩沙、東番、臺灣府、臺灣省", () => {
  const all = names.names.map((n) => n.name).join("|");
  for (const k of ["大員", "福爾摩沙", "東番", "臺灣府", "臺灣省"]) assert.ok(all.includes(k), k);
});
test("必要的地名：打狗、艋舺、大墩、諸羅、雞籠、竹塹、阿猴/阿緱、葫蘆墩、打貓", () => {
  const all = names.places.map((p) => p.old_name).join("|");
  for (const k of ["打狗", "艋舺", "大墩", "諸羅", "雞籠", "竹塹", "葫蘆墩", "打貓"]) assert.ok(all.includes(k), k);
  assert.ok(/阿猴|阿緱/.test(all));
});
