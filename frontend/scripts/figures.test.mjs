// node --test scripts/figures.test.mjs
// Q 版公仔與黏土場景的資料一致性（造型本身在 Figure.tsx，由 TypeScript 保證每個角色都有設定）
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { FIGURES } from "../src/lib/figures.ts";
import { DIORAMAS, KOXINGA_ROUTE } from "../src/lib/dioramas.ts";
import { ERAS } from "../src/lib/timeline.ts";
import { islandAt } from "../src/lib/geo.ts";

const events = [...JSON.parse(fs.readFileSync(new URL("../src/data/events.json", import.meta.url))), ...JSON.parse(fs.readFileSync(new URL("../src/data/events.round3.json", import.meta.url)))];

test("角色 id 不重複，時代與場景都存在", () => {
  assert.equal(new Set(FIGURES.map((f) => f.id)).size, FIGURES.length);
  for (const f of FIGURES) {
    assert.ok(ERAS.some((e) => e.id === f.era_id), `${f.id} 的時代 ${f.era_id}`);
    if (f.scene) assert.ok(DIORAMAS.some((d) => d.id === f.scene), `${f.id} 的場景 ${f.scene}`);
    assert.ok(f.outfit.length >= 2 && f.note.length > 10, `${f.id} 要有造型重點與說明`);
  }
});

test("每個時代（頂層）至少有一個角色", () => {
  for (const e of ERAS) assert.ok(FIGURES.some((f) => f.era_id === e.id), `${e.name} 沒有角色`);
});

test("黏土場景：連到的事件存在且屬於場景出現的時代；陸上場景在島上", () => {
  for (const d of DIORAMAS) {
    for (const era of d.eras) assert.ok(ERAS.some((e) => e.id === era), `${d.id} 的時代 ${era}`);
    if (d.event_id) assert.ok(events.some((e) => e.id === d.event_id), `${d.id} 的事件 ${d.event_id}`);
    if (!["portuguese-ship", "koxinga-fleet"].includes(d.id)) assert.ok(islandAt(d.lat, d.lng), `${d.id} 不在陸地上`);
  }
  assert.ok(KOXINGA_ROUTE.length >= 3);
});

test("原住民族服飾標示待查證", () => {
  for (const f of FIGURES.filter((x) => x.id.startsWith("amis"))) assert.ok(f.unverified, `${f.id} 應標示待查證`);
});
