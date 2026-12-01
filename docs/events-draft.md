# 台灣歷史事件草稿（供使用者審閱）

> 狀態：**草稿，尚未寫入 `frontend/src/data/events.json`**。資料檔：`frontend/src/data/events.draft.json`；檢查：`node --experimental-strip-types frontend/scripts/check-events-draft.mjs`。產生日期 2026-12-01。

## 總表

共 20 件，主要（major）10 件。來源 70 筆：HTTP 非 200 的有 1 筆；內容已讀（verified: content）68 筆，其餘 2 筆為 status-only 或 unverified（見 docs/sources-review.md）。

| # | 時代 | 年份 | 事件 | 地點 | 嚴重度 | 來源數 | 照片候選 |
|---|---|---|---|---|---|---|---|
| d-01 | 原住民／史前 | 約 3 萬年前至約 5 千年前 | 長濱文化與八仙洞 | 台東縣長濱鄉八仙洞（23.4012, 121.4728） | normal | 6 | 0 |
| d-02 | 原住民／史前 | 約 1,800 至 500 年前 | 十三行遺址：鐵器時代的淡水河口 | 新北市八里區十三行博物館一帶（25.1569, 121.4044） | normal | 4 | 0 |
| d-03 | 荷西時期 | 1624 年起（城堡 1624–1634 興建） | 荷蘭人在大員築城（熱蘭遮城） | 台南市安平區安平古堡（23.0011, 120.1645） | normal | 3 | 0 |
| d-04 | 荷西時期 | 1626–1642 | 西班牙人占領北台灣（聖薩爾瓦多城） | 基隆市中正區和平島（25.1462, 121.7497） | normal | 4 | 0 |
| d-05 | 鄭氏時期 | 1661–1662 | 鄭成功攻台與荷蘭投降 | 台南市中西區赤崁樓（普羅民遮城舊址）（22.9975, 120.2026） | major | 3 | 2 |
| d-06 | 鄭氏時期 | 1665 | 台灣第一座孔廟：全臺首學 | 台南市中西區南門路 孔子廟（22.9905, 120.2043） | normal | 4 | 0 |
| d-07 | 清治時期 | 1862 | 淡水開港與紅毛城 | 新北市淡水區紅毛城（25.1754, 121.4329） | normal | 2 | 0 |
| d-08 | 清治時期 | 1871–1874 | 牡丹社事件 | 屏東縣牡丹鄉石門古戰場（22.1113, 120.7606） | major | 2 | 2 |
| d-09 | 日治時期 | 1908 | 縱貫鐵路全線通車 | 台中市（台中車站一帶；通車典禮在台中公園）（24.137, 120.6868） | normal | 5 | 0 |
| d-10 | 日治時期 | 1930–1931 | 霧社事件 | 南投縣仁愛鄉霧社（24.0212, 121.1323） | major | 2 | 3 |
| d-11 | 日治時期 | 1935 年 4 月 21 日 | 新竹－台中大地震 | 苗栗縣三義、大安溪中游一帶（震央）（24.35, 120.82） | major | 3 | 3 |
| d-12 | 二二八與戒嚴 | 1947 年 2 月 27 日起 | 二二八事件 | 台北市大同區南京西路（天馬茶房一帶）（25.054, 121.5122） | major | 3 | 3 |
| d-13 | 二二八與戒嚴 | 1949–1987（以 1950 年代為主） | 白色恐怖與景美看守所 | 新北市新店區（白色恐怖景美紀念園區）（24.9883, 121.5322） | major | 3 | 2 |
| d-14 | 二二八與戒嚴 | 1979 年 12 月 10 日 | 美麗島事件 | 高雄市新興區（今美麗島站一帶）（22.6313, 120.302） | major | 3 | 3 |
| d-15 | 民主化 | 1987 年 7 月 15 日 | 解除戒嚴 | 台北市中正區總統府（25.0399, 121.512） | normal | 3 | 1 |
| d-16 | 民主化 | 1990 年 3 月 16–22 日 | 三月學運（野百合） | 台北市中正區中正紀念堂廣場（25.0344, 121.5217） | normal | 5 | 0 |
| d-17 | 九二一地震 | 1999 年 9 月 21 日 01:47 | 九二一大地震 | 南投縣集集鎮附近（震央）（23.85, 120.82） | major | 3 | 3 |
| d-18 | 九二一地震 | 1999 年 9 月 21 日起 | 車籠埔斷層與地震教育園區 | 台中市霧峰區 921地震教育園區（24.0423, 120.6996） | major | 4 | 1 |
| d-19 | 現代 | 2007 年 1 月 5 日 | 台灣高鐵通車 | 高雄市左營區高鐵左營站（22.6874, 120.3074） | normal | 4 | 0 |
| d-20 | 現代 | 2009 年 8 月 7–9 日 | 莫拉克颱風與八八水災 | 高雄市甲仙區小林（小林村）（23.1625, 120.6444） | major | 4 | 2 |

來源狀態說明：`http` 是我用 HEAD/GET 取得的狀態碼；`內容已讀` 表示我確認頁面文字有出現該事件的關鍵字。台灣大百科（nrch.culture.tw）舊連結現在會顯示 not-found，所以沒有採用；國家文化資產網（nchdb）是前端渲染頁面，無法自動確認內容，也沒有採用。

## 逐件詳細

### d-01　長濱文化與八仙洞　Changbin Culture and the Baxian Caves

- 時代：原住民／史前　年份：約 3 萬年前至約 5 千年前（時間軸 year=-30000）　嚴重度：**normal**
- 地點：台東縣長濱鄉八仙洞　lat/lng：23.4012, 121.4728（已檢查在本島海岸多邊形內）

八仙洞位於台東長濱海邊的斷崖，是台灣已知最早的人類居住遺址之一，屬於舊石器時代晚期的長濱文化。1968 年考古隊在洞穴中發現石器與骨角器，證明人類在冰河時期就已來到台灣。確切的年代範圍學界說法不一，常見的估計約為三萬年前到五千年前。

English: The Baxian Caves in Taitung hold some of the earliest known traces of human life in Taiwan, from the Late Paleolithic Changbin culture.

來源：

