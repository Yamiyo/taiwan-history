# 階段4：Q版外觀與水墨轉場

## 改了什麼

| 項目 | 檔案 | 做法 |
|---|---|---|
| 島水彩色階 | `frontend/src/components/Taiwan.tsx` | 低飽和色階（平原淡黃綠 → 山色 → 高山白），山影減半 |
| 紙紋與暈染 | 同上 | 程式生成：低頻噪點（40×40 格雙線性內插）+ 逐像素紙纖維顆粒；每 500 m 一條淡等高筆觸 |
| 手繪海岸線 | 同上 | 外圈淡水彩暈 + 主墨線 + 略偏移的虛線副線 |
| 羊皮紙古地圖背景 | `frontend/src/app/globals.css`、`page.tsx` | 放射漸層羊皮紙；經緯線用 SVG `<pattern>`；羅盤玫瑰用內嵌 SVG（自繪） |
| Q版標點 | `Taiwan.tsx` | 平常事件：暖橘小旗子（旗桿 + 圓頭 + 三角旗）；major：紅色印章（印身 + 印鈕） |
| 小船 | `Taiwan.tsx` | 海上 2 艘Q版小帆船，微弱漂浮；prefers-reduced-motion 時靜止 |
| 淡海面 | `Taiwan.tsx` | 半透明圓形海面，嚴肅模式褪成墨色 |
| 水墨轉場 | `Taiwan.tsx`、`globals.css` | 島貼圖只建一次，shader（`onBeforeCompile`，uniform `uInk`）在 1 秒內把顏色轉成暖墨灰；底座、海面、旗子、船帆同步褪色；UI 以 CSS transition 1 秒褪色 |
| 蓋印章 | `Taiwan.tsx` | 色彩褪過一半時，major 印章從上方落下（0.35 秒）並微壓扁；時間軸 major 點為微斜的「印」字紅章 |
| 減少動態 | 兩檔 | prefers-reduced-motion：直接切換，不漂浮、不脈動、不蓋章動畫 |

沒有音效。未動 `events.json`、`events.draft.json`、座標與時間軸邏輯。所有素材為程式或 SVG 自繪，無外部圖片。

順帶效能變化：以前切換模式會重建整張地形貼圖（約百萬像素），現在只建一次，切換只改 uniform。貼圖寬由 768 改為 512，分段讓出主執行緒的門檻由 20 ms 改為 8 ms。

## 驗證

- `npx tsc --noEmit`：通過
- `npm run build`：通過
- `npm test`：5 pass / 0 fail
- `docker-compose up --build -d` 後 `curl http://127.0.0.1:3000`：HTTP 200

截圖（headless Chrome，swiftshader，1100×1000）：

- 平常模式：`/Users/edwardhuang/.kiro/crew/scratch/206231a6/shots/phase4-normal.png`
- major 事件（`?e=ev-002`，921 大地震）：`/Users/edwardhuang/.kiro/crew/scratch/206231a6/shots/phase4-major-ev-002.png`

## Lighthouse 手機（3 次，指令同 `docs/perf-report.md`）

| 次 | Performance | A11y | TBT | LCP | CLS |
|---|---|---|---|---|---|
| 1 | 70 | 100 | 3230 ms | 0.8 s | 0 |
| 2 | 70 | 100 | 3320 ms | 0.8 s | 0 |
| 3 | 69 | 100 | 6330 ms | 0.8 s | 0 |

**中位數：70**。第 3 次量測時主機負載 29（前兩次 9~18），偏低屬負載干擾。

報告：`$KIROCREW_SCRATCH/lh/phase4-m{1,2,3}.report.{json,html}`（不進 git）。

### 踩過的效能坑

- 背景圖若用 CSS `url()`（data-URL SVG），會變成 LCP 元素，LCP 由 0.8 s 變 3.5 s，分數掉到 60。改成內嵌 `<svg>` 解決。
- CSS `repeating-linear-gradient` 經緯線與大範圍 `inset box-shadow` 暈邊，壓在每格重繪的透明 WebGL 畫布下方，TBT 大增。改成 SVG pattern、拿掉 box-shadow。
- 同機同負載下 A/B 比較：舊版（階段3）71，本版 70。

## 限制

- 手機分數 70 剛好在門檻，主機負載高時單次會掉到 69 以下；真機 GPU 應更好（swiftshader 為軟體渲染）。
- 小船甲板與船身在嚴肅模式只部分褪色（船身轉灰、甲板維持深褐）。
- 印章與旗子是簡單幾何組合，不是 Blender 模型；印面「印」字只在時間軸 UI 上，3D 印章面是空白方塊。
- 轉場只在 headless 截圖檢查最終狀態，未錄影檢查 1 秒中間過程。
