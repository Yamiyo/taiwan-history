import test from "node:test";
import assert from "node:assert/strict";
import { check } from "./check-indigenous.mjs";
import tribes from "../src/data/tribes.json" with { type: "json" };
import territories from "../src/data/territories.json" with { type: "json" };
import { getTerritoriesAt } from "../src/lib/territories.ts";

test("地區、族群、部落、遷徙資料通過檢查", () => {
  const { errors } = check();
  assert.deepEqual(errors, []);
});
test("部落至少 60 個，至少 15 個有遷徙資料", () => {
  const { stats } = check();
  assert.ok(stats.tribes >= 60, String(stats.tribes));
  assert.ok(stats.tribesWithMigrations >= 15, String(stats.tribesWithMigrations));
  assert.equal(tribes.tribes.length, stats.tribes);
});
test("同一時代內依年份切換地區劃分", () => {
  const ids = (e, y) => getTerritoriesAt(territories.territories, e, y).map((t) => t.id);
  assert.ok(ids("zheng", 1670).includes("zheng-chengtian"));
  assert.ok(ids("zheng", 1670).includes("zheng-penghu"));
  assert.ok(ids("qing", 1700).includes("qing-zhuluo"));
  assert.ok(ids("qing", 1750).includes("qing-changhua"));
  assert.ok(ids("qing", 1880).includes("qing-taipei-fu"));
  assert.ok(ids("qing", 1890).includes("qing-taitung-zhou"));
  assert.ok(!ids("qing", 1890).includes("qing-taipei-fu"));
  assert.ok(ids("japan", 1930).includes("japan-penghu"));
  assert.ok(!ids("japan", 1900).includes("japan-penghu"));
  assert.ok(ids("qing", 1683).length > 0);
});
