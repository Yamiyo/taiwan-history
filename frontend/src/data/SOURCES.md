# 資料來源與授權

| 檔案 | 來源 | 授權 |
|---|---|---|
| `taiwan-outline.json` | [Natural Earth](https://www.naturalearthdata.com/) 10m Admin 0 Countries（經 nvkelso/natural-earth-vector 的 GeoJSON），取 Taiwan 最大多邊形（本島），Douglas-Peucker 簡化（容差 0.0015°）至約 319 點 | 公有領域（Public Domain），可商用，無須署名 |
| `taiwan-heightmap.json` | [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)（Terrarium 編碼，z=11），底層為 SRTM 等公開資料；128×192 格，範圍 lat 21.8–25.4、lng 119.9–122.1，每格取最大值以保留山頂 | AWS Open Data；依其[說明](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)需標示 SRTM/NASA 等來源 |
| `taiwan-islands.json` | [Natural Earth](https://www.naturalearthdata.com/) 10m Land（nvkelso/natural-earth-vector 的 `ne_10m_land.geojson`），依範圍取出澎湖（18 塊）、綠島、蘭嶼、金門（2 塊：金門本島、烈嶼）、馬祖（3 塊：南竿、北竿、東引；NE 10m 未收錄其他馬祖島嶼）多邊形，Douglas-Peucker 簡化（容差 0.0005°） | 公有領域（Public Domain），可商用，無須署名 |
| `islands-heightmap.json` | [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)（Terrarium，z=12）；金門 114×60、馬祖 166×154 格（約 0.004°/格），每格取最大值，只保留海岸多邊形內的高程。澎湖、綠島、蘭嶼的高程在 `taiwan-heightmap.json` 內 | 同上，需標示 SRTM/NASA 等來源 |

離島在畫面上的處理（2026-12 改版）：本島、澎湖、綠島、蘭嶼、金門、馬祖全部放在真實經緯度，共用同一套等高層（`BANDS`，不再額外放大，澎湖因此幾乎是平的一層）。地圖只能平移與縮放、不能旋轉，可平移到金門、馬祖。`ISLAND_BOOST` 與 `heights*.bin` 只剩烘焙腳本與靜態備援圖使用。

黏土場景（`src/lib/dioramas.ts`、`src/components/Clay.tsx`）為程式生成的示意模型，比例與細節非真實；屠殺、災難類事件刻意不做成黏土人。

`territories.json`、`indigenous-groups.json`、`tribes.json` 的範圍多邊形皆為示意，非精確邊界；據點座標取自今日地點。其中的維基百科來源連結尚未經連結檢查腳本驗證。

重新產生：`cd frontend && node scripts/build-data.mjs`（本島）、`node scripts/build-islands.mjs`（離島）、`node --experimental-strip-types scripts/bake-terrain.mjs`（預烘貼圖與高度）
驗證：`node --experimental-strip-types scripts/verify-geo.mjs`

備註：NE 10m 海岸線較粗（約 400 點），僅供 Q 版展示；高程玉山實測約 3921m（真實 3952m，格點平均造成約 1% 低估）。
