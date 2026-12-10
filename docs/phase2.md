# Phase 2：族群總覽、時代部落狀態、搜尋、篩選

四項功能都只用 `frontend/src/data/` 裡已有的欄位，沒有改資料檔。資料沒有的地方，畫面上寫「資料不足」，不推測年份或狀態。

邏輯寫成 `frontend/src/lib/` 的純函式，測試在 `frontend/scripts/phase2.test.mjs`（16 項，`npm test` 全部 77 項通過）。

| 功能 | 純函式 | 元件 |
| --- | --- | --- |
| 族群總覽 | `lib/filters.ts`（`countGroups`、`boundsOf`） | `components/GroupsPanel.tsx` |
| 時代部落狀態 | `lib/tribeEra.ts`（`tribeAtYear`） | `TribeMarker.tsx`、`TribeCard.tsx` |
| 搜尋 | `lib/search.ts`（`buildIndex`、`search`） | `components/SearchBox.tsx` |
| 篩選 | `lib/filters.ts`（`filterTribesByGroup`、`filterTerritoriesByType`） | `components/LayerControl.tsx` |

## 1. 族群總覽面板

頂列的「原住民族」按鈕打開面板。列出 `indigenous-groups.json` 的全部族群：目前是 26 族，政府認定 17、平埔 9，數量由資料計算（`countGroups`）。每列有族名、族語名、類別、傳統領域顏色（`territory_color`）。

點一族會做三件事：

1. 打開該族的圖層，並標亮它的 `traditional_territory`（色塊加虛線外框，見 `lib/overlay.ts`）。
2. 鏡頭移到領域外框的中心（`boundsOf`），放在可見區正中間。
3. 打開 GroupCard。

可見區原本只會避開右側卡片、底部時間軸與頂列。面板在左邊，所以 `freeArea()`（`lib/screenLayout.ts`）加了一條「貼左側的高面板」的規則，並有測試。

手機（寬度 820 px 以下）是底部抽屜，高度約 36%，與卡片相同。點一族後抽屜讓位給族群卡片，避免兩個抽屜疊在一起。

| 桌機：面板 | 桌機：點阿美族 |
| --- | --- |
| ![](screenshots/p2-d-groups.png) | ![](screenshots/p2-d-group-click.png) |

| 手機：抽屜 | 手機：點阿美族 |
| --- | --- |
| ![](screenshots/p2-m-groups.png) | ![](screenshots/p2-m-group-click.png) |

資料限制：傳統領域只是大致分布，不是精確界線。外框中心是外框的幾何中心，多塊分離的領域（例如含離島）中心可能落在海上，但鏡頭仍以它為中心。

## 2. 時間軸聯動的部落狀態

「目前時間軸年份」是畫面現在使用的年份：選中事件屬於該時代就用事件年份，否則用時代起點（與行政區劃相同）。「這個時代」是目前的時代或子時期的起訖年。`tribeAtYear()` 用下列欄位算出每個部落的狀態：

| 欄位 | 用途 |
| --- | --- |
| `migrations[].year_start / year_end` 與 `from / to` | 標記位置 |
| `migrations`（與時代有重疊） | 「這個時代」的遷徙清單、標亮 |
| `notable_events[].year` | 「這個時代」的大事、標亮 |
| `events`（事件 id，用事件的年份比對） | 「這個時代」的相關事件、標亮 |
| `still_exists` | 卡片的「現況」，不用來推算消失年份 |

位置規則（只看有年份的遷徙，依開始年排序）：

- 第一段之前：在第一段的起點。
- 遷徙期間：在起訖點之間依年份直線內插。卡片註明「只是示意，不是史料路線」。
- 之後：在最近一段開始過的遷徙的終點。
- 沒有帶年份的遷徙（目前有邵族、達悟族）：不放上時間軸，位置維持 `location`，卡片寫「另有 N 段遷徙資料沒有年份（資料不足）」。

標亮：這個時代有遷徙、大事或相關事件的部落，標記放大、保留族群顏色；其他部落淡化。整張圖都沒有資料時不淡化。

TribeCard 新增「這個時代」一節：列出該時代的大事、遷徙與相關事件（可點開事件）。三者都沒有就寫「資料不足」。

| 加禮宛，1787 年（第一段遷徙之前） | 加禮宛，1853 年（遷徙之後） |
| --- | --- |
| ![](screenshots/p2-d-tribe-a.png) | ![](screenshots/p2-d-tribe-b.png) |

| 手機，1787 年 | 手機，1853 年 |
| --- | --- |
| ![](screenshots/p2-m-tribe-a.png) | ![](screenshots/p2-m-tribe-b.png) |

