import test from "node:test";
import assert from "node:assert/strict";
import { scrollArrived, eraIdAtX, yearToX, ERAS } from "../src/lib/timeline.ts";

test("scrollArrived: 途中不算到位，到目標才算", () => {
  assert.equal(scrollArrived(100, 1500, 3000), false);
  assert.equal(scrollArrived(1499, 1500, 3000), true);
  assert.equal(scrollArrived(1490, 1500, 3000), false);
});
test("scrollArrived: 目標超出兩端時，夾在兩端也算到位", () => {
  assert.equal(scrollArrived(0, -80, 3000), true);
  assert.equal(scrollArrived(3000, 3200, 3000), true);
  assert.equal(scrollArrived(2000, 3200, 3000), false);
});
test("從史前捲到民國途中，中間位置確實會被判成中間時代（所以途中必須忽略）", () => {
  const mid = new Set();
  for (let x = 0; x <= yearToX(1950); x += 20) mid.add(eraIdAtX(x, "prehistory"));
  assert.ok(mid.has("qing") && mid.has("japan"));
  assert.equal(eraIdAtX(yearToX(1950), "prehistory"), ERAS.at(-1).id);
});
