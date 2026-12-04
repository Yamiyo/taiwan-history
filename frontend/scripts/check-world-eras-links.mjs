// 實際連線檢查 world-eras.json 的所有來源網址（需要網路；不納入 npm test）。用法：node scripts/check-world-eras-links.mjs
import { WORLD_ERAS } from "../src/lib/worldEras.ts";
const bad = [];
for (const [k, s] of Object.entries(WORLD_ERAS.sources)) {
  let ok = false;
  for (let t = 0; t < 5 && !ok; t++) {
    const r = await fetch(s.url, { headers: { "User-Agent": "taiwan-history-link-check/1.0 (research project)" } });
    if (r.status === 429) { await new Promise((x) => setTimeout(x, 5000 * (t + 1))); continue; }
    ok = r.ok;
    if (!ok) bad.push(`${r.status} ${k}`);
    break;
  }
  await new Promise((x) => setTimeout(x, 400));
}
console.log(bad.length ? `失敗：\n${bad.join("\n")}` : `OK：${Object.keys(WORLD_ERAS.sources).length} 個來源網址皆可開啟`);
process.exit(bad.length ? 1 : 0);