資料限制（都是資料本身，不是程式）：

- 87 個部落裡，只有 16 個至少有一段帶年份的遷徙，所以只有這 16 個會隨時間移動。
- 多數遷徙的年份是整個世紀（例如 `1701–1800`，`approximate: true`），位置因此很粗。
- 同一部落有好幾段時間重疊的遷徙時（例如泰雅族 Pinsbukan），只採開始得最晚的那一段。
- `year_established` 在目前資料中沒有任何部落填寫，所以不做「尚未成立」的判斷。
- `notable_events` 只有 1 個部落有，`events` 只有 3 個部落有，所以「這個時代」大多數時候是「資料不足」。要讓這個功能更有內容，需要補資料（見最後一節）。

## 3. 搜尋

頂列有搜尋框（手機是「搜尋」按鈕，按下後在頂端展開輸入框）。搜尋範圍：

- 事件：`title`、`title_en`、`aka`
- 地區：`name`、`name_local`、`name_en`
- 部落：`name`、`name_native`、`name_historic`
- 族群：`name`、`name_native`、`name_en`

結果依「事件、地區、部落、族群」分組，每組最多 6 筆，多的寫「還有 N 筆」。事件與地區的第二行標出時代與年份。比對前先正規化：全形轉半形、轉小寫、「臺」視為「台」、去掉空白與間隔符號，所以「台北」「臺北」都能找到。相符程度高的排前面（完全相同、名稱開頭、名稱包含、其他名稱）。

同名且同時代的地區（例如不同年份的多筆「臺北縣」）合成一筆，年份顯示整段範圍，點選時指向最早的一筆。

選一筆之後：

| 類別 | 動作 |
| --- | --- |
| 事件 | 切到事件的時代，鏡頭置中，打開事件卡片 |
| 地區 | 切到地區的時代，地圖年份釘在地區的起始年，鏡頭置中，打開 TerritoryCard |
| 部落 | 打開部落圖層與 TribeCard，鏡頭置中（位置是目前年份的位置） |
| 族群 | 同「族群總覽」點一族 |

部落與族群在資料裡沒有時代欄位，所以選它們不會切換時代。

鍵盤：↑↓ 移動，Enter 打開，Esc 關閉。輸入法組字中（`compositionstart` 到 `compositionend`，以及 `isComposing`／`keyCode 229`）不更新搜尋、不處理 Enter 與 Esc；組字結束才搜。

效能：索引（約 300 筆）在第一次聚焦搜尋框時才建（`buildIndex`），首頁載入時不建。資料本身仍沿用「首頁畫出後 1.5 秒才 `import()`」的做法；索引在資料載入後會重建。

| 搜「二二八」 | 選第一筆 |
| --- | --- |
| ![](screenshots/p2-d-search-228.png) | ![](screenshots/p2-d-search-228-picked.png) |

| 搜「台北」 | 選地區「臺北府」 |
| --- | --- |
| ![](screenshots/p2-d-search-taipei.png) | ![](screenshots/p2-d-search-taipei-territory.png) |

| 搜「西拉雅」 | 選族群 |
| --- | --- |
| ![](screenshots/p2-d-search-siraya.png) | ![](screenshots/p2-d-search-siraya-picked.png) |

手機：

| 「二二八」 | 選第一筆 | 「台北」 | 選地區 | 「西拉雅」 | 選族群 |
| --- | --- | --- | --- | --- | --- |
| ![](screenshots/p2-m-search-228.png) | ![](screenshots/p2-m-search-228-picked.png) | ![](screenshots/p2-m-search-taipei.png) | ![](screenshots/p2-m-search-taipei-territory.png) | ![](screenshots/p2-m-search-siraya.png) | ![](screenshots/p2-m-search-siraya-picked.png) |

還有一張選部落的例子：桌機搜「加禮宛」（`p2-d-search-kaliawan.png`），手機 `p2-m-search-kaliawan.png`。

## 4. 圖層篩選

「圖層」面板新增「篩選」區塊（有篩選時自動展開，並顯示已選數量，可一鍵清除）：

- 依類型篩地區：territories.json 的 `type`，中文標籤如下，旁邊的數字是目前時代該類型的地區數。可複選。
- 依族群篩部落：26 個族群，可複選。

| `type` | 標籤 |
| --- | --- |
| colonial | 殖民政權 |
| uncontrolled | 未納入管轄 |
| prefecture | 府／州 |
| county | 縣 |
| subprefecture | 廳／直隸州 |
| municipality | 直轄市 |
| city | 市 |
| bureau | 管理局／軍管區 |

