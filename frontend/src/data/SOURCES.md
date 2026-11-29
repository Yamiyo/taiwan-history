# 資料來源與授權

| 檔案 | 來源 | 授權 |
|---|---|---|
| `taiwan-outline.json` | [Natural Earth](https://www.naturalearthdata.com/) 10m Admin 0 Countries（經 nvkelso/natural-earth-vector 的 GeoJSON），取 Taiwan 最大多邊形（本島），Douglas-Peucker 簡化（容差 0.0015°）至約 319 點 | 公有領域（Public Domain），可商用，無須署名 |
| `taiwan-heightmap.json` | [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)（Terrarium 編碼，z=11），底層為 SRTM 等公開資料；128×192 格，範圍 lat 21.8–25.4、lng 119.9–122.1，每格取最大值以保留山頂 | AWS Open Data；依其[說明](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)需標示 SRTM/NASA 等來源 |

重新產生：`cd frontend && node scripts/build-data.mjs`
驗證：`node --experimental-strip-types scripts/verify-geo.mjs`

備註：NE 10m 海岸線較粗（約 400 點），僅供 Q 版展示；高程玉山實測約 3921m（真實 3952m，格點平均造成約 1% 低估）。
