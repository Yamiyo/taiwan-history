// 檢查地區劃分、族群、部落與遷徙資料。執行：node scripts/check-indigenous.mjs（有錯誤時 exit 1）
import { islandAt } from "../src/lib/geo.ts";
import { ERAS } from "../src/lib/timeline.ts";
import territories from "../src/data/territories.json" with { type: "json" };
import groups from "../src/data/indigenous-groups.json" with { type: "json" };
import tribes from "../src/data/tribes.json" with { type: "json" };

const LAT = [20, 26.5], LNG = [118, 123]; // 臺澎金馬、蘭嶼周邊與菲律賓巴丹島（遷徙傳說起點）的合理範圍
const okLatLng = (la, ln) => Number.isFinite(la) && Number.isFinite(ln) && la >= LAT[0] && la <= LAT[1] && ln >= LNG[0] && ln <= LNG[1];
const hasSource = (s) => Array.isArray(s) && s.some((x) => x.title && /^https?:\/\//.test(x.url ?? ""));

export function check() {
  const errors = [];
  const err = (m) => errors.push(m);
  const groupIds = new Set(groups.groups.map((g) => g.id));
  const tribeIds = new Set();

  // 部落
  for (const t of tribes.tribes) {
    if (tribeIds.has(t.id)) err(`部落 id 重複：${t.id}`);
    tribeIds.add(t.id);
    if (!groupIds.has(t.group_id)) err(`${t.id}：group_id「${t.group_id}」不存在`);
    const { lat, lng } = t.location ?? {};
    if (!okLatLng(lat, lng)) err(`${t.id}：座標不合法 ${lat},${lng}`);
    else if (islandAt(lat, lng) === null) err(`${t.id}（${t.name}）：座標 ${lat},${lng} 不在陸地內`);
    if (typeof t.still_exists !== "boolean") err(`${t.id}：缺 still_exists`);
    if (!t.description || t.description.length < 20) err(`${t.id}：缺簡述`);
    if (!hasSource(t.sources)) err(`${t.id}：沒有附網址的來源`);
    for (const [i, m] of (t.migrations ?? []).entries()) {
      const tag = `${t.id} 遷徙 #${i + 1}`;
      for (const k of ["from", "to"]) {
        const p = m[k];
        if (!p?.name || !okLatLng(p.lat, p.lng)) err(`${tag}：${k} 地名或座標不合法`);
      }
      if (!m.period) err(`${tag}：缺年代`);
      if (typeof m.approximate !== "boolean") err(`${tag}：缺 approximate`);
      if (!m.reason) err(`${tag}：缺原因`);
      if (!m.source?.url) err(`${tag}：缺來源`);
      if (m.year_start != null && m.year_end != null && m.year_start > m.year_end) err(`${tag}：年份顛倒`);
    }
  }
  // 族群
  for (const g of groups.groups) {
    for (const id of g.tribes) if (!tribeIds.has(id)) err(`族群 ${g.id}：tribes 裡的 ${id} 不存在`);
    const own = tribes.tribes.filter((t) => t.group_id === g.id).map((t) => t.id).sort().join();
    if (own !== [...g.tribes].sort().join()) err(`族群 ${g.id}：tribes 欄位與 tribes.json 的 group_id 不一致`);
    if (!hasSource(g.sources)) err(`族群 ${g.id}：沒有附網址的來源`);
  }
  // 地區
  const ids = new Set();
  for (const t of territories.territories) {
    if (ids.has(t.id)) err(`地區 id 重複：${t.id}`);
    ids.add(t.id);
    const era = ERAS.find((e) => e.id === t.era_id);
    if (!era) { err(`${t.id}：era_id「${t.era_id}」不存在`); continue; }
    if (t.year_start > t.year_end) err(`${t.id}：年份顛倒`);
    if (t.year_start < era.start || t.year_end > era.end) err(`${t.id}：${t.year_start}–${t.year_end} 超出時代「${era.name}」${era.start}–${era.end}`);
    if (!hasSource(t.sources)) err(`${t.id}：沒有附網址的來源`);
    if (t.approximate && !/示意/.test(t.description)) err(`${t.id}：approximate=true 但說明沒有寫「示意」`);
    if (!okLatLng(t.center[1], t.center[0])) err(`${t.id}：center 不合法`);
  }
  // 同一時代的任一年都至少有一塊區域（含沒有涵蓋時以最近一組補上，所以只檢查非空）
  for (const e of ERAS) {
    const n = territories.territories.filter((t) => t.era_id === e.id).length;
    if (["dutch-spanish", "zheng", "qing", "japan"].includes(e.id) && n < 2) err(`時代 ${e.id}：地區少於 2 塊`);
  }
  const stats = {
    territories: territories.territories.length,
    groups: groups.groups.length,
    tribes: tribes.tribes.length,
    tribesWithMigrations: tribes.tribes.filter((t) => t.migrations?.length).length,
    migrationSegments: tribes.tribes.reduce((n, t) => n + (t.migrations?.length ?? 0), 0),
  };
  return { errors, stats };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { errors, stats } = check();
  console.log(JSON.stringify(stats));
  for (const e of errors) console.log("FAIL", e);
  console.log(errors.length ? `${errors.length} 個錯誤` : "PASS 全部檢查通過");
  process.exit(errors.length ? 1 : 0);
}
