// node frontend/scripts/gen-events-draft-md.mjs  → 由 events.draft.json 產生 docs/events-draft.md
import { readFileSync, writeFileSync } from "node:fs";
const ev = JSON.parse(readFileSync(new URL("../src/data/events.draft.json", import.meta.url), "utf8"));
const kindZh = { official: "官方", academic: "學術", reference: "百科/參考" };
const today = new Date().toISOString().slice(0, 10);
const nSrc = ev.reduce((n, e) => n + e.sources.length, 0);
const nContent = ev.reduce((n, e) => n + e.sources.filter((s) => s.verified === "content").length, 0);
const nNoContent = nSrc - nContent;
const nBad = ev.reduce((n, e) => n + e.sources.filter((s) => s.http !== 200).length, 0);
let md = `# 台灣歷史事件草稿（供使用者審閱）\n\n> 狀態：**草稿，尚未寫入 \`frontend/src/data/events.json\`**。資料檔：\`frontend/src/data/events.draft.json\`；檢查：\`node --experimental-strip-types frontend/scripts/check-events-draft.mjs\`。產生日期 ${today}。\n\n`;
md += `## 總表\n\n共 ${ev.length} 件，主要（major）${ev.filter((e) => e.severity === "major").length} 件。來源 ${nSrc} 筆：HTTP 非 200 的有 ${nBad} 筆；內容已讀（verified: content）${nContent} 筆，其餘 ${nNoContent} 筆為 status-only 或 unverified（見 docs/sources-review.md）。\n\n`;
md += `| # | 時代 | 年份 | 事件 | 地點 | 嚴重度 | 來源數 | 照片候選 |\n|---|---|---|---|---|---|---|---|\n`;
for (const e of ev) md += `| ${e.id} | ${e.era} | ${e.year_label} | ${e.title} | ${e.location}（${e.lat}, ${e.lng}） | ${e.severity} | ${e.sources.length} | ${e.photos.length} |\n`;
md += `\n來源狀態說明：\`http\` 是我用 HEAD/GET 取得的狀態碼；\`內容已讀\` 表示我確認頁面文字有出現該事件的關鍵字。台灣大百科（nrch.culture.tw）舊連結現在會顯示 not-found，所以沒有採用；國家文化資產網（nchdb）是前端渲染頁面，無法自動確認內容，也沒有採用。\n\n## 逐件詳細\n\n`;
for (const e of ev) {
  md += `### ${e.id}　${e.title}　${e.title_en}\n\n`;
  md += `- 時代：${e.era}　年份：${e.year_label}（時間軸 year=${e.year}）　嚴重度：**${e.severity}**\n- 地點：${e.location}　lat/lng：${e.lat}, ${e.lng}（已檢查在本島海岸多邊形內）\n\n`;
  md += `${e.summary}\n\nEnglish: ${e.summary_en}\n\n`;
  if (e.reflection) md += `**想一想：** ${e.reflection}\n\n`;
  md += `來源：\n\n`;
  for (const s of e.sources) md += `- [${s.title}](${s.url})　\`${kindZh[s.kind]}\`　http ${s.http}　verified: ${s.verified}\n`;
  md += `\n照片候選：${e.photos.length ? "（僅列候選，未下載；授權複核結果見 docs/photo-license-review.md）" : "無"}\n\n`;
  for (const p of e.photos) md += `- [${p.file}](${p.url})　作者/來源：${p.credit}　授權：${p.license}　複核：${p.license_status ?? "未複核"}${p.attribution ? `　標示：${p.attribution}` : ""}${p.note ? `　備註：${p.note}` : ""}\n`;
  if (e.photos.length) md += `\n`;
  if (e.note) md += `備註：${e.note}\n\n`;
}
md += `## 需要使用者決定的地方

1. **用語**：「牡丹社事件」「霧社事件」「二二八事件」「白色恐怖」是台灣通行名稱。牡丹社事件在日本稱「台灣出兵／征台之役」。要不要在草稿內加註不同稱呼？
2. **傷亡數字**：二二八（我只寫研究常見範圍 1.8 萬至 2.8 萬，未採單一數字）、霧社事件（只寫日方「一百多位」，未寫賽德克族傷亡）、八八水災（約 680 人上下）、小林村（四百多人）。要不要保留、改成只寫「估計」，或移到來源連結裡？
3. **severity 分級**：d-05（鄭成功攻台）是否算戰爭而列 major；d-18（921 地震教育園區）偏紀念教育，是否 major；d-13 白色恐怖年份取 1950 作為時間軸位置，是否合適。
4. **1935 新竹－台中地震與八八水災**：時代分段裡 1935 地震放在「日治時期」、八八水災放在「中華民國時期」的「現代」子時期（九二一地震在「民主化」子時期）。要不要新增一種「天災」標記或改時代名稱？
5. **早期事件座標**：八仙洞、安平、和平島的真實位置在簡化海岸線的外側或離岸，我把它們往島內微調（見各事件備註）。和平島是離岸小島，要不要特別處理？
6. **離島事件**：綠島（白色恐怖）、澎湖、金門（八二三砲戰）等沒有放，因為座標在本島外。要不要新增離島標記？
7. **外部資料**：台灣大百科全書的舊連結已失效；多件事件只有觀光署、博物館或維基百科作為來源（d-01、d-04、d-05、d-09、d-16 較弱）。要由我繼續補中研院台史所、國史館、國家人權博物館等一手或論文來源嗎？
8. **照片**：所有照片候選都來自 Wikimedia Commons。標示「Public domain」的老照片（如二二八、霧社）需要再確認原始出處與在台灣的著作權狀況；CC BY / CC BY-SA 的需要在網站註明作者與授權。d-05（鄭成功）沒有候選。
9. **要不要放的事件**：我沒有放 1895 乙未戰爭、1949 國民政府遷台、1950 年代土地改革、1996 首次總統直選、2014 太陽花運動、2000 年首次政黨輪替、同婚專法等。要加入或換掉哪些？
10. **野百合與解嚴**：解嚴令適用本島與澎湖，金馬到 1992 年才解嚴；要不要補一句？
`;
writeFileSync(new URL("../../docs/events-draft.md", import.meta.url), md);
console.log("wrote docs/events-draft.md", md.length, "chars");
