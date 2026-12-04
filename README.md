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

## 之後
可加後端：Go + Gin + GORM + PostgreSQL（在 docker-compose.yml 新增服務）。
