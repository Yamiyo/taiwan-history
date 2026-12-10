# 手機抽屜、鏡頭置中、阿美族部落光照、觸控與 Docker（2026-12-10）

起因：使用者回報兩件事。（1）手機上 19 個事件的清單蓋住大半地圖；（2）初始畫面台灣偏上、北端被切掉，選到事件後事件點也不在畫面中間。
這裡的「正中間」指**地圖可見區**的中間：扣掉桌機右側的事件卡與底部時間軸、手機的頂列與底部抽屜或時間軸之後剩下的區域。這樣事件點才不會被卡片擋住。

修改前（桌機初始畫面台灣偏上；手機清單蓋住大半地圖）：

![桌機修改前](screenshots/mc-before-d-home.png)
![手機修改前](screenshots/mc-before-m-list.png)

## 1. 手機事件卡與清單不蓋地圖

- 原因：抽屜 `max-height: 52dvh`，清單 `46dvh`，再加上時間軸，地圖只剩上方一小條。另外收起時的抽屜因為 CSS 優先順序（`.sheet.closed { bottom: auto }` 蓋掉手機版的 `bottom`）會跑到畫面最上方，疊在頂列下面。
- 做法（`frontend/src/app/globals.css`、`frontend/src/app/page.tsx`）：
  - 抽屜預設約 36% 高；上方加一條握把。點一下握把：展開或收起；上滑：拉高到約 54%；下滑：縮回，再下滑就收起。「展開／收起」按鈕仍可用。
  - 聚合泡泡的清單改成 36% 高，仍可捲動，有 ✕ 關閉。
  - 收起狀態固定貼在時間軸上方，只露出一條標題列。
  - 抽屜高度改變後，鏡頭會把目前選中的點重新放到露出來的地圖中間。
  - 另外發現並修好一個觸控問題：「地圖上的黏土場景」那一區（`.cast`）整塊都吃點擊，擋住下方的泡泡與地圖拖曳。現在只有按鈕本身吃點擊。

![手機：點泡泡，清單只佔下方約 36%](screenshots/mc-m-cluster-list.png)
![手機：選中事件落在露出來的地圖中間](screenshots/mc-m-north.png)

## 2. 鏡頭置中

- 原因：`全島` 與第一個畫面用固定鏡頭（含固定偏移），不看實際版面；第一個畫面還直接對焦到第一個事件（zoom 9），所以北端被切掉。選事件時雖會偏移，但只算了右側卡片、底部時間軸，沒有算收起的抽屜與手機的頂列。
- 做法（`frontend/src/components/Taiwan.tsx`、`frontend/src/lib/screenLayout.ts`）：
  - 新增 `freeArea()`：由頂列、右側卡片、底部卡片、時間軸算出可見區；原本的 `freeAreaOffset()` 改用它。底部面板的判斷改成「下緣在畫面下半部」，所以拉高的抽屜也算。可見區高度小於畫面 15% 才放棄偏移。
  - `全島`（`homeView`）：把本島外框的四個點（北端、南端、最西、最東）用真正的透視投影投到螢幕上，反覆 6 次調整鏡頭距離與位置，讓它們佔可見區的 90% 並落在正中間。離島不一定入鏡。
  - 第一個畫面沒有 `?e=` 時不再對焦事件，直接用 `homeView` 放好（不播動畫）。第一個事件仍是選中狀態。
  - 選事件、點泡泡清單、點黏土場景、`?e=`：沿用 `aimAt`，現在把收起的抽屜也算進去。
  - `＋`／`－` 仍以選中的點為中心（沒有改動這段）。
- 測試：`frontend/scripts/screenLayout.test.mjs` 新增可見區測試（手機頂列＋抽屜＋時間軸、抽屜過高、收起的標題列）。

| 畫面 | 修改後 |
| --- | --- |
| 桌機首頁（本島在可見區正中間） | ![](screenshots/mc-d-home.png) |
| 手機首頁（收起的抽屜只剩標題列） | ![](screenshots/mc-m-home.png) |
| 桌機按「全島」 | ![](screenshots/mc-d-fit-all.png) |
| 手機按「全島」 | ![](screenshots/mc-m-fit-all.png) |
| 桌機：北部事件（十三行） | ![](screenshots/mc-d-north.png) |
| 桌機：南部事件（牡丹社，嚴肅模式） | ![](screenshots/mc-d-south.png) |
| 手機：南部事件 | ![](screenshots/mc-m-south.png) |
| 桌機：點泡泡清單 | ![](screenshots/mc-d-cluster-list.png) |
| 桌機：從清單選一件事 | ![](screenshots/mc-d-cluster-pick.png) |
| 手機：從清單選一件事 | ![](screenshots/mc-m-cluster-pick.png) |
| 桌機：點黏土場景（阿美族部落） | ![](screenshots/mc-d-scene-amis.png) |
| 手機：點黏土場景 | ![](screenshots/mc-m-scene-amis.png) |
| 桌機：`?e=d-12` | ![](screenshots/mc-d-e-d12.png) |
| 手機：`?e=d-12` | ![](screenshots/mc-m-e-d12.png) |

量到的結果：桌機點阿美族部落時，場景約在可見區中心（偏差約 10 像素）；手機約在露出地圖的中心。

## 3. 阿美族部落偏暗

