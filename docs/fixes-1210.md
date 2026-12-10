# 12/10 問題修正紀錄（browser-check 清單）

- 基準：`5e76aa9`。修正 commit：`1b8da19`（介面）、`35f591e`（手機效能）、`cdefbae`（圖鑑、favicon）、`36ea5e7`（荷蘭商務員顏色），文件在最後一個 commit。
- 工具：puppeteer-core + 本機 Chrome（`--headless=new`、swiftshader 軟體繪圖），每張圖都等真實時間 7–17 秒才截。桌機 1440×900（`fix-d-*`），手機 390×844（`fix-m-*`）。
- 「之前」的截圖是 `docs/screenshots/check-*.png`（`browser-check.md`），「之後」是 `docs/screenshots/fix-*.png`。之後的圖都在 docker 容器（`http://127.0.0.1:3000`）上截，只有 `fix-d-home-after.png`、`fix-m-home-after.png` 是在同一份程式的 `next start`（127.0.0.1:3100）上截。

## A. 介面

| # | 問題 | 原因 | 修法 | 之前 → 之後 |
|---|---|---|---|---|
| 1 | 手機點聚合泡泡後，清單蓋住時代標題、字一字一行 | 清單放在泡泡上方（`translate(-50%,-100%)`），寬 260 px。每列是「年份＋標題」橫排，年份欄 `flex: none`，像「1949 年（5 月戒嚴令；12 月 7 日政府遷台北）」這種長年份把標題擠到剩一個字寬。清單很高，往上長就蓋住標題。 | 清單改放在 `document.body`（不被地圖層裁切）。手機固定在時間軸上方、左右各留 10 px、最高 46dvh、可捲動；右上加「✕」關閉。每列改成年份在上、標題在下。 | `check-m-roc-cluster.png` → `fix-m-cluster-after.png`。實測清單 x=10、寬 370、y 262–650（時代標題底在 128），可捲動，按 ✕ 會關。 |
| 2 | 桌機點泡泡沒開清單 | **是真問題。** 實測：點下去清單有開，0.45 秒後就關了。舊程式只要鏡頭一動就關清單（開啟後 0.4 秒內不算）。切換時代後鏡頭還在緩慢滑動，log 看到鏡頭矩陣每幀都在變，所以清單一開就被關。等鏡頭停下來再點就正常。 | 鏡頭移動時不再關清單，改成跟著泡泡移動（每次排版後更新位置；重新分組時跟著含最多同一批事件的泡泡）。只在按 Esc、按 ✕、點清單外面、選了事件時關。上方放不下時改放泡泡下方，左右夾在畫面內（`clusterListPos`，有測試）。 | `check-d-roc-cluster.png` → `fix-d-cluster-after.png`。鏡頭還在動時點，清單在 2.4 秒後仍開著；Esc 會關。 |
| 3 | 按「＋」後場景跑到左下角 | 選事件或場景時，鏡頭目標被往右下偏移，讓目標點落在卡片與按鈕以外的可視區中央（`aimAt`）。縮放鍵直接以這個偏移後的目標縮放，偏移量是依原本距離算的，一放大目標點就往左下跑。 | 記住最近一次對焦的地面點。按 ＋／－ 時用新的距離重新算偏移，讓它留在可視區中央。使用者自己拖曳後就清掉，改以畫面中心縮放。 | `check-d-zeelandia-zoom.png` → `fix-d-zeelandia-zoom-after.png`（按三次 ＋，熱蘭遮城仍在地圖可視區中間）。手機：`fix-m-zeelandia-zoom-after.png`。 |
| 4 | 手機用 `?e=d-12` 開啟看不到事件卡 | 手機預設把卡片抽屜收起（只露一行標題），`?e=` 只選了事件，沒有打開抽屜。 | `?e=` 進來時打開抽屜（時間軸上方的底部抽屜）。 | `check-m-228.png` → `fix-m-228-after.png`。抽屜 y 211–650，時間軸從 664 開始，沒有擋到。 |
| 5 | 圖鑑點角色後右欄捲到下方 | 角色清單在右欄最下面。點角色時捲動位置沒變，畫面停在清單那裡，上面的說明與「待查證」提示被捲出去（手機的右欄更小）。 | 點角色時右欄捲回頂端。「服飾細節尚待查證」提示移到角色名稱正下方。 | `check-d-fig-amis-f.png` → `fix-d-gallery-amis-after.png`、`fix-m-gallery-amis-after.png`。實測：先捲到底再點，14 個角色都回到 scrollTop 0；提示在可視範圍內（桌機 205–240 / 欄 132–660，手機 416–472 / 欄 343–644）。 |
| 6 | 熱蘭遮城的小人全黑 | 荷蘭士兵是深藍外衣＋深灰褲＋黑帽，商務員全身黑；縮放 0.6，在地圖光照下只剩黑影。 | 士兵外衣改亮藍、褲子灰、帽子改褐色（羽毛照舊）；商務員保留圖鑑寫的「黑色外衣」，改成較亮的炭黑；兩人放大到 0.8。順便把清朝官員、日治鐵道員的深藍調亮一點。 | `check-d-zeelandia.png` → `fix-d-zeelandia-after.png`：看得出寬簷帽、白皺領、藍外衣、火繩槍。14 個公仔正面：`fix-d-figures-front.png`。 |
| 7 | `/favicon.ico` 404 | 沒有圖示。 | 用 `taiwan-outline.json` 的島形自己畫：`src/app/icon.svg`（海色圓角方塊＋橘色島＋紅點），以及 `src/app/favicon.ico`（32×32，`scripts/make-favicon.py` 產生，只用 Python 標準函式庫）。沒有外部素材。 | `/favicon.ico` 200 `image/x-icon`、`/icon.svg` 200。`fix-favicon.png`。各頁 console 不再有 404。 |

