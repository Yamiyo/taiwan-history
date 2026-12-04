# 印章修正、離島名稱、重大發明對照

## A. 「重」印章不再被遮住

- 程式：`frontend/src/components/Taiwan.tsx` 的 `Marker`（`IMPRINT_TEX` 貼圖）。
- 原本：印章是平貼在地面的平面，從常見斜角看會被紅方塊和細杆擋住。
- 現在：印章改成 `<sprite>` billboard，放在方塊上方（y = 0.42）。
  - 永遠面向鏡頭。
  - `depthTest={false}`、`renderOrder={20}`：不被地形、杆子、方塊擋住。
  - `sizeAttenuation={false}`：螢幕上大小固定（`SEAL_SIZE = 0.055`，約視窗高度 5%），拉遠也讀得到。
  - 貼圖加上米白底，紅字在深色水墨地形上也清楚。
  - 材質 `toneMapped={false}`、不吃水墨著色：嚴肅模式時印章仍是紅色。
  - 蓋印動畫（由大縮小、由淡轉濃）沿用；`prefers-reduced-motion` 時直接定格，不播動畫。
- 只多一個 sprite（一張共用貼圖），沒有加 CanvasTexture 到方塊正面：billboard 已夠清楚，少一份貼圖。
- 截圖：`docs/screenshots/seal-d-08.png`（牡丹社事件，嚴肅模式）、`docs/screenshots/seal-d-12.png`（二二八）。

### A2. 離島名稱

- 原本只有金門、馬祖有名字（`Terrain` 裡依 patch 畫的 sprite，有深度測試，會被擋）。
- 現在：`Taiwan.tsx` 新增 `IslandNames`，統一畫五個離島的中英文名：澎湖 Penghu、金門 Kinmen、馬祖 Matsu、綠島 Green Island、蘭嶼 Orchid Island。舊的金門／馬祖 sprite 移除，避免重複。
  - billboard sprite，`depthTest={false}`、`renderOrder={15}`（低於印章的 20）。
  - 標籤放在各島南側海面上，不壓在島上，也不壓本島。
  - 嚴肅模式（墨色 ≥ 0.5）換成淺字深框的墨色貼圖。
- 小琉球、龜山島：地形資料 `taiwan-islands.json` 只有 penghu、green、lanyu、kinmen、matsu 五個島，沒有這兩島的地形，地圖上看不到，所以沒標。
- 截圖：`docs/screenshots/island-labels.png`（全島視角）、`docs/screenshots/island-labels-solemn.png`（嚴肅模式）。

## B. 重大發明對照

- 資料：`frontend/src/data/inventions.json`，31 項。
- 程式：`frontend/src/lib/inventions.ts`（`gapYears`、`inventionsInRange`、`inventionsNear`、`regionName`）。
- 世界對照面板 `WorldPanel.tsx` 多兩個分頁（懶載入 `InventionsView.tsx`，切到分頁才下載）：
  - 「發明與科技」：每個台灣時代一列，列出該時間範圍內的發明（emoji、年份、地區），點一項看到台年份、差距與來源。
  - 「先進與落後」：橫軸公元 0–2030，每項發明一條線，綠點＝最早出現，紅方塊＝到台灣，線長即差距。到台年份為 null 的項目不畫線，列在下方摺疊區。
- 事件卡「同一時間的世界」下方多一行「當時世界的新發明」：該年前後 30 年內最近的 3 項（`NewInventions.tsx`，懶載入）。
- 地區用 `world-eras.json` 的 regions；德國、蘇聯不在其中，用 `other` 並以 `place` 註明。
- 測試：`frontend/scripts/inventions.test.mjs`（每項有 https 來源、年份是數字、到台年份是數字或 null、有到台年份就有台灣來源、差距計算、地區存在、印刷／火藥／指南針為中國）。

### 發明清單

差距 = 到台年份 − 發明年份。「—」= 到台年份查不到可靠資料（null），各項原因寫在 JSON 的 `taiwan.note`。

