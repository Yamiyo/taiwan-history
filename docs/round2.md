# 第二輪改版（round 2）

## 做了什麼（commit）
| 段 | commit | 內容 |
|---|---|---|
| A | 7d31d00 | 時代篩選：只顯示該時代標點，其餘隱藏；點時代色帶切換；「全部」鈕；拖動時間軸跟著換時代；`?era=` 參數 |
| B1 | d9c836b | 離島：澎湖、綠島、蘭嶼；金門、馬祖用插圖框（inset）；Natural Earth 多邊形與高程，來源記於 `frontend/src/data/SOURCES.md` |
| B2 | 35b327b | 新增 11 件事件；史前時間軸錨點；檢查腳本含離島多邊形判定 |
| D | 6fe734f | 世界對照：`world.json`＋事件卡「同一時間的世界」小表（中國、日本、歐洲、美洲） |
| C | 1810413 | 名稱面板「名稱的故事」：台灣之名 13 筆、地名演進 13 筆（地圖可點），`names.json`，來源皆讀過並標 verified |
| E | 見最新 commit | `?panel=names` 參數（截圖用）、本文件、截圖 |

事件共 31 件（20＋11），major 13 件。

## 新增事件
| id | 年 | 事件 | 級別 | 來源數 | 照片數 |
|---|---|---|---|---|---|
| n-01 | 約前3000 | 出台灣說：南島語族的老家（學界主流假說，仍有不同意見） | normal | 4 | 0 |
| n-02 | 1544 | 福爾摩沙：歐洲人眼中的台灣（最早紀錄有爭議） | normal | 4 | 0 |
| n-03 | 1895 | 乙未戰爭 | major | 4 | 2 |
| n-04 | 1949 | 國民政府遷台與兩岸分治 | normal | 5 | 0 |
| n-05 | 1958 | 八二三砲戰（金門） | major | 4 | 2 |
| n-06 | 1951 | 白色恐怖與綠島政治犯監獄 | major | 3 | 2 |
| n-07 | 1956 | 馬祖戰地政務時期 | normal | 3 | 0 |
| n-08 | 1996 | 首次總統直選 | normal | 3 | 0 |
| n-09 | 2000 | 首次政黨輪替 | normal | 3 | 0 |
| n-10 | 2014 | 太陽花運動 | normal | 3 | 1 |
| n-11 | 2019 | 同婚專法上路 | normal | 4 | 0 |

數字有爭議處（如砲彈數）寫範圍並標「估計」。

## 照片授權（皆取自 Wikimedia Commons，檔案頁已附）
- n-03：台灣教育會 1895 年照片，公有領域；石川寅治《台灣平定》為後世畫作（已標想像）。
- n-05：中海號被魚雷命中，公有領域；金門砲彈殼（Shoestring），CC BY-SA 4.0。
- n-06：綠島人權紀念碑（S8321414），CC BY-SA 4.0；紀念公園（A-giâu），公有領域。
- n-10：Artemas Liu，CC BY 2.0。
授權以各 Commons 檔案頁為準；本輪未重新查核舊事件照片（見 `photo-license-review.md`）。

## 檢查結果
- `npx tsc --noEmit`：通過。
- `npm test`：17 項全過（含時代篩選、世界對照年份對應）。
- `npm run build`：通過。
- `check-events-live.mjs`：全 PASS。
- `check-events-draft.mjs`：全 PASS；來源連結 110 筆，非 200 共 1 筆：d-16 的 doi.org/10.1080/14649370500316927 回 403（出版商擋機器人，瀏覽器可開，見限制）。
- `docker-compose up --build -d` 後 `curl http://127.0.0.1:3000` 回 200。

## 截圖（headless Chrome，已逐張看過）
- `/Users/edwardhuang/Documents/side-project/taiwan-history/docs/screenshots/era-dutch.png`：荷西時期篩選（時間軸只剩該時代，其他淡化）
- `/Users/edwardhuang/Documents/side-project/taiwan-history/docs/screenshots/kinmen-823.png`：金門事件，嚴肅模式，金門／馬祖插圖框
- `/Users/edwardhuang/Documents/side-project/taiwan-history/docs/screenshots/names-panel.png`：名稱的故事面板
- `/Users/edwardhuang/Documents/side-project/taiwan-history/docs/screenshots/world-compare.png`：事件卡「同一時間的世界」

## Lighthouse（手機，容器 production build，3 次）
71 / 73 / 72，**中位數 72**（≥70）。LCP 0.8 s，TBT 1.9–2.8 s。指令見 `docs/perf-report.md`。未做額外優化。

## 限制與未決事項
- `--virtual-time-budget` 截圖在島嶼載入較慢時會停在「島嶼繪製中」或靜態備援圖；金門與世界對照兩張改用 puppeteer-core（真實時間等待）截取。
- Lighthouse 用軟體渲染（swiftshader），手機分數偏保守，只略高於 70。
- d-16 的 DOI 連結對腳本回 403，需人工用瀏覽器確認。
- 南島語族起源與「福爾摩沙」最早紀錄皆為有爭議議題，文字已標示，但仍建議人工複審用語。
- 金馬以插圖框呈現，位置為示意，非等比例。
- 手機版面（小螢幕下事件卡與插圖框）未逐一手測。
