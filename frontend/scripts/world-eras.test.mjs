import test from "node:test";
import assert from "node:assert/strict";
import { WORLD_ERAS, currentRow, rowsOfEra, cellSources } from "../src/lib/worldEras.ts";
import { ERAS } from "../src/lib/timeline.ts";

const { rows, regions, cells, sources } = WORLD_ERAS;

test("地區共 9 欄", () => assert.equal(regions.length, 9));
test("列與 timeline.ts 時代一致、首尾相接並涵蓋 -30000..2030", () => {
  assert.equal(rows[0].start, -30000);
  assert.equal(rows.at(-1).end, 2030);
  for (let i = 1; i < rows.length; i++) assert.equal(rows[i].start, rows[i - 1].end, rows[i].id);
  for (const e of ERAS) {
    const rs = rowsOfEra(e.id);
    assert.ok(rs.length >= 1, `${e.id} 沒有列`);
    assert.equal(rs[0].start, e.start, e.id);
    assert.equal(rs.at(-1).end, e.end, e.id);
  }
  for (const r of rows) assert.ok(ERAS.some((e) => e.id === r.eraId), r.id);
});
test("每個時代 × 每個地區都有格；欄位齊全", () => {
  for (const row of rows) for (const reg of regions) {
    const c = cells[row.id]?.[reg.id];
    assert.ok(c, `${row.id} × ${reg.id} 缺格`);
    for (const k of ["name", "lead", "years", "event"]) assert.ok(typeof c[k] === "string" && c[k].length > 0, `${row.id}×${reg.id}.${k}`);
    assert.ok(Number.isFinite(c.start) && Number.isFinite(c.end) && c.start < c.end, `${row.id}×${reg.id} 年份`);
  }
});
test("每格至少 1 個 https 來源，且來源鍵都存在", () => {
  for (const row of rows) for (const reg of regions) {
    const c = cells[row.id][reg.id];
    assert.ok(c.src.length >= 1, `${row.id}×${reg.id} 無來源`);
    assert.equal(cellSources(c).length, c.src.length, `${row.id}×${reg.id} 來源鍵不存在`);
    for (const s of cellSources(c)) assert.match(s.url, /^https:\/\//);
  }
  for (const [k, s] of Object.entries(sources)) assert.ok(s.title && s.url, k);
});
test("每格年份與該台灣時代有重疊", () => {
  for (const row of rows) for (const reg of regions) {
    const c = cells[row.id][reg.id];
    assert.ok(c.start < row.end && c.end > row.start, `${row.id}×${reg.id}：${c.start}–${c.end} 與 ${row.start}–${row.end} 不重疊`);
  }
});
test("鄭氏時期的格子對應範例（中國康熙、法國路易十四、英國斯圖亞特復辟）", () => {
  assert.match(cells.zheng.china.lead, /康熙/);
  assert.match(cells.zheng.france.lead, /路易十四/);
  assert.match(cells.zheng.uk.name, /復辟/);
  assert.match(cells.zheng.japan.name, /江戶/);
});
test("currentRow：史前依年份選段，其他時代取唯一列，無效 id 回傳 undefined", () => {
  assert.equal(currentRow("prehistory", -30000).id, "p1");
  assert.equal(currentRow("prehistory", -3000).id, "p2");
  assert.equal(currentRow("prehistory", 1544).id, "p4");
  assert.equal(currentRow("zheng", 1662).id, "zheng");
  assert.equal(currentRow("nope", 1), undefined);
});