- 原因：公仔的頭髮與裙子本來是黑色，又在小屋與彼此的陰影裡，預設縮放下只看得到紅上衣。
- 做法（`frontend/src/components/Clay.tsx`、`frontend/src/components/clayMaterials.ts`）：不改服飾顏色，也不加燈光（加燈會讓整個場景重新編著色器）。只對這個場景的公仔材質做複本並加自發光（顏色 × 0.42 再加一點底光 0.1）。複本登記在材質表，嚴肅模式仍會跟著褪色。
- 前後（手機，預設縮放）：

![修改前](screenshots/mc-before-m-amis.png)
![修改後](screenshots/mc-m-scene-amis.png)

## 4. headless 截圖時阿美族部落重複拼貼

- 結論：只是截圖問題，用真實時間重現不出來。用 puppeteer-core 加本機 Chrome（軟體繪圖），桌機 1440x900 與手機 390x844，點「阿美族部落」後等 3.5 秒與 8 秒各截圖，畫面都正常、沒有重複拼貼（見上表兩張）。先前出現的情況是用 `--virtual-time-budget` 一類的截圖方式，它不推進 WebGL，擷取到沒畫完的畫面。
- 沒做的：沒有在真人桌面視窗用 GPU 確認。

## 5. 觸控

用 puppeteer 的觸控事件（手機 390x844，`hasTouch`）：

| 項目 | 結果 |
| --- | --- |
| 左滑時間軸 | `scrollLeft` 0 → 220，正常 |
| 右滑時間軸 | 220 → 10，正常（第一次測試起點落在「全部」按鈕上，是測試的問題，不是程式） |
| 在時間軸上垂直滑 | 頁面不捲動，正常 |
| 單指拖曳地圖 | 泡泡位置 (238,74) → (172,34)，地圖有移動 |
| 雙指放大（CDP 合成） | 泡泡散開、消失，有放大 |
| 抽屜握把：點、上滑、下滑、再下滑 | 收起 → 展開（304px）→ 拉高（456px）→ 縮回 → 收起，正常 |
| 點泡泡 | 修好前被 `.cast` 擋住（點到的是 `UL`），修好後正常開清單 |

WebKit：`npx playwright install webkit`（裝在暫存資料夾）成功，iPhone 13 模擬可以用，WebGL 2.0 可用，島約 4 秒內出現，沒有主控台錯誤，首頁版面正常（下圖）。但這是 Playwright 的 WebKit，不是真的 iPhone Safari。

![WebKit 首頁](screenshots/mc-webkit-m-home.png)

## 6. Docker

- `frontend/Dockerfile`：執行階段加 `USER node`（node 映像內建，uid 1000），複製進去的檔案用 `--chown=node:node`。`frontend/.dockerignore` 加上 `.env*`。
- 驗證：`docker-compose up -d --build` 後，`docker exec taiwan-history-frontend-1 id` 回 `uid=1000(node)`；`http://127.0.0.1:3000` 回 200，埠只綁 `127.0.0.1:3000`。`~/.docker/config.json` 的權限警告無害。

## 7. 順手處理：政府認定族數

西拉雅族核定後資料是 17 族。`LayerControl.tsx` 的圖層標籤改成從資料算 `category=recognized` 的數量（資料載入前只顯示「政府認定族」），不再寫死 16。`scripts/check-round3.mjs` 的檢查改成 17 族。`node scripts/check-round3.mjs`：全部通過；`npm test`：61 項全過。

## Lighthouse（手機，指令見 `perf-report.md`，1 分鐘負載 < 4.5 時才開始）

| 次 | 分數 | TBT | LCP |
| --- | --- | --- | --- |
| 1 | 91 | 330 ms | 0.8 s |
| 2 | 70 | 2,010 ms | 0.8 s |
| 3 | 71 | 1,870 ms | 0.8 s |
| 4 | 70 | 2,430 ms | 0.8 s |
| 5 | 73 | 1,500 ms | 0.8 s |
| 6 | 70 | 2,000 ms | 0.8 s |

六次的中位數 70.5；後三次（等 5 分鐘平均負載也降到 4.5 以下才開始）中位數 70。**沒有維持上一輪的 92。** 為了確認是不是這次修改造成，把修改前的版本（`ea0a7da`）與修改後的版本都用 `next start` 各量 4 次，交錯執行，每次等 1 分鐘負載 < 3：

| | 4 次分數 | 中位數 |
| --- | --- | --- |
| 修改前 | 79、71、72、71 | 71.5 |
| 修改後 | 71、70、71、70 | 70.5 |

修改前的版本現在也只有約 71，所以大部分差距來自量測環境（這台機器上同時有其他工作，且 TBT 浮動很大，從 330 ms 到 2,400 ms）。修改後比修改前低約 1 分，樣本太少，分不出是不是雜訊。沒有偵測 Lighthouse 或 user-agent。這次沒有另外量「島出現的時間」。

## 還沒檢查到的

- 沒有在真的 iPhone／Android 手機上試觸控與雙指縮放；雙指用 CDP 合成，WebKit 只有 Playwright 版。
- 手機上抽屜拉到最高（54%）時，可見區只剩約 140 像素，選中的點會落在這小塊的中間；沒有逐個事件檢查。
- 手機的標題文字（「原住民／史前」等）仍疊在地圖左上角，若選中的點剛好落在標題下方會被蓋住，因為標題是文字、不算遮擋。
- `全島` 沒有隨視窗大小改變自動重算（要再按一次）。
- 聚合泡泡偶爾會有兩個中心位置幾乎重疊的泡泡（例如 9 與 11），這是原本就有的行為，沒有處理。
- Lighthouse 分數比上一輪低，原因沒有查到根源（只確認修改前的版本現在也是約 71）。
