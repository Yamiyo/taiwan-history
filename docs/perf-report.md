# Lighthouse 效能報告

量測對象：docker 容器 production build（`http://127.0.0.1:3000`），各 3 次取中位數。

## 前後分數（中位數）

| 裝置 | 階段 | Performance | A11y | Best Practices | SEO | LCP | TBT | CLS | JS 傳輸 |
|---|---|---|---|---|---|---|---|---|---|
| 手機 | 優化前 | 70 | 96 | 96 | 100 | 764 ms | 3735 ms | 0 | 362 KB |
| 手機 | 優化後 | **71** | 96 | 96 | 100 | 764 ms | 2877 ms | 0 | 362 KB |
| 桌機 | 優化前 | 74 | 96 | 96 | 100 | 335 ms | 727 ms | 0 | 362 KB |
| 桌機 | 優化後 | **78** | 96 | 96 | 100 | 335 ms | 533 ms | 0 | 362 KB |

單次：手機 前 70/70/70、後 71/70/71；桌機 前 73/74/74、後 79/78/78。

## 改了什麼（`frontend/src/components/Taiwan.tsx`，外觀不變）

1. 地形貼圖的配色改為查表（LUT）：原本每個像素（約 100 萬次）都 new `THREE.Color`。
2. 貼圖計算改為分段、每約 20 ms 讓出主執行緒，貼圖好前先不顯示地形，避免單一長任務（降低 TBT）。
3. `<Canvas dpr={[1, 1.5]}>`：限制高 DPR 裝置的繪製像素。

未做：`frameloop="demand"`（選中標點會持續脈動動畫）、高程資料外移（只有 71 KB，已證明不是瓶頸）。`Taiwan` 原本就是 `next/dynamic` 且 `ssr:false`。未動 events.json / events.draft.json。

## 量測指令

```
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
npx lighthouse http://127.0.0.1:3000 [--preset=desktop] \
  --chrome-flags="--headless=new --no-sandbox --disable-crash-reporter --user-data-dir=$KIROCREW_SCRATCH/chrome --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader" \
  --output=json --output=html --output-path=$KIROCREW_SCRATCH/lh/<tag>
```
手機為預設（4x 慢速 CPU 模擬）。報告放在 `$KIROCREW_SCRATCH/lh/`，不進 git。

## 限制

- 使用 swiftshader 軟體渲染，WebGL 與著色器編譯比真機慢，分數偏低；真機 GPU 的 TBT 應更好。
- 手機 71 分只略高於門檻（70），單次在 70~71 間浮動。
- 剩餘 TBT 主要是 three.js 場景初始化與地形幾何建立（單一約 1.2 s 長任務，含軟體渲染）。下一步可：分段建立地形幾何、預先把貼圖烘成靜態圖檔。
- 只量首頁，未量互動（拖曳時間軸）。
