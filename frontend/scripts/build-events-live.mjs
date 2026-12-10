// node scripts/build-events-live.mjs
// 把修正套回 events.draft.json（就地更新），再產生上線用 src/data/events.json。
import fs from "node:fs";
const draftPath = new URL("../src/data/events.draft.json", import.meta.url);
const livePath = new URL("../src/data/events.json", import.meta.url);
const d = JSON.parse(fs.readFileSync(draftPath, "utf8"));

// 禁用照片（授權／內容審查未過）與已確認內容不符者。
// 2026-12-11 使用者決定：霧社事件現場、228 Incident h、小林村（VOA）、Guang Fu 921 四張採用；美麗島雜誌封面仍不用。
export const BANNED = [
  "美麗島雜誌 Formosa - The Magazine of TAIWAN's Democratic Movement.jpg",
  // 開啟 Commons 頁確認：是 2009 年九二一十週年紀念活動的室內照，不是災情，不放在災害事件卡
  "921 pic.jpg",
];
// 傷亡現場照片：網站預設模糊，點一下才顯示；這段文字顯示在照片上
export const SENSITIVE = {
  "The scene of the Wushe Incident.JPG": "這張是傷亡現場：霧社事件後的公學校官舍（1930 年 10 月）。",
};
const AKA = {
  "d-01": ["八仙洞遺址", "Baxian Cave Site"],
  "d-02": ["十三行文化", "Shisanhang Culture"],
  "d-03": ["大員（Tayouan）", "安平古堡", "Fort Zeelandia"],
  "d-04": ["聖薩爾瓦多城（Fort San Salvador）", "和平島舊稱社寮島"],
  "d-05": ["國姓爺攻台", "鄭成功收復台灣（傳統稱法）", "熱蘭遮城之役（Siege of Fort Zeelandia）"],
  "d-06": ["全臺首學", "台南孔子廟"],
  "d-07": ["滬尾開港", "紅毛城又稱安東尼堡（Fort San Domingo）"],
  "d-08": ["日本稱「台灣出兵」", "征台之役", "Japanese expedition to Taiwan, 1874"],
  "d-09": ["縱貫線", "Western Trunk Line"],
  "d-10": ["霧社起義", "Musha Incident"],
  "d-11": ["關刀山大地震", "新竹台中地震", "1935 Taichu–Shinchiku earthquake"],
  "d-12": ["二二八事變", "228 Incident"],
  "d-13": ["戒嚴時期政治案件", "景美軍法看守所"],
  "d-14": ["高雄事件（當時官方稱法）", "Formosa Incident"],
  "d-15": ["解嚴", "Lifting of martial law"],
  "d-16": ["野百合學運", "Wild Lily movement"],
  "d-17": ["集集大地震", "Chi-Chi earthquake", "1999 Jiji earthquake"],
  "d-18": ["921 地震教育園區", "光復國中"],
  "d-19": ["高鐵", "THSR"],
  "d-20": ["八八水災", "莫拉克風災", "Typhoon Morakot"],
};
const FIX = {
  "d-08": [["summary", "其中約 54 人在", "其中約 54 人（估計）在"]],
  "d-10": [["summary", "造成一百多位日本人死亡。", "造成一百多位日本人死亡（估計，常見說法約 134 人）。"]],
  "d-11": [["summary", "約 3,300 人死亡，", "約 3,300 人死亡（估計，各統計為 3,276 至 3,279 人），"]],
  "d-12": [["summary", "常見的研究範圍約從一萬八千到兩萬八千人。", "常見的研究估計約為一萬八千到兩萬八千人（估計，仍有爭議）。"]],
  "d-17": [
    ["summary", "規模 7.3（芮氏）的地震", "規模 7.3（芮氏規模；美國地質調查所等採矩規模 7.7）的地震"],
    ["summary", "全台約 2,400 人死亡、", "全台約 2,400 人死亡（估計，常見數字為 2,415 人）、"],
    ["summary_en", "A magnitude 7.3 earthquake", "A magnitude 7.3 (Richter; Mw 7.7 by USGS) earthquake"],
  ],
  "d-19": [
    ["summary", "2007 年 1 月，台灣高鐵從台北到高雄左營通車，", "2007 年 1 月 5 日，台灣高鐵板橋至左營先通車，3 月 2 日延伸到台北，"],
    ["summary_en", "opened in January 2007, cutting", "opened between Banqiao and Zuoying on 5 January 2007 and reached Taipei on 2 March, cutting"],
  ],
  "d-20": [
    ["summary", "四百多人罹難。全台死亡與失蹤人數約 680 人上下，各機關統計略有不同。", "約 400 至 490 人罹難或失蹤，各來源不同（估計）。全台 677 人死亡、22 人失蹤（國發會）。"],
    ["summary_en", "about 680 people died or went missing overall", "677 people died and 22 went missing nationwide (NDC)"],
  ],
};
for (const e of d) {
  e.aka = AKA[e.id] ?? e.aka;
  for (const [k, a, b] of FIX[e.id] ?? []) {
    if (e[k].includes(b)) continue; // 已套用，可重跑
    if (!e[k].includes(a)) throw new Error(`${e.id}.${k} 找不到：${a}`);
    e[k] = e[k].replace(a, b);
  }
}
fs.writeFileSync(draftPath, JSON.stringify(d, null, 2) + "\n");

const LIC = (t) => ({
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
})[t];
const live = d.map((e) => {
  if (e.round2) { const { round2, note, ...rest } = e; return { ...rest, sources: e.sources.map((s) => ({ title: s.title, url: s.url })) }; } // 第二輪事件已是上線格式
  const photos = e.photos
    .filter((p) => p.license_status === "ok" && !BANNED.includes(p.file))
    .map((p) => ({
      url: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(p.file)}?width=640`,
      file_page: p.file_page,
      attribution: p.attribution ?? p.credit,
      license: p.license_type,
      license_url: LIC(p.license_type) ?? p.file_page,
      ...(p.file.startsWith("De zelfopoffering") ? { imagined: true } : {}),
      ...(SENSITIVE[p.file] ? { sensitive: true, warning: SENSITIVE[p.file] } : {}),
    }))
    .sort((a, b) => (a.sensitive ? 1 : 0) - (b.sensitive ? 1 : 0)); // 傷亡現場照片排最後
  return {
    id: e.id, era: e.era, ...(e.sub_era ? { sub_era: e.sub_era } : {}), year: e.year, year_label: e.year_label, title: e.title, title_en: e.title_en,
    summary: e.summary, summary_en: e.summary_en, aka: e.aka, location: e.location,
    lat: e.lat, lng: e.lng, severity: e.severity,
    ...(e.reflection ? { reflection: e.reflection } : {}),
    sources: e.sources.map((s) => ({ title: s.title, url: s.url })),
    photos,
  };
});
fs.writeFileSync(livePath, JSON.stringify(live, null, 2) + "\n");
console.log(`events.json：${live.length} 件，照片 ${live.reduce((n, e) => n + e.photos.length, 0)} 張`);