### 其他場景的全黑檢查（問題 6）

手機各場景都截了：`fix-m-portuguese-after.png`、`fix-m-amis-after.png`、`fix-m-sansalvador-after.png`、`fix-m-koxinga-after.png`、`fix-m-eternal-after.png`、`fix-m-railway-after.png`、`fix-m-freeway-after.png`、`fix-m-zeelandia-after.png`；桌機另截了阿美族部落。

- 熱蘭遮城以外沒有整個變黑影的公仔。
- 阿美族部落在預設縮放下仍偏暗：頭髮黑、裙子黑，只看得到紅上衣。黑裙是圖鑑寫的服飾內容（「黑色裙與白色綁腿」），這次沒改。

### 14 個公仔正面

`fix-d-figures-front.png`：在圖鑑逐一點選，於開啟後 1.8 秒（自轉剛開始、正面朝前）截取舞台。14 個都看得到臉：眼睛、眉毛、嘴都在，帽子沒蓋住臉。葡萄牙水手與荷蘭士兵的正面也補拍了，帽子沒穿出頭。

## B. 手機效能

### 量測方式

- Lighthouse 手機預設（simulate，4 倍 CPU 降速），只量 performance，指令同 `docs/perf-report.md`。報告在 `$KIROCREW_SCRATCH/lh/`，不進 git。
- 找原因用 puppeteer 的 Chrome trace（4 倍 CPU 降速，412×823），分類包含 `devtools.timeline`、`disabled-by-default-v8.cpu_profiler`、`gpu`、`cc`。
- 這段時間主機 1 分鐘負載多在 6–18，量測雜訊很大。下面的實驗數字都註明負載；只拿來判斷方向，最後的分數看「正式量測」。

### 找到的原因（trace）

1. **首頁畫出後約 1 秒的長任務（1.1–2.1 秒，Lighthouse 歸為 Unattributable）。** 主執行緒卡在 `LayerTreeHost::~LayerTreeHost → ProxyMain::Stop`。同時合成執行緒在 `RasterImplementation::Finish → WaitForGetOffset`，GPU 執行緒在 `RasterDecoderImpl::DoEndRasterCHROMIUM`（RendererRasterWorker），也就是在光柵化網頁介面。換句話說，主執行緒在等 swiftshader 把介面畫完。
   - 對照實驗：全頁 `border-radius: 0` 時，Lighthouse 72／69／72，TBT 1.4–2.1 s（負載 6.3–7.0，基準約 64）。整個 `main` 不顯示時，GPU 光柵時間從約 2.8 s 降到 0.3–0.7 s。
   - 所以主因是「第一個畫面就要光柵化大量圓角＋陰影的介面」。拿掉陰影的效果小（67），拿掉圓角的效果大。
2. **地形一次建立**：本島 288×514 格點，在 4 倍降速下算高度與顏色要 120 ms，算法線要 58 ms，全在同一個任務。
3. **3D 第一幀**：
   - 本島疊印貼圖 1536×約 2700，第一次上傳 `texSubImage2D` 要 246 ms。
   - 著色器連結 `getUniforms` 要 140–190 ms。swiftshader 沒有 `KHR_parallel_shader_compile`，`compileAsync` 不會真的非同步，等待都留到第一幀。
4. **小貼圖用 GPU 畫布**：公仔臉、地名標籤、場景字牌的 2D canvas 走 GPU 光柵（RendererMainThread 216＋73 ms）。上傳到 WebGL 時要同步等。

### 改了什麼（功能與外觀不變）