不選等於不篩。篩選只影響地圖上的疊印、面板裡的列表與部落標記，不影響事件。若從搜尋選到被篩掉的地區或部落，會先清掉對應的篩選，避免選了卻看不到。篩選後這個時代沒有符合的地區，面板會寫「這個時代沒有符合篩選的地區」。

| 篩選前 | 篩選後（縣；只看阿美族部落） |
| --- | --- |
| ![](screenshots/p2-d-filter-before.png) | ![](screenshots/p2-d-filter-after.png) |

| 手機：前 | 手機：後 |
| --- | --- |
| ![](screenshots/p2-m-filter-before.png) | ![](screenshots/p2-m-filter-after.png) |

資料限制：`territories.json` 的 `type` 另外定義了 `district`、`indigenous`、`disputed`，但目前沒有任何地區使用，所以面板沒有放。若以後有資料用到，要在 `lib/filters.ts` 的 `TERRITORY_TYPES` 補標籤（測試會檢查資料裡每種 `type` 都有標籤）。

## Lighthouse（手機）

量測方式：`next start` 各開一個埠（只綁 127.0.0.1），分別服務「修改前」（`7d79d80`）與「修改後」的建置，交錯量測，每次都等 1 分鐘平均負載低於 4.5 才開始。指令與 `perf-report.md` 相同，沒有偵測 Lighthouse 或 user-agent。

| 次 | 修改前 分數 | TBT | 修改後 分數 | TBT |
| --- | --- | --- | --- | --- |
| 1 | 71 | 1,814 ms | 71 | 2,043 ms |
| 2 | 70 | 2,043 ms | 74 | 1,264 ms |
| 3 | 91 | 304 ms | 71 | 2,034 ms |
| 中位數 | 71 | 1,814 ms | 71 | 2,034 ms |

LCP 與 FCP 兩邊都是 0.8 s。修改後中位數 71，高於 70，與修改前相同。這台機器的 TBT 浮動很大（修改前第 3 次 304 ms、其他兩次約 1,800–2,000 ms），所以單看一次沒有意義；只能說沒有看到明顯變差。

島出現的時間（手機視窗 390x844，軟體繪圖，`island-ready` 標記）：修改前 2,457／743／757 ms，修改後 761／784／745 ms。

效能上做的事：搜尋索引延後到第一次聚焦才建；族群面板與部落狀態只在資料載入後才計算；部落標記仍是兩個 InstancedMesh，位置與顏色用同一次更新寫入。

## 驗證

- `npx tsc --noEmit`、`npm run build`、`npm test`（77 項）通過。
- `node scripts/check-round3.mjs`、`check-indigenous.mjs`、`check-events-live.mjs` 通過。
- 專案根目錄 `docker-compose up -d --build`：`http://127.0.0.1:3000` 回 200、只綁 127.0.0.1、容器以 `node`（uid 1000）執行，首頁含新的搜尋框與「原住民族」按鈕。
- 截圖用 puppeteer-core 加本機 Chrome（軟體繪圖），桌機 1440x900、手機 390x844，真實時間，等鏡頭動畫結束再截。

## 還沒做、已知問題

- 沒有在真機（iPhone、Android）與真的中文輸入法上測試組字。組字判斷依 `isComposing`、`compositionstart/end` 與 `keyCode 229` 寫成，只用程式模擬過事件順序。
- 鏡頭動畫在軟體繪圖下很慢（每個畫面約 1 秒），截圖要等約 8 秒才到定位；真機 GPU 沒有量。
- 在這個慢速環境，從時間軸很遠的時代選事件（例如在史前時代搜「億載金城」）時，時間軸的平滑捲動會經過中間的時代，把時代篩選改成中間的時代。修改前的版本也有同樣的現象（點時間軸上遠處的事件），不是這次造成的，沒有處理。截圖因此從相近時代的事件出發。
- 搜尋沒有拼音、同音字或錯字容錯，只做子字串比對。
- 部落與族群的搜尋結果不會切換時代，因為資料沒有時代欄位。
- 手機上「圖層」面板的篩選區在面板最下方，需要捲動才看得到。
- 遷徙期間的位置是直線內插，是示意，不是史料中的路線。

### 需要補的資料欄位（我沒有改資料檔）

- `tribes.json`：`year_established`、`year_relocated`（目前全部沒有），才能判斷「尚未成立」與「已遷走」。
- `tribes.json`：更多部落的 `notable_events` 與 `events`，「這個時代」才有內容。
- `tribes.json`：遷徙的 `year_start`／`year_end` 補上沒有年份的 2 個部落（邵族、達悟族），並盡量用較窄的年份範圍。
- `indigenous-groups.json`：各族群的時代欄位（例如首次見於文獻的年代），搜尋選族群時才能切換時代。
