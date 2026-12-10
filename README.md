# 台灣歷史地圖

檔案文書風格的 3D 台灣歷史互動網站。本島以紙雕等高層呈現，各時代的勢力範圍、舊地名與原住民族分布直接疊印在島上；金門、馬祖在畫面角落的小地圖。可拖拉/切換時間軸，戰爭、天災事件切換為嚴肅模式。

## 如何啟動
```bash
docker compose up --build
# 開啟 http://127.0.0.1:3000
```
本機開發：`cd frontend && npm install && npm run dev`

## 結構
- `frontend/` Next.js (App Router) + TypeScript + three.js (@react-three/fiber, drei)
- `frontend/src/data/events.json` 事件資料（id, era, year, title, summary, lat, lng, severity, sources, photos）
- `frontend/public/models/` 放 Blender 匯出的 glTF（目前用程式生成的佔位幾何）
- `frontend/src/app/globals.css` 主題 token；`data-mode="normal|solemn"` 切換

## 資料與圖片授權
程式碼採用 [Apache License 2.0](LICENSE)。這個授權只涵蓋本 repo 的程式碼；下列資料與圖片各有自己的授權，不在 Apache 2.0 的範圍內。

- **地形輪廓**：[Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/)。該站使用條款寫明資料屬公有領域，使用不需許可，也不需署名；建議引用寫法為「Made with Natural Earth.」。
- **地形高程**：[AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)（Terrarium 編碼）。各來源資料集的署名要求見 [Tilezen 的 attribution 說明](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)；其中 SRTM 一項寫「courtesy of the U.S. Geological Survey」。本站未逐一核對 Tile 實際混用了哪些資料集，細節請見原網站。
- **事件照片**：以外連方式顯示 [Wikimedia Commons](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia) 上的檔案，不存在本 repo。網站內每張照片標示作者與授權，並連到該檔案的 Commons 頁面。Commons 說明各檔授權不同，需以該檔頁面為準，且基金會不保證授權資訊正確。
- **其他資料來源**：見 [`frontend/src/data/SOURCES.md`](frontend/src/data/SOURCES.md)。

## 之後
可加後端：Go + Gin + GORM + PostgreSQL（在 docker-compose.yml 新增服務）。