- [東部海岸國家風景區：八仙洞（交通部觀光署）](https://www.eastcoast-nsa.gov.tw/ja/attractions/detail/136/)　`官方`　http 200　verified: content
- [東部海岸國家風景區：八仙洞遊客服務中心（1968 年首次發現舊石器時代文化）](https://www.eastcoast-nsa.gov.tw/ja/attractions/detail/226/)　`官方`　http 200　verified: content
- [Changbin culture（Wikipedia）](https://en.wikipedia.org/wiki/Changbin_culture)　`百科/參考`　http 200　verified: content
- [吳三連台灣史料基金會「台灣之窗」：台灣的史前文化（劉益昌；有列長濱文化，未提八仙洞）](https://www.twcenter.org.tw/thematic_series/history_class/tw_window/e02_20010319)　`學術`　http 200　verified: content
- [東部海岸國家風景區：History（長濱文化、八仙洞、1968–1980 臺大調查）](https://www.eastcoast-nsa.gov.tw/en/travel/history/)　`官方`　http 200　verified: content
- [外交部駐新加坡代表處：台灣最早人類新研究（引用國立臺灣史前文化博物館的長濱文化年代）](https://www.roc-taiwan.org/sg_en/post/5685.html)　`官方`　http 200　verified: content

照片候選：無

備註：座標原為 23.397N,121.477E（中文維基百科〈八仙洞遺址〉），因簡化海岸線而往內陸微調約 0.7 公里；舊佔位資料用 23.12N 與實際位置不符。時間軸最左端為前 3000 年，此事件會被夾在最左端。

### d-02　十三行遺址：鐵器時代的淡水河口　Shisanhang Site: An Iron Age Port at the Tamsui River Mouth

- 時代：原住民／史前　年份：約 1,800 至 500 年前（時間軸 year=200）　嚴重度：**normal**
- 地點：新北市八里區十三行博物館一帶　lat/lng：25.1569, 121.4044（已檢查在本島海岸多邊形內）

十三行遺址在新北八里，面對淡水河口。這裡出土煉鐵爐、鐵器、陶器與中國及東南亞來的玻璃珠與銅錢，顯示約 1800 到 500 年前，島上的人群已和海外交易。考古學者推測居民可能與平埔族的凱達格蘭族有關，但仍有討論。

English: The Shisanhang site in Bali, New Taipei, shows an Iron Age community that smelted iron and traded across the sea.

來源：

- [新北市立十三行博物館](https://www.sshm.ntpc.gov.tw/)　`官方`　http 200　verified: content
- [十三行博物館（交通部觀光署）](https://jp.taiwan.net.tw/m1.aspx?id=3545&sNo=0003091)　`官方`　http 200　verified: content
- [中央研究院 台灣研究：十三行類型（史前文化介紹；網頁存檔）](https://web.archive.org/web/20051226232323/http://twstudy.sinica.edu.tw/twstudy/history/text/point4_8_1.html)　`學術`　http 200　verified: content
- [臺灣考古學報第 1 期：Formosa and the Silk Road（國定十三行遺址出土青銅腰牌，Hoppál 2022）](http://www.ast.org.tw/wp-content/uploads/2022/10/01-20220930P115TO136.pdf)　`學術`　http 200　verified: content

照片候選：無

備註：座標取自中文維基百科〈十三行博物館〉。來源只有博物館與觀光署，建議補一篇台史所或考古期刊論文。

### d-03　荷蘭人在大員築城（熱蘭遮城）　The Dutch Build Fort Zeelandia

- 時代：荷西時期　年份：1624 年起（城堡 1624–1634 興建）（時間軸 year=1624）　嚴重度：**normal**
- 地點：台南市安平區安平古堡　lat/lng：23.0011, 120.1645（已檢查在本島海岸多邊形內）

1624 年，荷蘭東印度公司在今台南安平（當時稱大員）登陸，並開始興建熱蘭遮城，作為貿易與統治的據點。之後荷蘭統治台灣西南部到 1662 年。這段時期也帶來大量漢人移民與稻米、蔗糖的商業生產，同時改變原住民族群的生活。

English: In 1624 the Dutch East India Company began building Fort Zeelandia at Anping, Tainan, and ruled southwestern Taiwan until 1662.

來源：

- [安平古堡（交通部觀光署）](https://jp.taiwan.net.tw/m1.aspx?id=147&sNo=0003016)　`官方`　http 200　verified: content
- [1624年に何が起きたのか？ オランダが台湾に残した足跡（台湾光華雑誌）](https://www.taiwan-panorama.com/ja/Articles/Details?CatId=10&Guid=2ce1583e-cdaa-4090-a6b6-6204e08c036a&postname=1624%E5%B9%B4%E3%81%AB%E4%BD%95%E3%81%8C%E8%B5%B7%E3%81%8D%E3%81%9F%E3%81%AE%E3%81%8B%EF%BC%9F%20-%E3%82%AA%E3%83%A9%E3%83%B3%E3%83%80%E3%81%8C%E5%8F%B0%E6%B9%BE%E3%81%AB%E6%AE%8B%E3%81%97%E3%81%9F%E8%B6%B3%E8%B7%A1)　`官方`　http 200　verified: content
- [Fort Zeelandia (Taiwan)（Wikipedia）](https://en.wikipedia.org/wiki/Fort_Zeelandia_(Taiwan))　`百科/參考`　http 200　verified: content

照片候選：無

備註：安平古堡實際座標約 23.0011N,120.1605E（中文維基百科），因簡化海岸線而往內陸微調約 0.4 公里。

### d-04　西班牙人占領北台灣（聖薩爾瓦多城）　Spain Takes the North: Fort San Salvador

- 時代：荷西時期　年份：1626–1642（時間軸 year=1626）　嚴重度：**normal**
- 地點：基隆市中正區和平島　lat/lng：25.1462, 121.7497（已檢查在本島海岸多邊形內）

1626 年，西班牙人從馬尼拉出發，在雞籠（今基隆）和平島建立聖薩爾瓦多城，也到淡水一帶活動。他們想控制北方海路與對華、對日貿易。1642 年荷蘭人攻下北部據點，西班牙勢力離開台灣。

English: In 1626 Spain built Fort San Salvador on Heping Island, Keelung, until the Dutch took the north in 1642.

來源：

- [和平島聖薩爾瓦多城遺址探地雷達調查報告（台大網站 PDF；提到 1626 年占領、1642 年荷蘭人取代，非鮑曉鷗專文）](http://homepage.ntu.edu.tw/~borao/2Profesores/San%20Salvador.pdf)　`學術`　http 200　verified: content
- [臺灣華語文學習中心：島嶼歷史（提到和平島 San Salvador）](https://taiwancenter.taiwan-world.net/material/others/islandHistory)　`百科/參考`　http 200　verified: content
- [鮑曉鷗（José Eugenio Borao，臺灣大學）：西班牙人在台灣活動考述（1626-1642）](https://homepage.ntu.edu.tw/~borao/2Profesores/Paper%20Macao%20Overview.pdf)　`學術`　http 200　verified: content
- [中研院人社中心：荷蘭東印度公司人員在臺灣周邊海域的水文調查活動（1636–1668）（摘要 PDF，提到 1642 年擊敗佔領雞籠的西班牙人）](https://www.rchss.sinica.edu.tw/files_news/33-01-2021/2a.pdf)　`學術`　http 200　verified: content

照片候選：無

備註：和平島（約 25.16N,121.76E）是離岸小島，不在本島海岸多邊形內，所以標在最近的基隆本島岸上（約 2 公里）；請使用者決定要不要改成小島標記。來源 Borao 為台大教授文獻，建議使用者確認可用。

### d-05　鄭成功攻台與荷蘭投降　Koxinga's Campaign and the Dutch Surrender

- 時代：鄭氏時期　年份：1661–1662（時間軸 year=1662）　嚴重度：**major**
- 地點：台南市中西區赤崁樓（普羅民遮城舊址）　lat/lng：22.9975, 120.2026（已檢查在本島海岸多邊形內）

1661 年春，鄭成功率軍從鹿耳門進入台江內海，先攻下赤崁的普羅民遮城，再圍困熱蘭遮城，圍城約九個月。1662 年初荷蘭守軍投降並離開台灣，荷蘭在台灣的統治結束。這場戰爭造成兩邊軍人與當地居民的傷亡，確切人數史料不一。

English: In 1661 Koxinga landed near Tainan and besieged Fort Zeelandia for about nine months, ending Dutch rule in early 1662.

**想一想：** 戰爭的勝負改寫了一座島的統治者。當時住在這裡的原住民與移民，會怎麼看待這場戰爭？

來源：

- [安平古堡（交通部觀光署）](https://jp.taiwan.net.tw/m1.aspx?id=147&sNo=0003016)　`官方`　http 200　verified: content
- [Siege of Fort Zeelandia（Wikipedia）](https://en.wikipedia.org/wiki/Siege_of_Fort_Zeelandia)　`百科/參考`　http 200　verified: content
- [吳三連台灣史料基金會「台灣之窗」：國姓爺的歷史與傳說（戴寶村）](https://www.twcenter.org.tw/thematic_series/history_class/tw_window/e02_20010430)　`學術`　http 200　verified: content

照片候選：（僅列候選，未下載；授權複核結果見 docs/photo-license-review.md）

- [Zeelandia from Dutch.jpg](https://commons.wikimedia.org/wiki/File:Zeelandia_from_Dutch.jpg)　作者/來源：Johannes Vingboons, c. 1635（荷蘭國家檔案館 Nationaal Archief）　授權：Public domain（PD-Art，作者卒於 1670）　複核：ok　標示：約翰·芬伯翁（Johannes Vingboons）《熱蘭遮城鳥瞰圖》c.1635，荷蘭國家檔案館藏，公有領域　備註：《熱蘭遮城與長官官邸鳥瞰圖》，荷蘭時期熱蘭遮城古圖，替代照片
- [De zelfopoffering van predikant Hambroeck op Formosa, 1662, SK-A-4269.jpg](https://commons.wikimedia.org/wiki/File:De_zelfopoffering_van_predikant_Hambroeck_op_Formosa,_1662,_SK-A-4269.jpg)　作者/來源：Jan Willem Pieneman, 1810（荷蘭國立博物館 Rijksmuseum）　授權：CC0（Rijksmuseum 公有領域釋出）　複核：ok　標示：揚·威廉·皮內曼（J. W. Pieneman）《牧師韓布魯克的自我犧牲》1810，荷蘭國立博物館 SK-A-4269，CC0　備註：《牧師韓布魯克的自我犧牲》，描繪 1661 年熱蘭遮城圍城，替代照片；為後世想像畫作，使用時須註明非當時紀錄

備註：是否列為 major（戰爭）請使用者決定。座標為赤崁樓約略位置。學術來源偏弱，建議補中研院或國史館文獻。尚未找到照片候選（當時無照片，可考慮古地圖或繪畫）。

### d-06　台灣第一座孔廟：全臺首學　Taiwan's First Confucian Temple

- 時代：鄭氏時期　年份：1665（時間軸 year=1665）　嚴重度：**normal**
- 地點：台南市中西區南門路 孔子廟　lat/lng：22.9905, 120.2043（已檢查在本島海岸多邊形內）

1665 年，鄭氏政權在承天府（今台南）建立孔廟與學校，一般認為是台灣最早的孔廟，後世稱為「全臺首學」。這代表當時政權開始把科舉與儒學教育帶進台灣。孔廟後來在清朝成為官學所在，今天是國定古蹟。

English: Built in 1665 under the Zheng regime, the Tainan Confucian Temple is regarded as the first in Taiwan.

來源：

- [台南孔子廟（內政部 臺灣宗教文化地圖）](https://taiwangods.moi.gov.tw/html/landscape_jp/1_0011.aspx?i=74)　`官方`　http 200　verified: content
- [Tainan Confucian Temple（Wikipedia）](https://en.wikipedia.org/wiki/Taiwan_Confucian_Temple)　`百科/參考`　http 200　verified: content
- [Taipei Times：Chen Yung-hua: The man, a temple and his grave（陳永華設立台灣第一所孔廟學校）](https://www.taipeitimes.com/News/feat/archives/2019/06/28/2003717717)　`百科/參考`　http 200　verified: content
- [外交部駐外館處 Taiwan Embassy 檔案：Temples of Tainan（Duffy；孔廟 1665 年鄭經時期建）](https://www.taiwanembassy.org/uploads/sites/147/2012/02/3992083471.pdf)　`百科/參考`　http 200　verified: content

照片候選：無

### d-07　淡水開港與紅毛城　Tamsui Opens as a Treaty Port

- 時代：清治時期　年份：1862（時間軸 year=1862）　嚴重度：**normal**
- 地點：新北市淡水區紅毛城　lat/lng：25.1754, 121.4329（已檢查在本島海岸多邊形內）

1860 年代，清朝在條約下開放台灣的港口，1862 年淡水正式開港，外國商人、領事與傳教士陸續進入北台灣。茶、樟腦與糖成為重要出口品，台灣更深地連上世界貿易。淡水紅毛城原為荷蘭、西班牙時期的堡壘，1868 年起由英國租用作領事館。

English: Tamsui opened as a treaty port in 1862, bringing foreign trade, consuls and missionaries to northern Taiwan.

來源：

- [淡水紅毛城及其週遭歷史建築群（文化部文資局 台灣世界遺產潛力點）](http://twh.boch.gov.tw/taiwan/intro.aspx?id=8&lang=zh_tw)　`官方`　http 200　verified: content
- [Fort San Domingo（Wikipedia）](https://en.wikipedia.org/wiki/Fort_San_Domingo)　`百科/參考`　http 200　verified: content

照片候選：無

備註：開港年份學界有 1860 與 1862 兩種常見說法，此處採淡水正式開港的 1862。

### d-08　牡丹社事件　The Mudan Incident

- 時代：清治時期　年份：1871–1874（時間軸 year=1874）　嚴重度：**major**
- 地點：屏東縣牡丹鄉石門古戰場　lat/lng：22.1113, 120.7606（已檢查在本島海岸多邊形內）

1871 年，琉球宮古島的船民因船難漂到台灣南部，其中約 54 人（估計）在與當地排灣族人的衝突中死亡。1874 年日本以此為理由出兵台灣，在石門一帶與排灣族人交戰，雙方都有傷亡，也有不少日軍死於疾病。事件後清朝與日本談判，日方撤軍，這件事也影響了琉球的歸屬與東亞的國際關係。

English: In 1874 Japan sent troops to southern Taiwan after the 1871 deaths of Ryukyuan sailors, fighting Paiwan villagers at Shimen.

**想一想：** 不同的人，包括排灣族、琉球人、清朝與日本，會怎麼講這件事？你覺得誰的聲音比較少被聽見？

來源：

- [從東亞國際情勢的觀點談「牡丹社事件」／林呈蓉（吳三連台灣史料基金會）](https://www.twcenter.org.tw/thematic_series/history_class/tw_window/e02_20010611)　`學術`　http 200　verified: content
- [Japanese invasion of Taiwan (1874)（Wikipedia）](https://en.wikipedia.org/wiki/Japanese_invasion_of_Taiwan_(1874))　`百科/參考`　http 200　verified: content

照片候選：（僅列候選，未下載；授權複核結果見 docs/photo-license-review.md）

- [TaiwanShuppei.jpg](https://commons.wikimedia.org/wiki/File:TaiwanShuppei.jpg)　作者/來源：Yoshitoshi Tsukioka（月岡芳年）, 1874　授權：Public domain（Commons 標示）　複核：ok　標示：月岡芳年《台灣新聞：牡丹征伐石門進撃》，1874，早稻田大學圖書館藏，公有領域　備註：1874 年日本版畫，作者已逝超過百年
- [Taiwanese aborigine leader臺灣排灣族頭目卓杞篤(Tokitok or Tauketok, 左) - 西鄉從道(中) - 一色(Isa, 右)於1874.jpg](https://commons.wikimedia.org/wiki/File:Taiwanese_aborigine_leader%E8%87%BA%E7%81%A3%E6%8E%92%E7%81%A3%E6%97%8F%E9%A0%AD%E7%9B%AE%E5%8D%93%E6%9D%9E%E7%AF%A4(Tokitok_or_Tauketok,_%E5%B7%A6)_-_%E8%A5%BF%E9%84%89%E5%BE%9E%E9%81%93(%E4%B8%AD)_-_%E4%B8%80%E8%89%B2(Isa,_%E5%8F%B3)%E6%96%BC1874.jpg)　作者/來源：Unknown author, 1874　授權：Public domain（Commons 標示）　複核：ok　標示：J. W. Davidson《The Island of Formosa, Past and Present》(1903) 插圖，原攝影者不詳，公有領域　備註：排灣族頭目卓杞篤與西鄉從道會面

備註：死亡人數（約 54 人）為多數文獻的說法，細節仍有爭論。用語「事件」與「出兵／征台之役」各有立場，請使用者決定。座標取自中文維基百科〈石門古戰場〉。

### d-09　縱貫鐵路全線通車　The Western Trunk Railway Opens

- 時代：日治時期　年份：1908（時間軸 year=1908）　嚴重度：**normal**
- 地點：台中市（台中車站一帶；通車典禮在台中公園）　lat/lng：24.137, 120.6868（已檢查在本島海岸多邊形內）

1908 年，從基隆到高雄的縱貫鐵路全線通車，並在台中公園舉行通車典禮。鐵路把南北的市場、港口和城市連起來，也縮短了旅行與運貨的時間。鐵路同時方便統治者運送人員與資源，是殖民時期現代化與控制並存的例子。

English: In 1908 the Keelung–Kaohsiung trunk railway was completed, linking the island north to south.

來源：

- [Western Trunk line（Wikipedia；縱貫線 1908 全線通車）](https://en.wikipedia.org/wiki/Western_Trunk_line)　`百科/參考`　http 200　verified: content
- [文化部：國立臺灣博物館（說明博物館設立是為慶祝南北縱貫鐵路全線通車）](https://www.moc.gov.tw/jp/News_Content2.aspx?n=347&s=13642)　`官方`　http 200　verified: content
- [Taipei Times：Taiwan in time: The two fathers of Taiwan’s railroads?（縱貫線 1908 年完工）](https://www.taipeitimes.com/News/feat/archives/2016/08/14/2003653075)　`百科/參考`　http 200　verified: content
- [臺中市文化資產處：中山公園湖心亭（1908 年為縱貫鐵路全線通車典禮在臺中公園建亭）](https://www.tchac.taichung.gov.tw/building?uid=33&pid=15)　`官方`　http 200　verified: content
- [臺中公園（中文維基百科；1908 年「臺灣縱貫鐵路全通式」會場選在臺中公園）](https://zh.wikipedia.org/wiki/%E8%87%BA%E4%B8%AD%E5%85%AC%E5%9C%92)　`百科/參考`　http 200　verified: content

照片候選：無

備註：只找到維基百科一個可用來源，需補台灣鐵道或國立台灣博物館的文獻。座標取自英文維基百科〈Taichung railway station〉（現站，非 1908 舊站）。

### d-10　霧社事件　The Wushe Incident

- 時代：日治時期　年份：1930–1931（時間軸 year=1930）　嚴重度：**major**
- 地點：南投縣仁愛鄉霧社　lat/lng：24.0212, 121.1323（已檢查在本島海岸多邊形內）

1930 年 10 月 27 日，南投霧社一帶的賽德克族人因不滿高壓統治與強制勞動，起事攻擊日本警察與居民，造成一百多位日本人死亡（估計，常見說法約 134 人）。日本政府出動軍警鎮壓，賽德克族人傷亡慘重。隔年又發生第二次霧社事件，倖存者被強制遷居。這件事促使日本檢討對原住民的統治政策。

English: In 1930 Seediq villagers rose against Japanese colonial rule at Wushe; the suppression and its aftermath cost many Seediq lives.

**想一想：** 當一個群體覺得別無選擇時，反抗與鎮壓之後，社會還剩下什麼？

來源：

- [反抗與歸順－臺灣原住民的歷史容顏／詹素娟（吳三連台灣史料基金會）](https://www.twcenter.org.tw/thematic_series/history_class/tw_window/e02_20011105)　`學術`　http 200　verified: content
- [Wushe Incident（Wikipedia）](https://en.wikipedia.org/wiki/Wushe_Incident)　`百科/參考`　http 200　verified: content

照片候選：（僅列候選，未下載；授權複核結果見 docs/photo-license-review.md）

- [View of Musha.JPG](https://commons.wikimedia.org/wiki/File:View_of_Musha.JPG)　作者/來源：Unknown author, 1930　授權：Public domain（Commons 標示）　複核：ok　標示：《霧社討伐寫眞帖》（臺北：共進商會，1931），攝影者不詳，公有領域　備註：Commons 頁面標示；尚未人工複核原始出處與授權
- [The scene of the Wushe Incident.JPG](https://commons.wikimedia.org/wiki/File:The_scene_of_the_Wushe_Incident.JPG)　作者/來源：Unknown author, 1930-10　授權：Public domain（Commons 標示）　複核：needs-review　標示：《霧社討伐寫眞帖》（臺北：共進商會，1931），攝影者不詳，公有領域　備註：Commons 頁面標示；尚未人工複核原始出處與授權
- [Mona Rudao and Seediq tribal leaders.jpg](https://commons.wikimedia.org/wiki/File:Mona_Rudao_and_Seediq_tribal_leaders.jpg)　作者/來源：Unknown photographer, before 1930　授權：Public domain（Commons 標示）　複核：ok　標示：《霧社討伐寫眞帖》（臺北：共進商會，1931），攝影者不詳，公有領域　備註：Commons 頁面標示；尚未人工複核原始出處與授權

備註：死亡人數各方說法不同，草稿只寫「一百多位日本人」。賽德克族傷亡數字請使用者決定要不要寫。座標取自中文維基百科〈霧社〉。

### d-11　新竹－台中大地震　The 1935 Hsinchu–Taichung Earthquake

- 時代：日治時期　年份：1935 年 4 月 21 日（時間軸 year=1935）　嚴重度：**major**
- 地點：苗栗縣三義、大安溪中游一帶（震央）　lat/lng：24.35, 120.82（已檢查在本島海岸多邊形內）

1935 年 4 月 21 日清晨，苗栗與台中山區發生規模約 7 的地震，是台灣有紀錄以來死亡人數最多的地震之一，約 3,300 人死亡（估計，各統計為 3,276 至 3,279 人），上萬人受傷，許多房屋與鐵路橋梁毀損。這場地震後，人們開始更重視建築耐震與地震研究。

English: A magnitude ~7 earthquake struck Miaoli and Taichung on 21 April 1935, killing about 3,300 people.

**想一想：** 如果一次災害發生在清晨，人們還在睡夢中，我們現在能做什麼，讓下一次不同？

來源：

- [1935 新竹-台中地震報告（中研院地球所歷史地震資料，網頁存檔 PDF）](https://web.archive.org/web/20161118184732/http://tec.earth.sinica.edu.tw/archive/historical%20earthquake/1935_husinchu_earthquake/1935husinchutaichung.pdf)　`學術`　http 200　verified: content
- [龍騰斷橋（交通部觀光署；1935 地震毀損的鐵橋）](https://jp.taiwan.net.tw/m1.aspx?id=C100_342&sNo=0003110)　`官方`　http 200　verified: content
- [1935 Shinchiku-Taichū earthquake（Wikipedia）](https://en.wikipedia.org/wiki/1935_Shinchiku-Taich%C5%AB_earthquake)　`百科/參考`　http 200　verified: content

照片候選：（僅列候選，未下載；授權複核結果見 docs/photo-license-review.md）

- [Damaged railroad in the 1935 Taichu-Shichiku earthquake.jpg](https://commons.wikimedia.org/wiki/File:Damaged_railroad_in_the_1935_Taichu-Shichiku_earthquake.jpg)　作者/來源：臺灣總督府, c. 1935　授權：Public domain（Commons 標示）　複核：ok　標示：臺灣總督府《昭和十年臺灣震災誌》（1936），公有領域　備註：Commons 頁面標示；尚未人工複核原始出處與授權
- [Relief team of Red Cross in Seisuigai (1935 Taichu-Shinchiku earthquake).jpg](https://commons.wikimedia.org/wiki/File:Relief_team_of_Red_Cross_in_Seisuigai_(1935_Taichu-Shinchiku_earthquake).jpg)　作者/來源：台灣總督府, c. 1935　授權：Public domain（Commons 標示）　複核：ok　標示：臺灣總督府《昭和十年臺灣震災誌》（1936），公有領域　備註：Commons 頁面標示；尚未人工複核原始出處與授權
- [1935 Shinchiku-Taichū earthquake.jpg](https://commons.wikimedia.org/wiki/File:1935_Shinchiku-Taich%C5%AB_earthquake.jpg)　作者/來源：Unknown author, 1935　授權：Public domain（Commons 標示）　複核：ok　標示：《臺中震災寫真帖》（1935），攝影者不詳，公有領域　備註：Commons 頁面標示；尚未人工複核原始出處與授權

備註：放在「日治時期」；你的時代只有一個「九二一地震」專區，所以這場天災歸在日治。規模與死亡人數各資料略有差異（3,276 至 3,279 人）。

### d-12　二二八事件　The February 28 Incident

- 時代：二二八與戒嚴　年份：1947 年 2 月 27 日起（時間軸 year=1947）　嚴重度：**major**
- 地點：台北市大同區南京西路（天馬茶房一帶）　lat/lng：25.054, 121.5122（已檢查在本島海岸多邊形內）

1947 年 2 月 27 日晚上，台北的專賣局查緝員在查緝私菸時打傷一名婦人，並開槍誤殺路人。隔天民眾聚集抗議，遭到開槍後，衝突迅速擴散到全島。之後軍隊從中國大陸增援，進行鎮壓與清查，許多民眾、知識分子與地方領袖遇害或失蹤。死亡與失蹤人數的估計差異很大，常見的研究估計約為一萬八千到兩萬八千人（估計，仍有爭議）。

English: A street incident in Taipei on 27 February 1947 grew into island-wide unrest, followed by a military crackdown that killed many.

**想一想：** 當政府與人民失去信任，一件很小的事為什麼會擴大成全島的悲劇？今天我們如何避免重演？

來源：

- [二二八事件／李筱峰（吳三連台灣史料基金會）](https://www.twcenter.org.tw/thematic_series/history_class/tw_window/e02_20010228)　`學術`　http 200　verified: content
- [二二八事件紀念基金會：Preface](https://www.228.org.tw/en/preface)　`官方`　http 200　verified: content
- [February 28 incident（Wikipedia）](https://en.wikipedia.org/wiki/February_28_incident)　`百科/參考`　http 200　verified: content

照片候選：（僅列候選，未下載；授權複核結果見 docs/photo-license-review.md）

- [228 Incident h.jpg](https://commons.wikimedia.org/wiki/File:228_Incident_h.jpg)　作者/來源：Unknown, 1947　授權：Public domain（Commons 標示）　複核：needs-review　備註：來源與拍攝者不明，需確認是否真為公有領域
- [1947年3月，陸軍整編第21師進駐台南 (cropped).png](https://commons.wikimedia.org/wiki/File:1947%E5%B9%B43%E6%9C%88%EF%BC%8C%E9%99%B8%E8%BB%8D%E6%95%B4%E7%B7%A8%E7%AC%AC21%E5%B8%AB%E9%80%B2%E9%A7%90%E5%8F%B0%E5%8D%97_(cropped).png)　作者/來源：魏雲樓, 1947-03-11　授權：Public domain（Commons 標示）　複核：ok　標示：魏雲樓攝，《二二八事變始末記》（國防部新聞局掃蕩週報社，1947），國家圖書館臺灣記憶典藏，公有領域　備註：Commons 頁面標示；尚未人工複核原始出處與授權
- [1947年3月7日台灣新生報 (cropped).png](https://commons.wikimedia.org/wiki/File:1947%E5%B9%B43%E6%9C%887%E6%97%A5%E5%8F%B0%E7%81%A3%E6%96%B0%E7%94%9F%E5%A0%B1_(cropped).png)　作者/來源：Unknown, 1947-03-07　授權：Public domain（Commons 標示）　複核：ok　標示：《台灣新生報》1947 年 3 月 7 日，公有領域　備註：Commons 頁面標示；尚未人工複核原始出處與授權

備註：傷亡數字有爭議，請使用者決定是否寫出範圍。座標取自中文維基百科〈天馬茶房〉。二二八紀念館在二二八和平公園（25.0417, 121.5147），可作為備選地點。

### d-13　白色恐怖與景美看守所　The White Terror and Jing-Mei Detention Center

- 時代：二二八與戒嚴　年份：1949–1987（以 1950 年代為主）（時間軸 year=1950）　嚴重度：**major**
- 地點：新北市新店區（白色恐怖景美紀念園區）　lat/lng：24.9883, 121.5322（已檢查在本島海岸多邊形內）

1949 年台灣實施戒嚴，到 1987 年才解除。這 38 年間，在「反共」名義下，許多人因言論、讀書會或被指控的政治關係被逮捕、審判，有些人被判重刑或處決。景美看守所與軍法處在台北新店，是當時審判與關押政治犯的地方之一，現在是國家人權博物館的景美園區。受難者確切人數，官方與研究有不同統計。

English: During martial law (1949–1987) many people were arrested and tried for political reasons; the Jing-Mei site in New Taipei is now a human-rights museum.

**想一想：** 如果一句話、一本書就可能讓人入獄，社會會失去什麼？今天我們如何保護表達的自由？

來源：

- [白色恐怖景美紀念園區（國家人權博物館）](https://www.nhrm.gov.tw/w/nhrm/JMParks)　`官方`　http 200　verified: content
- [言論自由展覽總說（國家人權博物館 VR360）](https://vr360.nhrm.gov.tw/2020freedomofspeech/main_page/)　`官方`　http 200　verified: content
- [White Terror (Taiwan)（Wikipedia）](https://en.wikipedia.org/wiki/White_Terror_(Taiwan))　`百科/參考`　http 200　verified: content

照片候選：（僅列候選，未下載；授權複核結果見 docs/photo-license-review.md）

- [新店二十張景美軍事看守所.JPG](https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%BA%97%E4%BA%8C%E5%8D%81%E5%BC%B5%E6%99%AF%E7%BE%8E%E8%BB%8D%E4%BA%8B%E7%9C%8B%E5%AE%88%E6%89%80.JPG)　作者/來源：Alice, 2013-08-13　授權：CC BY-SA 3.0（Commons 標示）　複核：ok　標示：Alice / Wikimedia Commons，CC BY-SA 3.0　備註：Commons 頁面標示；尚未人工複核原始出處與授權
- [警總軍法處第一法庭.JPG](https://commons.wikimedia.org/wiki/File:%E8%AD%A6%E7%B8%BD%E8%BB%8D%E6%B3%95%E8%99%95%E7%AC%AC%E4%B8%80%E6%B3%95%E5%BA%AD.JPG)　作者/來源：賴亮名, 2014-08-24　授權：CC BY-SA 4.0（Commons 標示）　複核：ok　標示：賴亮名 / Wikimedia Commons，CC BY-SA 4.0　備註：Commons 頁面標示；尚未人工複核原始出處與授權

備註：座標取自英文維基百科〈Jing-Mei White Terror Memorial Park〉。綠島等離島也是重要地點，但 lat/lng 在本島外，未列入。年份取 1950 作為時間軸位置，使用者可改。

### d-14　美麗島事件　The Kaohsiung (Formosa) Incident

- 時代：二二八與戒嚴　年份：1979 年 12 月 10 日（時間軸 year=1979）　嚴重度：**major**
- 地點：高雄市新興區（今美麗島站一帶）　lat/lng：22.6313, 120.302（已檢查在本島海岸多邊形內）

1979 年 12 月 10 日是世界人權日，《美麗島》雜誌社在高雄舉辦集會遊行，與警方發生衝突。事後當局逮捕多位黨外人士並交付軍法審判。審判過程受到媒體與國內外關注，被告與辯護律師後來有許多人在政壇與民主運動中扮演重要角色。對於衝突的起因與責任，不同立場至今有不同的說法。

English: A human-rights day rally in Kaohsiung on 10 December 1979 ended in clashes and arrests; the trials drew wide attention to Taiwan's democracy movement.

**想一想：** 當人們用集會表達意見而被逮捕，社會要怎樣區分秩序與自由？

來源：

- [中研院台史所《台灣史研究》14 卷 1 期全文 PDF（zh.wikipedia〈美麗島事件〉列為參考；篇名待人工確認）](https://www.ith.sinica.edu.tw/quarterly_download.php?name=fulltext_14_1_4.pdf&filename=126716683712.pdf)　`學術`　http 200　verified: status-only
- [Kaohsiung Incident（Wikipedia）](https://en.wikipedia.org/wiki/Kaohsiung_Incident)　`百科/參考`　http 200　verified: content
- [言論自由展覽總說（國家人權博物館 VR360）](https://vr360.nhrm.gov.tw/2020freedomofspeech/main_page/)　`官方`　http 200　verified: content

照片候選：（僅列候選，未下載；授權複核結果見 docs/photo-license-review.md）

- [警總軍法處第一法庭.JPG](https://commons.wikimedia.org/wiki/File:%E8%AD%A6%E7%B8%BD%E8%BB%8D%E6%B3%95%E8%99%95%E7%AC%AC%E4%B8%80%E6%B3%95%E5%BA%AD.JPG)　作者/來源：賴亮名, 2014-08-24　授權：CC BY-SA 4.0（Commons 標示）　複核：ok　標示：賴亮名 / Wikimedia Commons，CC BY-SA 4.0　備註：1980 年軍法大審所在地，現屬國家人權博物館景美園區
- [美麗島雜誌社高雄服務處原址.JPG](https://commons.wikimedia.org/wiki/File:%E7%BE%8E%E9%BA%97%E5%B3%B6%E9%9B%9C%E8%AA%8C%E7%A4%BE%E9%AB%98%E9%9B%84%E6%9C%8D%E5%8B%99%E8%99%95%E5%8E%9F%E5%9D%80.JPG)　作者/來源：祥龍　授權：CC BY 3.0（Commons 標示）　複核：ok　標示：祥龍 / Wikimedia Commons，CC BY 3.0　備註：Commons 頁面標示；尚未人工複核原始出處與授權
- [美麗島雜誌 Formosa - The Magazine of TAIWAN's Democratic Movement.jpg](https://commons.wikimedia.org/wiki/File:%E7%BE%8E%E9%BA%97%E5%B3%B6%E9%9B%9C%E8%AA%8C_Formosa_-_The_Magazine_of_TAIWAN%27s_Democratic_Movement.jpg)　作者/來源：Christopher Adams, 2011-10-11　授權：CC BY 2.0（Commons 標示）　複核：needs-review　標示：Christopher Adams / Flickr，CC BY 2.0　備註：Commons 頁面標示；尚未人工複核原始出處與授權

備註：座標為美麗島站（現址）的約略位置，實際集會地點在附近，請使用者決定。ith 來源是 PDF，篇名未能自動確認。

### d-15　解除戒嚴　Martial Law Is Lifted

- 時代：民主化　年份：1987 年 7 月 15 日（時間軸 year=1987）　嚴重度：**normal**
- 地點：台北市中正區總統府　lat/lng：25.0399, 121.512（已檢查在本島海岸多邊形內）

1987 年 7 月 15 日零時起，台灣本島與澎湖解除實施了 38 年的戒嚴令。解嚴後，集會、結社與報紙創辦的限制逐步放寬，也開啟政黨與社會運動的新階段。解嚴令公告後，也有新的法律限制出現，所以民主化是一段持續的過程，不是單一天就完成。

English: Taiwan ended 38 years of martial law on 15 July 1987, opening the way to free assembly, press and political parties.

來源：

- [臺灣地區解嚴令（全國法規資料庫）](https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=A0000016)　`官方`　http 200　verified: content
- [從主宰人民到人民作主／李筱峰（吳三連台灣史料基金會）](https://www.twcenter.org.tw/thematic_series/history_class/tw_window/e02_20010521)　`學術`　http 200　verified: content
- [Martial law in Taiwan（Wikipedia）](https://en.wikipedia.org/wiki/Martial_law_in_Taiwan)　`百科/參考`　http 200　verified: content

照片候選：（僅列候選，未下載；授權複核結果見 docs/photo-license-review.md）

- [台湾解严令.jpg](https://commons.wikimedia.org/wiki/File:%E5%8F%B0%E6%B9%BE%E8%A7%A3%E4%B8%A5%E4%BB%A4.jpg)　作者/來源：Promulgated by President Chiang Ching-kuo, 1987-07-14　授權：Public domain（Commons 標示）　複核：needs-review　備註：政府公告，需確認公有領域依據

備註：座標約略（總統府），未從來源取得。解嚴令適用地區，我寫「本島與澎湖」；金馬到 1992 年才解嚴，請使用者決定是否補充。

### d-16　三月學運（野百合）　The Wild Lily Student Movement

- 時代：民主化　年份：1990 年 3 月 16–22 日（時間軸 year=1990）　嚴重度：**normal**
- 地點：台北市中正區中正紀念堂廣場　lat/lng：25.0344, 121.5217（已檢查在本島海岸多邊形內）

1990 年 3 月，數千名大學生聚集在台北中正紀念堂廣場靜坐，主要訴求包括解散國民大會、廢除臨時條款、召開國是會議，以及提出政經改革時間表。靜坐約一週後，時任總統李登輝接見學生代表並承諾召開國是會議。這場運動常被視為台灣民主化的重要一步。

English: In March 1990 thousands of students rallied at Chiang Kai-shek Memorial Hall in Taipei, demanding democratic reform.

來源：

- [Wild Lily student movement（Wikipedia）](https://en.wikipedia.org/wiki/Wild_Lily_student_movement)　`百科/參考`　http 200　verified: content
- [野百合學運（中文維基百科）](https://zh.wikipedia.org/wiki/%E4%B8%89%E6%9C%88%E5%AD%B8%E9%81%8B)　`百科/參考`　http 200　verified: content
- [中正記念堂の常設展「自由花蕊」（文化部）](https://www.moc.gov.tw/jp/News_Content2.aspx?n=342&s=248046)　`官方`　http 200　verified: content
- [吳三連台灣史料基金會「台灣之窗」：從主宰人民到人民作主（李筱峰；學運→國是會議→資深民代退職）](https://www.twcenter.org.tw/thematic_series/history_class/tw_window/e02_20010521)　`學術`　http 200　verified: content
- [Inter-Asia Cultural Studies 6(4)：My Wild Lily: a self-criticism from a participant in the March 1990 student movement（DOI；站方擋機器人 HTTP 403，內容未讀）](https://doi.org/10.1080/14649370500316927)　`學術`　http 403　verified: unverified

照片候選：無

備註：學術來源較弱（維基百科與文化部展覽新聞），建議補國家文化記憶庫或台史所的文獻。

### d-17　九二一大地震　The 921 (Chi-Chi) Earthquake

- 時代：九二一地震　年份：1999 年 9 月 21 日 01:47（時間軸 year=1999）　嚴重度：**major**
- 地點：南投縣集集鎮附近（震央）　lat/lng：23.85, 120.82（已檢查在本島海岸多邊形內）

1999 年 9 月 21 日凌晨 1 點 47 分，南投集集附近發生規模 7.3（芮氏規模；美國地質調查所等採矩規模 7.7）的地震，沿車籠埔斷層錯動。全台約 2,400 人死亡（估計，常見數字為 2,415 人）、數十人失蹤，上萬人受傷，數萬棟房屋全倒或半倒。這是戰後台灣傷亡最重的災害，也促成了建築、防災與重建制度的許多改變。

English: A magnitude 7.3 (Richter; Mw 7.7 by USGS) earthquake near Jiji, Nantou on 21 September 1999 killed about 2,400 people and became the deadliest disaster in post-war Taiwan.

**想一想：** 房子倒塌時，最先救人的往往是鄰居。我們社區做好準備了嗎？

來源：

- [921地震教育園區簡介（國立自然科學博物館）](https://www.nmns.edu.tw/park_921/about/data/introduction/)　`官方`　http 200　verified: content
- [1999 集集地震災害報告（國家地震工程研究中心 PDF）](https://www.ncree.org/GetFile.ashx?id=10001458)　`學術`　http 200　verified: content
- [1999 Jiji earthquake（Wikipedia）](https://en.wikipedia.org/wiki/1999_Jiji_earthquake)　`百科/參考`　http 200　verified: content

照片候選：（僅列候選，未下載；授權複核結果見 docs/photo-license-review.md）

- [921 pic.jpg](https://commons.wikimedia.org/wiki/File:921_pic.jpg)　作者/來源：陳小愛, 2009-09-21　授權：CC BY 3.0（Commons 標示）　複核：ok　標示：陳小愛 / Wikimedia Commons，CC BY 3.0　備註：Commons 頁面標示；尚未人工複核原始出處與授權
- [Guang Fu 921.JPG](https://commons.wikimedia.org/wiki/File:Guang_Fu_921.JPG)　作者/來源：Hsu.shihhung, 2003-05-03　授權：CC BY 2.0（Commons 標示）　複核：needs-review　標示：Hsu.shihhung / Wikimedia Commons，CC BY 2.0　備註：Commons 頁面標示；尚未人工複核原始出處與授權
- [Destroyed Shihkang Station Platform after 921 Earthquake.jpg](https://commons.wikimedia.org/wiki/File:Destroyed_Shihkang_Station_Platform_after_921_Earthquake.jpg)　作者/來源：SSR2000, 2013-10-10　授權：CC BY-SA 3.0（Commons 標示）　複核：ok　標示：SSR2000 / Wikimedia Commons，CC BY-SA 3.0　備註：Commons 頁面標示；尚未人工複核原始出處與授權

備註：震央座標採中央氣象署公布值 23.85N, 120.82E（此數值見於日文辭典網站 kotobank；氣象署原始頁面尚未確認）。死亡人數以 2,415 人為最常見數字，已寫成約 2,400。

### d-18　車籠埔斷層與地震教育園區　The Chelungpu Fault and the 921 Earthquake Museum

- 時代：九二一地震　年份：1999 年 9 月 21 日起（時間軸 year=1999）　嚴重度：**major**
- 地點：台中市霧峰區 921地震教育園區　lat/lng：24.0423, 120.6996（已檢查在本島海岸多邊形內）

九二一地震時，車籠埔斷層錯動讓台中霧峰光復國中的操場隆起，校舍斷裂。學校原址後來保留成 921 地震教育園區，讓人看見斷層真實的樣子。園區也記錄災後重建的歷程，提醒大家認識地震與防災。

English: The Chelungpu Fault ruptured through a school in Wufeng, Taichung; the site is now the 921 Earthquake Museum of Taiwan.

**想一想：** 把受災的校園保留下來，是紀念、教育，還是揭開傷口？你覺得該怎麼取捨？

來源：

- [921地震教育園區簡介（國立自然科學博物館）](https://www.nmns.edu.tw/park_921/about/data/introduction/)　`官方`　http 200　verified: content
- [1999 Jiji earthquake（Wikipedia）](https://en.wikipedia.org/wiki/1999_Jiji_earthquake)　`百科/參考`　http 200　verified: content
- [國立自然科學博物館 921 地震教育園區：戶外跑道保存介紹（隆起的操場跑道）](https://www.nmns.edu.tw/park_921/about/data/Running-Track/)　`官方`　http 200　verified: content
- [國立自然科學博物館 921 地震教育園區：毀損教室區保存介紹（車籠埔斷層穿過光復國中校區）](https://www.nmns.edu.tw/park_921/about/data/Damaged-Classrooms/)　`官方`　http 200　verified: content

照片候選：（僅列候選，未下載；授權複核結果見 docs/photo-license-review.md）

- [2. 車籠埔斷層保存園區.jpg](https://commons.wikimedia.org/wiki/File:2._%E8%BB%8A%E7%B1%A0%E5%9F%94%E6%96%B7%E5%B1%A4%E4%BF%9D%E5%AD%98%E5%9C%92%E5%8D%80.jpg)　作者/來源：Hugo1986515　授權：CC BY-SA 3.0（Commons 標示）　複核：ok　標示：Hugo1986515 / Wikimedia Commons，CC BY-SA 3.0　備註：Commons 頁面標示；尚未人工複核原始出處與授權

備註：座標取自英文維基百科〈921 Earthquake Museum of Taiwan〉。severity 是否 major 請使用者決定（此點偏教育紀念）。

### d-19　台灣高鐵通車　Taiwan High Speed Rail Opens

- 時代：現代　年份：2007 年 1 月 5 日（時間軸 year=2007）　嚴重度：**normal**
- 地點：高雄市左營區高鐵左營站　lat/lng：22.6874, 120.3074（已檢查在本島海岸多邊形內）

2007 年 1 月 5 日，台灣高鐵板橋至左營先通車，3 月 2 日延伸到台北，營運速度每小時最高約 300 公里。西部走廊從南到北的旅程縮短到不到兩小時，連動了城市之間的通勤、產業與生活。高鐵也是台灣第一個以民間參與方式興建與營運的大型交通建設。

English: Taiwan High Speed Rail opened between Banqiao and Zuoying on 5 January 2007 and reached Taipei on 2 March, cutting the trip from Taipei to Kaohsiung to under two hours.

來源：

- [Taiwan High Speed Rail（Wikipedia）](https://en.wikipedia.org/wiki/Taiwan_High_Speed_Rail)　`百科/參考`　http 200　verified: content
- [國際高速鐵路協會（IHRA）：Overview of Taiwan High Speed Rail（2007 年 1 月有限營運、3 月台北—左營商業營運）](http://www.ihra-hsr.org/en/hsr/_pdf/taiwan_high_speed_rail.pdf)　`百科/參考`　http 200　verified: content
- [Japan Railway & Transport Review 48：High-Speed Railways in Asia（2007/1/5 試營運、2/1 正式營運）](https://www.ejrcf.or.jp/jrtr/jrtr48/pdf/f40_Shi.pdf)　`百科/參考`　http 200　verified: content
- [賓州大學華頓知識庫：Taiwan's High-speed Rail: It's Been a Rapid Learning Curve（2007 年 1 月載客、約 300 km/h、BOT）](https://knowledge.wharton.upenn.edu/article/taiwans-high-speed-rail-its-been-a-rapid-learning-curve/)　`學術`　http 200　verified: content

照片候選：無

備註：座標取自英文維基百科〈Zuoying HSR station〉。官方歷史沿革頁面連結未能確認，只列首頁。

### d-20　莫拉克颱風與八八水災　Typhoon Morakot and the 8/8 Floods

- 時代：現代　年份：2009 年 8 月 7–9 日（時間軸 year=2009）　嚴重度：**major**
- 地點：高雄市甲仙區小林（小林村）　lat/lng：23.1625, 120.6444（已檢查在本島海岸多邊形內）

2009 年 8 月，莫拉克颱風在南部山區短時間帶來超過兩千毫米的雨量，引發大範圍淹水、土石流與堰塞湖。高雄甲仙的小林村在 8 月 9 日清晨被土石掩埋，約 400 至 490 人罹難或失蹤，各來源不同（估計）。全台 677 人死亡、22 人失蹤（國發會）。災後重建與遷村也引發關於山林、原住民族與土地利用的長期討論。

English: Typhoon Morakot brought extreme rain to southern Taiwan in August 2009; a landslide buried Xiaolin Village, and 677 people died and 22 went missing nationwide (NDC).

**想一想：** 當一場雨就能改變整座山，我們與山林之間該怎麼相處？誰最需要被保護？

來源：

- [京都大學防災研究所：小林村崩塌（2009）](https://www.dpri.kyoto-u.ac.jp/SpecialHP/second/detail/index.php?id=5-1-2015016)　`學術`　http 200　verified: content
- [環境殖民到環境難民（元智大學《社會科學期刊》PDF，討論小林村）](https://www.sc.hs.yzu.edu.tw/Uploads/files/SCJ_9-1.pdf)　`學術`　http 200　verified: content
- [Typhoon Morakot（Wikipedia）](https://en.wikipedia.org/wiki/Typhoon_Morakot)　`百科/參考`　http 200　verified: content
- [國家發展委員會：回國報告（引用莫拉克造成 677 人死亡、22 人失蹤）](https://report.ndc.gov.tw/ReportFront/PageSystem/reportFileDownload/C10202957/001)　`官方`　http 200　verified: content

照片候選：（僅列候選，未下載；授權複核結果見 docs/photo-license-review.md）

- [Remains of Xiaolin 31aug09.jpg](https://commons.wikimedia.org/wiki/File:Remains_of_Xiaolin_31aug09.jpg)　作者/來源：VOA Photo/Chen Su, 2009-08-31　授權：Public domain（Commons 標示；美國政府作品）　複核：needs-review　標示：VOA Photo / Chen Su，2009，公有領域（美國政府作品）　備註：Commons 頁面標示；尚未人工複核原始出處與授權
- [Morakot aug 9 2009.jpg](https://commons.wikimedia.org/wiki/File:Morakot_aug_9_2009.jpg)　作者/來源：NASA / MODIS Rapid Response Team, 2009-08-09　授權：Public domain（Commons 標示；NASA）　複核：ok　標示：NASA / MODIS Rapid Response Team, NASA GSFC，2009-08-09，公有領域　備註：Commons 頁面標示；尚未人工複核原始出處與授權

備註：座標取自中文維基百科〈小林村〉。小林村罹難人數常見「四百多至近五百」（官方認定與失蹤統計不同）。

## 需要使用者決定的地方

1. **用語**：「牡丹社事件」「霧社事件」「二二八事件」「白色恐怖」是台灣通行名稱。牡丹社事件在日本稱「台灣出兵／征台之役」。要不要在草稿內加註不同稱呼？
2. **傷亡數字**：二二八（我只寫研究常見範圍 1.8 萬至 2.8 萬，未採單一數字）、霧社事件（只寫日方「一百多位」，未寫賽德克族傷亡）、八八水災（約 680 人上下）、小林村（四百多人）。要不要保留、改成只寫「估計」，或移到來源連結裡？
3. **severity 分級**：d-05（鄭成功攻台）是否算戰爭而列 major；d-18（921 地震教育園區）偏紀念教育，是否 major；d-13 白色恐怖年份取 1950 作為時間軸位置，是否合適。
4. **1935 新竹－台中地震與八八水災**：現在時代分段裡「九二一地震」是獨立時代，所以 1935 地震放在「日治時期」、八八水災放在「現代」。要不要新增一種「天災」標記或改時代名稱？
5. **早期事件座標**：八仙洞、安平、和平島的真實位置在簡化海岸線的外側或離岸，我把它們往島內微調（見各事件備註）。和平島是離岸小島，要不要特別處理？
6. **離島事件**：綠島（白色恐怖）、澎湖、金門（八二三砲戰）等沒有放，因為座標在本島外。要不要新增離島標記？
7. **外部資料**：台灣大百科全書的舊連結已失效；多件事件只有觀光署、博物館或維基百科作為來源（d-01、d-04、d-05、d-09、d-16 較弱）。要由我繼續補中研院台史所、國史館、國家人權博物館等一手或論文來源嗎？
8. **照片**：所有照片候選都來自 Wikimedia Commons。標示「Public domain」的老照片（如二二八、霧社）需要再確認原始出處與在台灣的著作權狀況；CC BY / CC BY-SA 的需要在網站註明作者與授權。d-05（鄭成功）沒有候選。
9. **要不要放的事件**：我沒有放 1895 乙未戰爭、1949 國民政府遷台、1950 年代土地改革、1996 首次總統直選、2014 太陽花運動、2000 年首次政黨輪替、同婚專法等。要加入或換掉哪些？
10. **野百合與解嚴**：解嚴令適用本島與澎湖，金馬到 1992 年才解嚴；要不要補一句？
