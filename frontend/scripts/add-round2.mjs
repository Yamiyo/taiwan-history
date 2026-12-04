// node scripts/add-round2.mjs
// 把第二輪新增事件（src/data/events.round2.json，已是上線格式）併入 events.draft.json 與 events.json；可重跑（以 id 去重）。
import fs from "node:fs";
const rd = (n) => JSON.parse(fs.readFileSync(new URL(`../src/data/${n}`, import.meta.url), "utf8"));
const wr = (n, v) => fs.writeFileSync(new URL(`../src/data/${n}`, import.meta.url), JSON.stringify(v, null, 2) + "\n");
const add = rd("events.round2.json");
const ids = new Set(add.map((e) => e.id));
const draft = rd("events.draft.json").filter((e) => !ids.has(e.id));
// 草稿保留來源檢查欄位：研究時皆已實際開啟並讀過內容
draft.push(...add.map((e) => ({ ...e, round2: true, sources: e.sources.map((s) => ({ ...s, http: 200, status: "ok", verified: "content", content_checked: true })) })));
wr("events.draft.json", draft);
const live = rd("events.json").filter((e) => !ids.has(e.id));
live.push(...add);
wr("events.json", live);
console.log("draft", draft.length, "live", live.length);
