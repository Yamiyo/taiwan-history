# 資料來源與授權

| 檔案 | 來源 | 授權 |
|---|---|---|
| `taiwan-outline.json` | [Natural Earth](https://www.naturalearthdata.com/) 10m Admin 0 Countries（經 nvkelso/natural-earth-vector 的 GeoJSON），取 Taiwan 最大多邊形（本島），Douglas-Peucker 簡化（容差 0.0015°）至約 319 點 | 公有領域（Public Domain），可商用，無須署名 |
| `taiwan-heightmap.json` | [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)（Terrarium 編碼，z=11），底層為 SRTM 等公開資料；128×192 格，範圍 lat 21.8–25.4、lng 119.9–122.1，每格取最大值以保留山頂 | AWS Open Data；依其[說明](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)需標示 SRTM/NASA 等來源 |
| `taiwan-islands.json` | [Natural Earth](https://www.naturalearthdata.com/) 10m Land（nvkelso/natural-earth-vector 的 `ne_10m_land.geojson`），依範圍取出澎湖（18 塊）、綠島、蘭嶼、金門（2 塊：金門本島、烈嶼）、馬祖（3 塊：南竿、北竿、東引；NE 10m 未收錄其他馬祖島嶼）多邊形，Douglas-Peucker 簡化（容差 0.0005°） | 公有領域（Public Domain），可商用，無須署名 |
| `taiwan-islands.json`（小琉球、龜山島） | Natural Earth 10m 沒有這兩座島，改用 [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)（Terrarium，z=13）高程，以 5 m 門檻用 marching squares 切出海岸線（`scripts/build-islands.mjs` 的 `LAND_M`；0 m 時小琉球約 9.4 km²，偏大），再 Douglas-Peucker 簡化（容差 0.0004°）。詳見 `docs/migrations-islands.md` | 同 Terrain Tiles，需標示 SRTM/NASA 等來源；沒有用到新的資料來源 |
| `islands-heightmap.json` | [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)（Terrarium，z=12）；金門 114×60、馬祖 166×154 格（約 0.004°/格），每格取最大值，只保留海岸多邊形內的高程。澎湖、綠島、蘭嶼的高程在 `taiwan-heightmap.json` 內 | 同上，需標示 SRTM/NASA 等來源 |

離島在畫面上的處理（2026-12 改版）：本島、澎湖、綠島、蘭嶼、金門、馬祖全部放在真實經緯度，共用同一套等高層（`BANDS`，不再額外放大，澎湖因此幾乎是平的一層）。地圖只能平移與縮放、不能旋轉，可平移到金門、馬祖。`ISLAND_BOOST` 與 `heights*.bin` 只剩烘焙腳本與靜態備援圖使用。

黏土場景（`src/lib/dioramas.ts`、`src/components/Clay.tsx`）為程式生成的示意模型，比例與細節非真實；屠殺、災難類事件刻意不做成黏土人。

`territories.json`、`indigenous-groups.json`、`tribes.json` 的範圍多邊形皆為示意，非精確邊界；據點座標取自今日地點。其中的維基百科來源連結尚未經連結檢查腳本驗證。

重新產生：`cd frontend && node scripts/build-data.mjs`（本島）、`node scripts/build-islands.mjs`（離島）、`node --experimental-strip-types scripts/bake-terrain.mjs`（預烘貼圖與高度）
驗證：`node --experimental-strip-types scripts/verify-geo.mjs`

備註：NE 10m 海岸線較粗（約 400 點），僅供 Q 版展示；高程玉山實測約 3921m（真實 3952m，格點平均造成約 1% 低估）。

## 2026-12 史實查證補充（詳見 `docs/research-1210.md`）

| 項目 | 補上的來源 | 讀到的內容 |
|---|---|---|
| 西拉雅族（`indigenous-groups.json`）改為政府認定 | [中央社 Focus Taiwan：Cabinet officially recognizes Siraya as Taiwan's 17th Indigenous tribe](https://focustaiwan.tw/politics/202607300019)；[Taipei Times：Siraya officially recognized as an indigenous group](https://www.taipeitimes.com/News/taiwan/archives/2026/07/30/2003861661) | 2026-07-30 行政院長卓榮泰在院會核定，為第 17 個、第一個平埔原住民族；依 2025 年 10 月三讀的《平埔原住民族群身分法》；8 月中旬起登記。原民會與行政院的原始公告頁讀不到，以通訊社與報社報導為準，強度標「reference」 |
| 阿美族公仔服飾（`figures.ts`） | [國立自然科學博物館：Amis Tribe](https://www.nmns.edu.tw/en/our-research/featured/Collection-E00116/)、[Clothing of Amis Males](https://www.nmns.edu.tw/en/our-research/featured/Collection-E00115/)；[原住民族委員會 阿美族](https://www.cip.gov.tw/zh-tw/tribe/grid-list/DBADF0287998968BD0636733C6861689/info.html?cumid=D0636733C6861689)；[Taipei Times 2015：Traditional Amis clothing restored through workshop](https://www.taipeitimes.com/News/taiwan/archives/2015/08/08/2003624881) | 女性盛裝：珠飾帽或羽毛帽、年輕女性以紅色為主、黑布白邊裙、黑底纏白布條的綁腿；男性：羽毛帽、情人袋、綁腿；傳統阿美族服飾以黑色為主，紅色是後來為觀光與喜慶而盛行。頭飾絨球與白色羽毛查無依據，兩個角色仍標待查證 |
| d-06 孔廟 | [交通部觀光署：台南孔子廟](https://jp.taiwan.net.tw/m1.aspx?id=78&sNo=0003119)；[中文維基百科：臺南孔子廟](https://zh.wikipedia.org/wiki/%E8%87%BA%E5%8D%97%E5%AD%94%E5%AD%90%E5%BB%9F) | 內政部寫 1665 年建，觀光署寫 1666 年創建；維基轉述《臺灣外記》：1665（永曆 19 年）起建，永曆 20 年正月（約 1666 年 2 月）完工。year 維持 1665，year_label 改 1665–1666 |
| d-02 十三行 | [新北市旅遊網：Shisanhang Museum of Archaeology](https://newtaipei.travel/en/attractions/detail/111463) | 遺址距今約 500 至 1800 年。中研院〈十三行類型〉寫距今 2000 至 1000 年，可能延續到 13、14 世紀，已寫進摘要 |
| d-09 縱貫鐵路 | 沿用 [臺中市文化資產處：湖心亭](https://www.tchac.taichung.gov.tw/building?uid=33&pid=15)（1908 年 10 月為慶祝全線通車典禮在臺中公園建亭）與 [中文維基百科：臺中公園](https://zh.wikipedia.org/wiki/%E8%87%BA%E4%B8%AD%E5%85%AC%E5%9C%92)（會場選在臺中公園，引用林良哲 2003） | 說法有來源，摘要保留；維基引用的專書本身未讀，已在來源標題註明 |
| d-16 三月學運 | [Swarthmore College 全球非暴力行動資料庫：Wild Lily Movement 1990](https://nvdatabase.domains.swarthmore.edu/index.php/content/taiwanese-student-sit-democratic-reform-wild-lily-movement-1990) | 3 月 16 至 22 日、四項訴求、李登輝 3 月 21 日接見學生代表並確認國是會議。取代回 403 的 DOI 連結（Taylor & Francis 的所有網址對機器人都回 403） |

## 2026-12 來源學術化（TODO P3-10）

做法：替只靠維基百科支撐的資料補上非維基來源（政府機關與檔案館、學術論文與出版社、博物館、百科與新聞）。每個新來源都開啟頁面讀過內容，確認支持該筆的名稱、年份或位置才加入；只回 200 或只有搜尋摘要的不算。維基連結全部保留當補充，沒有刪除。新來源多了 `kind` 或 `strength` 欄位（`official`、`academic`、`reference`）。來源和原本寫法有出入的地方，逐項改成來源支持的說法；來源彼此不一致時寫「兩說」「一說」或「沒有定論」，不補來源沒寫的內容。每項出入與處理方式記在各檔的說明文件。

| 檔案 | 連結總數 | 維基 | 維基占比 | 仍只靠維基 | 說明文件 |
|---|---|---|---|---|---|
| `events.json` | 197 | 41 | 21% | 0 件 | `docs/sources-events-groups.md` |
| `indigenous-groups.json` | 58 | 26 | 45% | 0 族（原本 9） | `docs/sources-events-groups.md` |
| `names.json` | 115 | 53 | 46% | 4 筆（東番、豐原、桃園縣→桃園市、花蓮港廳→花蓮縣） | `docs/sources-names-inventions.md` |
| `inventions.json` | 111 | 48 | 43% | 0 項（原本 31） | `docs/sources-names-inventions.md` |
| `world-eras.json` | 366 | 173 | 47% | 0 格（99 格原本全是維基） | `docs/sources-world-eras.md` |
| `territories.json` | 417 | 204 | 49% | 27 筆（原本 115） | `docs/sources-territories.md` |
| `tribes.json` | 196 | 86 | 44% | 10 個部落（原本 33） | `docs/sources-tribes.md` |
| 合計 | 1460 | 631 | 43% | | |

「連結總數」是檔案內所有 https 連結，含遷徙段落各自的 `source`。「仍只靠維基」的名單與原因寫在各說明文件的「還沒找到」一節；`territories.json` 的計算不把小琉球、龜山島歸屬用的頁面算進去，因為它們不證明縣市的設置年份。

其他同期的資料說明：

- 日治 1895–1919 年的 55 筆行政區（`territories.json`）：沒有找到授權清楚的日治初期廳縣邊界資料，範圍是用支廳、辨務署所在地（今日地點）切出示意格子，再依來源記載的轄區組成合併，邊界可能差十公里以上。年份、名稱與組成來自讀過的勅令與府令目錄等來源。詳見 `docs/japan-divisions.md`。
- 部落遷徙路線（`tribes.json` 的 `migrations`）：路線是起點到終點的示意弧線，不是史料記載的實際路徑；年代不明確（`approximate: true`）的段畫虛線。年份與起訖地點依各段的 `source`。詳見 `docs/migrations-islands.md`。