- `page.tsx`／`globals.css`：第一個畫面先不畫時間軸、卡片、頂列、縮放鈕（`visibility: hidden`，版面照舊保留），0.4 秒後（水合完成後）才畫出。標題與地圖底色照常第一時間出現，LCP 不變（約 0.76 s）。這對所有裝置都一樣，沒有偵測 Lighthouse 或 user-agent。
- `globals.css`：時間軸色帶不再用 `overflow: clip`＋圓角裁切，改由名稱自己裁切；外框 `.tl-scroll` 拿掉多餘的圓角裁切。外觀相同。
- `Taiwan.tsx`：
  - 地形分段建立，每段最多 8 ms，做完讓出主執行緒；法線另一段。
  - 手機本島貼圖 1024 寬（桌機照舊 1536）。線寬依像素密度換算，在場景裡一樣粗。手機上 `texSubImage2D` 從 246 降到 16 ms。
  - 沒有平行編譯時，改成每個材質挑一個代表物件、一個短任務只編一兩個，用 `getUniforms` 等連結完成。有平行編譯的瀏覽器照舊用 `compileAsync`。
- `Figure.tsx`、`Clay.tsx`、`Taiwan.tsx`、`overlay.ts`：小貼圖的 2D canvas 加 `willReadFrequently: true`，改用 CPU 畫布。
- 島仍自己出現：手機（無 CPU 降速）`island-ready` 在 2.56–3.25 s。沒有拿掉島或公仔，也不用先點一下。

### 試過但沒有留下的

- 把 GPU 預熱延後到首次繪製＋0.8 秒：64／64（負載 16–18），沒有改善，還會讓島晚出現，已還原。
- 黏土場景與公仔改在島出現後、閒置時才建：島出現後每幀都在畫，第一次編譯要排在畫面後面等 GPU，量到一個 950 ms 的任務，比原本差，已還原。

### 實驗過程（next start 127.0.0.1:3100，同一台機器）

| 版本 | 分數（開始時 1 分鐘負載） | TBT |
|---|---|---|
| 5e76aa9（docker 舊版） | 64（14.3）、65（16.5） | 5,270／4,440 ms |
| ＋首幀延後畫介面、色帶不用 clip | 74（6.35）、69（6.23）、67（5.89） | 1,142／1,807／2,707 ms |
| ＋地形分段、手機貼圖 1024、逐一編著色器 | 71（5.74）、71（7.02）、68（7.00） | 1,587／1,542／2,319 ms |
| ＋小貼圖改 CPU 畫布 | 86（13.39）、72（13.57）、70（12.81） | 474／1,390／1,890 ms |

### 正式量測（docker，`http://127.0.0.1:3000`）

容器內容是 `36ea5e7`。每次開始前等 1 分鐘負載 < 4.5，兩次之間等 45 秒以上，負載降回來才開始。

| 次 | 分數 | 開始時 1 分鐘負載 | TBT | LCP | Speed Index |
|---|---|---|---|---|---|
| 1 | 89 | 4.41 | 400 ms | 0.77 s | 3.8 s |
| 2 | 93 | 3.28 | 273 ms | 0.76 s | 3.6 s |
| 3 | 92 | 3.07 | 291 ms | 0.76 s | 4.0 s |

- 中位數：**92**（目標 ≥ 70）。修正前 12/10 是 64／65／64，中位 64；舊版 738d271 是 68。
- 高負載（6–14）下同一份程式是 67–86，所以負載對分數影響很大，上表只算低負載的三次。

### 剩下的主因

- 第一次編著色器時仍要等 GPU：第一個程式要排在介面光柵後面，trace 量到約 146 ms。Lighthouse 會把這段等待乘上 4 倍 CPU 降速，算成約 1 秒的長任務（`22xpjnyz` chunk）。
- 首頁畫出後的 `LayerTreeHost` 等待還在，但從 1.1–2.1 s 降到 0.3–1.1 s。介面的圓角陰影仍要在 GPU 光柵化。
- 3D 畫面第一次掛上時 React 建場景物件約 0.2 s（4 倍降速），這次沒拆。
- 可選的取捨（都會改外觀，這次沒做）：手機版介面改成小圓角、拿掉大陰影；手機地形格點降低；手機改用較簡單的材質。

## C. 複查

- `npx tsc --noEmit`：通過。
- `npm run build`：通過。
- `npm test`：60 項全過（新增 `clusterListPos` 1 項）。
- `docker-compose up -d --build`：`http://127.0.0.1:3000` 回 200，容器只綁 `127.0.0.1:3000`。
- Console：桌機與手機各畫面都沒有 error、warning 或 pageerror（favicon 404 也沒了）。

## 還沒檢查到的地方

- 只用 swiftshader 軟體繪圖量，沒有測真機 GPU，也沒有測 Safari。
- 觸控只測了點擊（泡泡、✕），沒有測手指拖曳時間軸與地圖。
- 手機點黏土場景後，事件卡抽屜（52dvh）會蓋住大半個地圖，場景只露出一點（例如 `fix-m-koxinga-after.png`）。這不在這次清單裡，沒改。
- 桌機在「原住民／史前」點「阿美族部落」後的截圖，在新舊版都會出現畫面重複拼貼。判斷是 headless 截圖的問題（舊版 docker 也一樣），沒有用真的瀏覽器視窗確認。
- 互動中的效能（切換時代、開圖鑑）只用眼睛看，沒有量。
