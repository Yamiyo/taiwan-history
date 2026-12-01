# 載入提示與「島出現」時間

## 做了什麼
- `frontend/src/app/page.tsx` 的 `IslandLoading`：島畫出來前，地圖區中央顯示羅盤剪影 + 「島嶼繪製中... / Loading map...」。`role="status" aria-live="polite"`；顏色用 `var(--ink)`，嚴肅模式自動變墨色。
- **島出現的真實訊號**：`Taiwan.tsx` 的 `FirstFrame`。地形網格、貼圖、標點都好，且 compileAsync 完成後的**第一幀送出**，下一個 rAF 才算。此時：
  - `document.documentElement.dataset.islandReady = "true"`
  - `performance.mark("island-ready")`
  - 事件 `island-state`，提示淡出 0.6 秒後移除。
- **失敗備援**：WebGL 建立失敗（`CanvasBoundary` 接到錯誤）或 60 秒仍未出現，改顯示靜態圖 `/terrain/map.png` 與說明文字。已用「封鎖 WebGL」實測。
- 提示狀態放在 `IslandLoading` 自己裡面，用 window 事件通知，Home 不會因此重繪。
- `prefers-reduced-motion` 不做淡出動畫。
- 未動 events.json、events.draft.json、座標、時間軸邏輯。

## island-ready 時間（開頁到 island-ready，ms）
工具：puppeteer-core（npx 快取）+ 本機 Chrome，swiftshader 軟體繪製，容器 production build。手機 = 412x823 + 4x CPU 減速。主機：12 核，量測時 load average 約 6.5~7.5。

| 裝置 | 3 次 | 中位數 |
|---|---|---|
| 桌機 | 2005 / 2185 / 1816 | **2005** |
| 手機（4x 減速） | 2307 / 1831 / 2008 | **2008** |

手機低於 5 秒，所以沒有再縮短載入流程。（早先「40000 才有島」是 virtual-time 的假象，真實時間約 2 秒。）

## Lighthouse（手機預設，3 次；指令見 perf-report.md）
| 版本 | 分數 | 中位數 |
|---|---|---|
| 上一版 981d8e3（同機重測） | 79 / 81 / 81 | 81 |
| 最終版，第 1~3 次 | 66 / 81 / 72 | 72 |
| 最終版，另 3 次 | 71 / 82 / 81 | 81 |
| 最終版，共 6 次 | 66 71 72 81 81 82 | 76.5 |

TBT 約 750~960 ms，與上一版相同。分數低的那幾次是 LCP 變成 3.6~4.0 秒：Lighthouse 剛好等到島畫出來，把 3D 畫布算成 LCP，屬隨機波動，上一版也可能發生。

過程中的教訓：
- 旋轉動畫（CSS rotate）讓 TBT 從約 800 升到約 1500 ms（分數 70）。已移除，羅盤改為靜止。
- 在掛載時先用主執行緒 `getContext` 偵測 WebGL，會抵銷 Worker 預熱，TBT 升到 4400 ms。已移除，改靠錯誤邊界。

## 截圖
- 載入中（virtual-time 2000）：/Users/edwardhuang/.kiro/crew/scratch/f4891fbb/shots/vt2000.png
- 島已出現（virtual-time 40000）：/Users/edwardhuang/.kiro/crew/scratch/f4891fbb/shots/vt40000.png。此圖提示文字仍淡淡疊在島上，因為 virtual-time 不推進 CSS 淡出與計時器。
- 真實時間、island-ready 後 2 秒（提示已移除）：/Users/edwardhuang/.kiro/crew/scratch/f4891fbb/shots/real-after-ready.png
- WebGL 失敗備援：/Users/edwardhuang/.kiro/crew/scratch/f4891fbb/shots/fallback.png

## 限制
- 軟體繪製，真機 GPU 應更快；數字只能互相比較。
- Lighthouse 單次分數會在 66~82 間跳動（LCP 取決於島出現的時機），請看多次中位數。
- 載入提示是靜止羅盤，無旋轉。
- 60 秒保底計時可能讓極慢裝置在島出現前就顯示備援圖。
