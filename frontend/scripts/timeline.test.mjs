import test from "node:test";
import assert from "node:assert/strict";
import { ERAS, TOTAL_WIDTH, yearToX, xToYear, eraIndexOf, formatYear } from "../src/lib/timeline.ts";

test("yearToX is monotonic and bounded", () => {
  let prev = -1;
  for (let y = -3000; y <= 2030; y += 7) {
    const x = yearToX(y);
    assert.ok(x >= prev && x >= 0 && x <= TOTAL_WIDTH);
    prev = x;
  }
});
test("era boundaries land on cumulative widths", () => {
  assert.equal(yearToX(-3000), 0);
  assert.equal(yearToX(1624), ERAS[0].width);
  assert.equal(yearToX(2030), TOTAL_WIDTH);
});
test("prehistory is compressed", () => {
  assert.ok(yearToX(1624) < 500);
});
test("round trip", () => {
  for (const y of [-3000, -500, 1630, 1800, 1920, 1960, 1999.5, 2010]) assert.ok(Math.abs(xToYear(yearToX(y)) - y) < 1e-6);
});
test("eraIndexOf / formatYear", () => {
  assert.equal(ERAS[eraIndexOf(1999)].id, "quake");
  assert.equal(ERAS[eraIndexOf(1945)].id, "martial-law");
  assert.equal(formatYear(-3000), "前3000年");
});
