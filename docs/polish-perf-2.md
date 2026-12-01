# 小修正與手機效能（polish-perf-2）

## 改了什麼

主要檔案：`frontend/src/components/Taiwan.tsx`。未動 `events.json`、`events.draft.json`、座標、時間軸邏輯。

### 外觀

1. **嚴肅模式褪色**：小旗（旗桿、旗面、圓頭）與小船（船身、甲板、桅杆、帆）改用共用材質 `INK_MATS`，由 `Island` 每幀依同一個 `ink`（1 秒、smoothstep）從原色褪到墨灰 `#8b857b`。紅印章不在其中，保留紅色。
2. **印章正面**：用 `CanvasTexture` 程式畫 64×64 圖：紅底、米色方框、「印」字（系統內建 serif 字型，不載入字型檔或圖片）。印面加大為 0.2×0.2。

### 效能

3. **地形貼圖預烘**：新增 `frontend/scripts/bake-terrain.mjs`（`node scripts/bake-terrain.mjs`），把原本在瀏覽器逐像素算的水彩貼圖（高度配色、山影、暈染、紙纖維、等高線）烘成 `public/terrain/map.png`（512×914，海岸外透明，746 KB）。前端只載入圖片，再疊畫海岸墨線。嚴肅模式仍用原本 shader 的 `uInk` 灰階，所以只要一張圖。
4. **地形高度預烘**：同一支腳本輸出 `public/terrain/heights.bin`（Int16，193×344，130 KB），前端直接寫入 PlaneGeometry，不再每個頂點做雙線性內插。
5. **GPU 預熱**：剖析發現最大的長任務是第一次 `canvas.getContext("webgl2")`（約 1 秒，GPU 通道啟動）。改為先在 Web Worker 裡建一個 `OffscreenCanvas` context，背景啟動 GPU，之後主執行緒建立 context 只需數毫秒。不支援時直接放行，最多等 3 秒。
6. **著色器背景編譯**：Canvas 先 `frameloop="never"`；地形、貼圖、標點都就緒後用 `gl.compileAsync()`（KHR_parallel_shader_compile）編譯，編好才開始繪製（保底 4 秒）。正式版關掉 `checkShaderErrors`，避免同步等待編譯。
7. **分段建立**：標點在下一個任務才建立；小船延到地形就緒後的 `requestIdleCallback`。
8. **手機（寬度 ≤ 820）**：`dpr` 1、不開 MSAA。貼圖 anisotropy 8 → 4。桌機不變。

## 前後分數（手機 Lighthouse，Performance）

| 階段 | 單次 | 中位數 | TBT（中位數） | LCP |
|---|---|---|---|---|
| 改前（44ae7b4） | 70 / 70 / 70 | 70 | 3,780 ms | 0.8 s |
| 改後 | 77 / 80 / 82 | **80** | 860 ms | 0.8 s |

量測時主機負載（`uptime` load average，1 分鐘）：改前約 5.4 → 7.7；改後約 9.9 → 10.0（macOS 回報記憶體壓力 WARN）。改後是在較高負載下量的。

量測指令同 `docs/perf-report.md`（手機預設、swiftshader）。報告：`$KIROCREW_SCRATCH/lh/m1..m3`（改前）、`$KIROCREW_SCRATCH/lh/t5a..t5c`（改後），不進 git。

## 截圖

- 平常模式：`/Users/edwardhuang/.kiro/crew/scratch/586b028d/shots/normal.png`（地形、旗、船、印章「印」字與改前一致）
- `?e=ev-002`（嚴肅）：`/Users/edwardhuang/.kiro/crew/scratch/586b028d/shots/ev002.png`（地形、小旗、小船皆為墨灰，只有印章是紅色）

## 限制

- 「印」字用系統字型畫；缺中文字型的裝置會看到方框紋外框與替代字形。
- 改了 `geo.ts` 的高程資料或色票時，要重跑 `node scripts/bake-terrain.mjs`（Node ≥ 22.18，可直接載入 .ts）。建置流程不會自動重烘。
- 地形在貼圖、高度、著色器都好之前不繪製，慢網路時 3D 區會晚一點出現（文字與時間軸不受影響）。
- swiftshader 軟體渲染，分數會在 75~82 間浮動；TBT 剩下主要是 React/R3F 首次掛載（約 600 ms 模擬值）。
- 只量首頁，未量互動。
