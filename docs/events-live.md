# 20 件事件上線（本機）

日期：2026-12-01。範圍：本機網站，未 push、未部署。

## 套用的預設
1. 傷亡數字用學界常用範圍，標「估計」（d-08 54 人、d-10 約 134 人、d-11 3,276–3,279 人、d-12 一萬八千至兩萬八千人、d-17 2,415 人、d-20 小林村）。
2. 每件都有「其他稱呼」（`aka`），例如 d-08「日本稱『台灣出兵』」。
3. 離島事件不加；事件仍是 20 件。
4. 依 `docs/sources-review.md`「不一致」段修正（見下）。其他摘要沒改。
5. 照片規則見下。

## 修正的文字
- d-19 高鐵：「2007 年 1 月 5 日，板橋至左營先通車，3 月 2 日延伸到台北」。
- d-20 八八水災：「全台 677 人死亡、22 人失蹤（國發會）」；小林村「約 400 至 490 人罹難或失蹤，各來源不同（估計）」。
- d-17 九二一：註明「規模 7.3（芮氏規模；美國地質調查所等採矩規模 7.7）」，死亡數加「估計，常見數字為 2,415 人」。
- 草稿 `frontend/src/data/events.draft.json` 同步更新，並加 `aka`。產生方式：`node scripts/build-events-live.mjs`（可重跑）。

## 照片（共 18 張，皆 Commons 外連、`loading="lazy"`，不進 repo）
只用 `license_status="ok"`，排除 6 張：
- 指定 5 張：d-10 The scene of the Wushe Incident、d-12 228 Incident h、d-20 VOA 小林村、d-14 美麗島雜誌封面、d-17 Guang Fu 921。
- 第 6 張：d-17 `921 pic.jpg`。依要求打開 Commons 頁確認：授權 CC BY 3.0（作者陳小愛）沒問題，但內容是 2009 年九二一十週年紀念活動的室內合影，不是災情，所以不放在災害事件卡。d-17 仍有 Shihkang 車站照 1 張。
- d-15 解嚴唯一一張是 needs-review，所以該事件沒有照片（非 major，不受規則影響）。
- d-05 的 1810 年 Pieneman 畫作標「後人想像畫，非當時紀錄」。
- 每張下方顯示 attribution、授權連結（CC 類連到 creativecommons.org；公有領域連到 Commons 檔案頁）、Commons 檔案頁連結。
- d-20 只剩 NASA 衛星雲圖 1 張（無地面災情照）。
- 2026-12-11 更新：使用者決定採用指定 5 張中的 4 張（d-10 霧社事件現場、d-12 228 Incident h、d-20 VOA 小林村、d-17 Guang Fu 921），d-14 美麗島雜誌封面仍不用；`921 pic.jpg` 照舊不放。d-10 那張是傷亡現場，資料標 `sensitive`，網站預設模糊、點一下才顯示，並排在該事件最後。d-12、d-20 兩張的授權只依 Commons 標示，原始發表出處沒有查到，已寫在照片標示裡。現在共 29 張。`build-events-live.mjs` 也改成保留 `sub_era`（之前重跑會漏掉）。

## 事件卡
標題（中英）、年份標籤、時代、地點、摘要、英文摘要、其他稱呼、major 的「想一想」、照片、來源連結（`target=_blank rel="noopener noreferrer"`）。卡片 `max-height: 55%` 可捲動。嚴肅模式連結改淺色以便閱讀。

## 檢查
`node --experimental-strip-types frontend/scripts/check-events-live.mjs`，輸出在 `docs/events-live-check.txt`：155 PASS、0 FAIL（20 件、9 時代各 ≥2、每件 ≥1 來源、座標在島內、10 件 major 各 ≥1 張 ok 照片、無禁用照片）。舊的 `check-events-draft.mjs` 也 0 FAIL。
`npx tsc --noEmit`、`npm run build`、`npm test`（5 項）通過。`docker-compose up --build -d` 後 `curl http://127.0.0.1:3000` 回 200。

## Lighthouse（手機，3 次）
75、76、78；中位數 **76**（TBT 990–1,400 ms，LCP 0.8 s，CLS 0）。

## 截圖（headless Chrome，swiftshader）
- 平常事件 d-09：`$TMPDIR/shot-d-09.png`
- major 事件 d-05（高 1700，可見兩張照片與標示）：`$TMPDIR/shot-d-05-tall.png`
- 另有 d-05 一般尺寸、d-17：同目錄 `shot-d-05.png`、`shot-d-17.png`。
- Commons 外連照片在 headless 載得到（d-05 兩張都顯示）。嚴肅模式截圖時 3D 島在 40 秒虛擬時間內仍顯示「島嶼繪製中」（軟體渲染慢），所以 major 截圖沒有島；平常模式 d-09 有島。

## 已知問題
- d-09 摘要「在台中公園舉行通車典禮」沒有來源支持（sources-review 已指出），依指示未改。
- 弱來源事件（d-02、d-06、d-09、d-18、d-19）未補強。

## 還原
`git revert <本次 commit>`（舊 6 筆佔位版在 git 歷史）。