| 發明 | 年份 | 地區 | 到台灣 | 差距（年） | 來源 |
|---|---|---|---|---|---|
| 造紙術 | 約105 | china | null | — | [Wikipedia: Cai Lun](https://en.wikipedia.org/wiki/Cai_Lun) |
| 火藥 | 約850 | china | null | — | [Wikipedia: Gunpowder](https://en.wikipedia.org/wiki/Gunpowder) |
| 雕版印刷 | 868 | china | 1884 | 1016 | [Wikipedia: Diamond Sutra](https://en.wikipedia.org/wiki/Diamond_Sutra) / [Wikipedia: Taiwan Church News](https://en.wikipedia.org/wiki/Taiwan_Church_News) |
| 活字印刷 | 約1040 | china | null | — | [Wikipedia: Movable type](https://en.wikipedia.org/wiki/Movable_type) |
| 指南針（羅盤） | 約1044 | china | null | — | [Wikipedia: Compass](https://en.wikipedia.org/wiki/Compass) |
| 遠洋帆船（卡拉維爾） | 約1450 | iberia | null | — | [Wikipedia: Caravel](https://en.wikipedia.org/wiki/Caravel) |
| 望遠鏡 | 1608 | netherlands | null | — | [Wikipedia: Hans Lipperhey](https://en.wikipedia.org/wiki/Hans_Lipperhey) |
| 蒸汽機 | 1712 | uk | null | — | [Wikipedia: Newcomen atmospheric engine](https://en.wikipedia.org/wiki/Newcomen_atmospheric_engine) |
| 牛痘疫苗 | 1796 | uk | null | — | [Wikipedia: Edward Jenner](https://en.wikipedia.org/wiki/Edward_Jenner) |
| 蒸汽輪船 | 1807 | americas | null | — | [Wikipedia: North River Steamboat](https://en.wikipedia.org/wiki/North_River_Steamboat) |
| 蒸汽火車（鐵路） | 1825 | uk | 1891 | 66 | [Wikipedia: Stockton and Darlington Railway](https://en.wikipedia.org/wiki/Stockton_and_Darlington_Railway) / [維基百科：臺灣鐵道史](https://zh.wikipedia.org/wiki/臺灣鐵道史) |
| 照相術 | 1839 | france | 約1871 | 32 | [Wikipedia: Daguerreotype](https://en.wikipedia.org/wiki/Daguerreotype) / [維基百科：約翰·湯姆生](https://zh.wikipedia.org/wiki/約翰·湯姆生) |
| 電報 | 1844 | americas | 約1877 | 33 | [Wikipedia: Electrical telegraph](https://en.wikipedia.org/wiki/Electrical_telegraph) / [Wikipedia: Ding Richang](https://en.wikipedia.org/wiki/Ding_Richang) / [Wikipedia: History of Taiwan](https://en.wikipedia.org/wiki/History_of_Taiwan) |
| 地下鐵 | 1863 | uk | 1996 | 133 | [Wikipedia: Metropolitan Railway](https://en.wikipedia.org/wiki/Metropolitan_Railway) / [維基百科：臺北捷運](https://zh.wikipedia.org/wiki/臺北捷運) |
| 電話 | 1876 | americas | null | — | [Wikipedia: Telephone](https://en.wikipedia.org/wiki/Telephone) |
| 電燈 | 1879 | americas | 約1888 | 9 | [Wikipedia: Incandescent light bulb](https://en.wikipedia.org/wiki/Incandescent_light_bulb) / [維基百科：台灣電力公司](https://zh.wikipedia.org/wiki/台灣電力公司) |
| 公用發電廠 | 1882 | americas | 1905 | 23 | [Wikipedia: Pearl Street Station](https://en.wikipedia.org/wiki/Pearl_Street_Station) / [維基百科：龜山發電廠](https://zh.wikipedia.org/wiki/龜山發電廠) |
| 汽車 | 1886 | 德國 | null | — | [Wikipedia: Benz Patent-Motorwagen](https://en.wikipedia.org/wiki/Benz_Patent-Motorwagen) |
| 電影 | 1895 | france | 1898 | 3 | [Wikipedia: Lumière brothers](https://en.wikipedia.org/wiki/Auguste_and_Louis_Lumi%C3%A8re) / [維基百科：台灣電影](https://zh.wikipedia.org/wiki/台灣電影) |
| 飛機 | 1903 | americas | 1914 | 11 | [Wikipedia: Wright Flyer](https://en.wikipedia.org/wiki/Wright_Flyer) / [維基百科：臺灣航空史](https://zh.wikipedia.org/wiki/臺灣航空史) |
| 無線電廣播 | 1920 | americas | 1928 | 8 | [Wikipedia: KDKA (AM)](https://en.wikipedia.org/wiki/KDKA_(AM)) / [維基百科：臺灣放送協會](https://zh.wikipedia.org/wiki/臺灣放送協會) |
| 電視 | 1926 | uk | 1962 | 36 | [Wikipedia: John Logie Baird](https://en.wikipedia.org/wiki/John_Logie_Baird) / [維基百科：臺灣電視公司](https://zh.wikipedia.org/wiki/臺灣電視公司) |
| 盤尼西林（抗生素） | 1928 | uk | null | — | [Wikipedia: Penicillin](https://en.wikipedia.org/wiki/Penicillin) |
| 原子彈 | 1945 | americas | null | — | [Wikipedia: Trinity (nuclear test)](https://en.wikipedia.org/wiki/Trinity_(nuclear_test)) |
| 電子電腦 | 1946 | americas | null | — | [Wikipedia: ENIAC](https://en.wikipedia.org/wiki/ENIAC) |
| 電晶體 | 1947 | americas | null | — | [Wikipedia: Transistor](https://en.wikipedia.org/wiki/Transistor) |
| 人造衛星 | 1957 | 蘇聯 | 1999 | 42 | [Wikipedia: Sputnik 1](https://en.wikipedia.org/wiki/Sputnik_1) / [維基百科：福爾摩沙衛星一號](https://zh.wikipedia.org/wiki/福爾摩沙衛星一號) |
| 積體電路 | 1958 | americas | null | — | [Wikipedia: Integrated circuit](https://en.wikipedia.org/wiki/Integrated_circuit) |
| 高速鐵路 | 1964 | japan | 2007 | 43 | [Wikipedia: Tokaido Shinkansen](https://en.wikipedia.org/wiki/Tokaido_Shinkansen) / [維基百科：臺灣高速鐵路](https://zh.wikipedia.org/wiki/臺灣高速鐵路) / [Wikipedia: Taiwan High Speed Rail](https://en.wikipedia.org/wiki/Taiwan_High_Speed_Rail) |
| 網際網路 | 1969 | americas | 1991 | 22 | [Wikipedia: ARPANET](https://en.wikipedia.org/wiki/ARPANET) / [維基百科：TANet](https://zh.wikipedia.org/wiki/TANet) |
| 手機 | 1973 | americas | 1989 | 16 | [Wikipedia: Mobile phone](https://en.wikipedia.org/wiki/Mobile_phone) / [維基百科：行動電話](https://zh.wikipedia.org/wiki/移动电话) |

### 來源說明

- 47 個來源網址都以 HTTP 讀取確認回 200（2026-12-05）。台灣部分的年份是讀過條目內文才填入：鐵路 1891（臺灣鐵道史）、電燈約 1888 興市公司（台灣電力公司條目）、龜山發電所 1905、電報約 1877 丁日昌（Ding Richang）與 1886–88 台南—淡水線（History of Taiwan）、印刷機 1880/1884/1885（Taiwan Church News）、照相 1871 湯姆生、電影 1898、飛機 1914、廣播 1928、電視 1962、網路 1991、手機 1989、捷運 1996、衛星 1999、高鐵 2007。
- 這次只用到維基百科（中、英）。國家鐵道博物館、台電、國史館、國家文化記憶庫沒有在這次查到可直接引用的頁面，所以沒列，沒有編造。
- 查不到可靠到台年份的寫 null：活字、造紙、火藥、指南針、帆船、望遠鏡、牛痘、蒸汽機、蒸汽輪船、電話、汽車、盤尼西林、電晶體、積體電路、電腦；原子彈註明「不適用」。

## 截圖

| 檔案 | 內容 |
|---|---|
| `docs/screenshots/seal-d-08.png` | 牡丹社事件標點，嚴肅模式，印章浮在方塊上方 |
| `docs/screenshots/seal-d-12.png` | 二二八事件標點 |
| `docs/screenshots/island-labels.png` | 全島視角，五個離島中英文名 |
| `docs/screenshots/island-labels-solemn.png` | 同上，嚴肅模式墨色 |
| `docs/screenshots/inv-desktop-tech.png` | 桌機「發明與科技」 |
| `docs/screenshots/inv-desktop-gap.png` | 桌機「先進與落後」 |
| `docs/screenshots/inv-desktop-gap-detail.png` | 「先進與落後」點開一項的詳情 |
| `docs/screenshots/inv-mobile-tech.png` | 手機 390px「發明與科技」 |
| `docs/screenshots/inv-mobile-gap.png` | 手機 390px「先進與落後」 |
| `docs/screenshots/inv-eventcard.png` | 事件卡（新發明那一行在卡片下方，需捲動；DOM 讀到「當時世界的新發明：☎電話（1876年）、💡電燈（1879年）、⚡公用發電廠（1882年）」） |

截圖用 puppeteer-core + 本機 Chrome（swiftshader），連 docker-compose 起的 http://127.0.0.1:3000，真實時間等待 6–12 秒後拍。

## 檢查結果

- `npx tsc --noEmit`：通過。
- `npm test`：41 項全過。
- `npm run build`：通過。
- `docker-compose up --build -d` 後 `curl http://127.0.0.1:3000`：200。

## Lighthouse（手機，Performance）

沒有達到 ≥70。量了 9 次 HEAD，中位數 0.66；主機負載 load average 7–16。

為了分清是不是這次造成的，同一時段交替量三個版本（各 3 次）：

| 版本 | 三次分數 | 中位數 | TBT |
|---|---|---|---|
| `ee781dc`（這次工作開始前） | 0.55 / 0.64 / 0.56 | 0.56 | 6.7–7.7 s |
| `0cc3f44`（Phase 1 後、B 之前） | 0.54 / 0.64 / 0.55 | 0.55 | 7.4–8.4 s |
| HEAD `0bafbe2`（含 A、A2、B） | 0.66 / 0.67 / 0.66 | 0.66 | 7.1–8.7 s |

- 結論：這次的改動沒有讓分數變差（HEAD 反而最高，在雜訊內）。分數低於 70 在工作開始前就已存在。
- FCP / LCP 都約 0.8 s；扣分幾乎全來自 TBT：一個約 5.2 s 的「Unattributable」長任務（swiftshader 軟體 WebGL 的著色器編譯／首次繪製）加上 three.js 主程式約 1.8 s。舊報告 `docs/polish-perf-2.md` 的 TBT 中位數約 600 ms，可見差距主要在主機負載與軟體渲染，也可能有 `ee781dc` 加入的勢力疆域／圖層造成的負擔，這次沒有細查。
- 報告 JSON 在 `$KIROCREW_SCRATCH/lh/`，不進 git。

## 限制

- 印章用 `depthTest=false`：被山擋在後面的事件印章也會透出來。這是刻意的（要求是不被遮），但很多重大事件擠在一起時印章可能互相重疊。
- 離島標籤位置是手寫經緯度；小琉球、龜山島沒有地形資料所以沒標。
- 「先進與落後」只畫到台年份已知的 16 項；15 項為 null。
- 到台年份多指「第一次出現」，不等於普及。
- Lighthouse 未達 70（見上）。
