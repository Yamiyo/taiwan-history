# names.json 與 inventions.json 來源學術化（P3-10 第二部分）

目標：把維基百科當唯一支撐的資料，補上一個非維基、能支持同一件事的學術或官方來源。維基保留作補充，不刪除。

## 前後比較

| 檔案 | 來源總數（前→後） | 維基來源（前→後） | 維基占比（前→後） | 有非維基來源的筆數（前→後） |
|---|---|---|---|---|
| names.json 名稱演進（13 筆） | 31→53 | 20→20 | 64%→37% | 10→12 / 13 |
| names.json 地名演進（21 筆） | 41→62 | 33→33 | 80%→53% | 7→18 / 21 |
| inventions.json（31 項） | 48→111 | 48→48 | 100%→43% | 0→31 / 31 |
| 合計 | 120→226 | 101→101 | 84%→44% | 17→61 / 65 |

維基連結數：names.json 共 53 個（名稱 20、地名 33），inventions.json 共 48 個，和交辦時的數字一致。

新加的來源都多了 `kind` 欄位（`academic`、`official`、`reference`），發明來源沿用 `scope`（world／taiwan）。舊來源沒有 `kind`，未改動。

## 讀過內容的方式與限制

每個新來源都開啟頁面（或下載 PDF 抽出文字），確認頁面上寫著該筆資料的年份或名稱後才加入；連線失敗、只回網址或搜尋摘要的一律不算。限制：

- 臺灣大百科全書（nrch.culture.tw）、內政部地名資訊服務網、桃園市政府網站、Britannica、academia.edu 在此環境讀不到內容（403、428 或動態頁），所以沒有引用。
- 日文百科 kotobank 轉載平凡社《世界大百科事典》、小學館《日本大百科全書》，標為 `reference`。它是正式出版的百科，但不是一手史料或學術論文。
- 部分來源引用了 Internet Archive 的存檔頁（頁面本身是原機構內容），已在連結中保留原網址。

## 逐筆結果

狀態：「已補」＝核心說法有非維基來源支持；「部分」＝有非維基來源，但資料中的某些說法仍只有維基；「未找到」＝沒有可用的非維基來源。

### 名稱演進（names.json names）

| 項目 | 狀態 | 這次新加的來源（皆已讀） | 備註 |
|---|---|---|---|
| 夷洲 | 部分 | 無 | 未找到以學術/官方網站直接討論『夷洲是否確指臺灣』爭議的可讀頁面（試過 nrch.culture.tw、gn.moi.gov.tw 均為動態頁/無內容；搜尋結果多為維基系或問答站）。 |
| 流求 | 已補 | 無 |  |
| 高砂 | 部分 | [コトバンク／ブリタニカ国際大百科事典 小項目：高山国（日本稱臺灣為「高砂國」，語源可能來自西海岸打狗山）](https://kotobank.jp/word/%E9%AB%98%E5%B1%B1%E5%9B%BD-62111)（reference） | 江戶時代沿用與『高砂族』稱呼原住民在官方/學術頁面中的專門說明未找到（頁面僅提到高砂族一詞）。 |
| 福爾摩沙 | 已補 | [コトバンク／平凡社《世界大百科事典（旧版）》：Formosa（葡萄牙人望見島稱 Ilha Formosa「美麗島」）](https://kotobank.jp/word/formosa-1232359)（reference）<br>[霞山会（日本公益財團）：台湾の英名「Formosa」の公的通用史（葡萄牙船員於16世紀半ば稱 Ilha Formosa）](https://www.kazankai.org/media/cl/a534)（reference） |  |
| 東番 | 未找到 | 無 | 試過：nmtl.gov.tw、nrch.culture.tw（動態頁無內容）、台灣記憶、kotobank、weblio、中日文搜尋〈東番記 陳第 1603〉；非維基且可讀的頁面都沒有找到。只在 sites.google.com 個人筆記與搜尋摘要看到相同說法，不符合來源規範，未採用。 |
| 大員／台員 | 部分 | [台灣光華雜誌（外交部出版）：What Happened in 1624?（荷蘭東印度公司1624年登陸臺灣的『大員』，今臺南安平）](https://www.taiwan-panorama.com/en/Articles/Details?CatId=10&Guid=fc99eb0d-6e9f-4d5b-be6f-6ce22cdfcbce)（official）<br>[Tonio Andrade（哥倫比亞大學出版社 Gutenberg-e）：How Taiwan Became Chinese, Ch.4（Bay of Tayouan 為1610-20年代臺灣首要港口）](https://web.archive.org/web/20071121160327/http:/www.gutenberg-e.org/andrade/andrade04.html)（academic）<br>[コトバンク／平凡社《世界大百科事典（旧版）》：台湾府（『台湾』本指南部平埔部落，設府後成全島稱呼）](https://kotobank.jp/word/%E5%8F%B0%E6%B9%BE%E5%BA%9C-1360156)（reference）<br>[BBC Travel：Tainan, the 400-year-old cradle of Taiwanese culture（新聞/旅遊，供補充）](https://www.bbc.com/travel/article/20240710-tainan-the-400-year-old-cradle-of-taiwanese-culture)（reference） | 『1603年〈東番記〉最早出現大員』、『大武壠族自稱』、『連橫埋冤說（翁佳音認為附會）』三點未在可讀的非維基頁面中找到驗證。 |
| 雞籠／淡水 | 部分 | [Tonio Andrade（Columbia University Press, Gutenberg-e）：How Taiwan Became Chinese, Ch.4 La Isla Hermosa（西班牙1626年在雞籠灣建要塞，隨後在淡水建要塞）](https://web.archive.org/web/20071121160327/http:/www.gutenberg-e.org/andrade/andrade04.html)（academic）<br>[コトバンク／平凡社《世界大百科事典（旧版）》：サン・サルバドル城（1626年西班牙在淡水建聖多明哥城、在基隆建聖薩爾瓦多城）](https://kotobank.jp/word/%E3%81%95%E3%82%93%E3%81%95%E3%82%8B%E3%81%B0%E3%81%A9%E3%82%8B%E5%9F%8E-1326589)（reference） | 『淡水』得名自淡水河、〈東番記〉出現『小淡水』兩點，未在非維基頁面驗證（東番記頁面讀不到）。 |
| 東都明京／東寧 | 部分 | [コトバンク／日本大百科全書・旺文社世界史事典：ゼーランディア城（1661年鄭成功攻陷荷蘭人熱蘭遮城，改稱安平鎮）](https://kotobank.jp/word/%E3%81%9C%E3%83%BC%E3%82%89%E3%82%93%E3%81%A7%E3%81%84%E3%81%82%E5%9F%8E-3157538)（reference）<br>[コトバンク／平凡社《世界大百科事典》：台南（1661年鄭成功占領普羅民遮城，設承天府為首府）](https://kotobank.jp/word/%E5%8F%B0%E5%8D%97-557989)（reference）<br>[日本科學技術振興機構（JST）研究開發戰略中心：科学技術・イノベーション動向報告 台湾編（2016年度版）](https://www.jst.go.jp/crds/report/TW20170428.html)（official） | 『東都明京』『東寧（王國）』名稱本身：試過 kotobank、weblio（維基鏡像，未採用）、EBSCO Research Starters（https://www.ebsco.com/research-starters/history/zheng-chenggong/ 已讀，僅確認1661年鄭成功奪取臺灣，未出現上述名稱）。 |
| 臺灣府 | 部分 | [コトバンク／平凡社《世界大百科事典（旧版）》：台湾府（1683入清版圖，1684年設台湾府隷屬福建省）](https://kotobank.jp/word/%E5%8F%B0%E6%B9%BE%E5%BA%9C-1360156)（reference）<br>[コトバンク／日本大百科全書：台南（1684年清置台湾県，為台灣政治中心200餘年）](https://kotobank.jp/word/%E5%8F%B0%E5%8D%97-557989)（reference） | 『臺灣府存續到1895年』的明確年份未在上述頁面出現（僅『200余年』）。 |
| 福建臺灣省 | 部分 | [コトバンク／ブリタニカ・世界大百科事典：劉銘伝（1885年台灣省新設，劉銘傳任巡撫）](https://kotobank.jp/word/%E5%8A%89%E9%8A%98%E4%BC%9D-149794)（reference）<br>[コトバンク／平凡社《世界大百科事典》：台南（1885年省都遷臺北後，1887年改稱安平縣）](https://kotobank.jp/word/%E5%8F%B0%E5%8D%97-557989)（reference）<br>[コトバンク／日本大百科全書・ブリタニカ：台中（舊稱大墩；1887年設台湾県、1885年省設置時台中成省都）](https://kotobank.jp/word/%E5%8F%B0%E4%B8%AD-557783)（reference） | 『福建臺灣省』一詞與1887年的對應：非維基頁面僅見『1885年建省』說法，未找到『1887年正式稱福建臺灣省』的可讀頁面（試過 weblio=維基鏡像，未採用）。 |
| 臺灣總督府 | 部分 | [アジア歴史資料センター（JACAR・國立公文書館）：描かれた日清戦争「明治28年5月29日 日本軍が台湾北部に上陸」](https://jacar.go.jp/exhibition/jacarbl-fsjwar-j/main/18950529/index.html)（official）<br>[アジア歴史資料センター（JACAR）辞書：台湾総督府（1895年6月台北始政式；1945年10月26日統治機能停止）](https://www.jacar.archives.go.jp/das/term-en/00001842)（official）<br>[アジア歴史資料センター（JACAR）辞書：樺山資紀（1895年任台湾総督）](https://www.jacar.archives.go.jp/das/term/00000486)（official） | 『1920年大規模地方制度與地名改正』：JACAR 有1920年臺灣地方官官制修改的目錄條目（例如 https://www.jacar.archives.go.jp/das/meta-en/A01200180100 ，僅目錄標題頁、無內文），與 nippon.com 文章（https://www.nippon.com/ja/articles/-/6347 ，1920年8月府令47號，12廳改5州2 |
| 臺灣省（戰後） | 部分 | [アジア歴史資料センター（JACAR）特展：第7章 台湾（1945年10月25日台北公會堂陳儀受降）](https://www.jacar.go.jp/exhibition/shusen80/chapter7/)（official）<br>[朝日新聞：台湾人の歴史を取り戻す（1945年10月25日台北公會堂受降照片說明）](https://www.asahi.com/articles/ASTBN2FBZTBNUHBI00KM.html)（reference） | 『各縣市地名陸續改用中文發音與新行政區劃』未在已讀的非維基頁面找到直接說明。 |
| 中華民國（臺灣） | 部分 | 無 | 『教育部自2010年起公文一律用「臺灣」』與『官方文書多用臺、民間常用台』：搜尋只找到個人部落格引用的新聞（不符規範），教育部/行政院公告原文未找到可讀頁面；試過 depart.moe.edu.tw、dict.variants.moe.edu.tw（搜尋結果頁，與此規定無關）。 |

### 地名演進（names.json places）

| 項目 | 狀態 | 這次新加的來源（皆已讀） | 備註 |
|---|---|---|---|
| 打狗 → 高雄 | 已補 | [nippon.com（日本公益財團 Nippon Communications Foundation）：「打狗」から「高雄」へ ――高雄の由来は京都？ 東京？](https://www.nippon.com/ja/articles/-/6347)（reference） |  |
| 艋舺 → 萬華 | 部分 | 無 | 『1920年改稱萬華』『取萬年繁華之意』『凱達格蘭語獨木舟音譯』三點，未在已讀的非維基頁面找到（試過 travel.taipei 全文為 403/僅 meta、台北市文獻與萬華區公所頁面搜尋無結果）。只有 JACAR 目錄條目顯示1920年臺灣地方官官制修正（未列地名）。 |
| 大墩 → 臺中 | 部分 | [コトバンク／日本大百科全書・ブリタニカ：台中（舊稱大墩，1896年改稱台中）](https://kotobank.jp/word/%E5%8F%B0%E4%B8%AD-557783)（reference） | 1887年省城規劃（橋孜圖）與邵友濂移省城於臺北的細節未在非維基頁面找到。 |
| 諸羅（山） → 嘉義 | 部分 | [嘉義市政府文化局（嘉義市立博物館）：Looking Towards Jhuluo](https://museum.chiayi.gov.tw/English/Exhibition/PermanentExhibitionEn/ProspectEn.htm)（official）<br>[コトバンク／山川世界史小辞典・平凡社：林爽文の乱（1786年占領彰化、諸羅(現在の嘉義)）](https://kotobank.jp/word/%E6%9E%97%E7%88%BD%E6%96%87%E3%81%AE%E4%B9%B1-1607736)（reference） | 『1787年（乾隆52年）下詔改諸羅為嘉義、取嘉其忠義』這一核心說法：試過觀光署、kotobank、嘉義市文化局、nrch、gn.moi.gov.tw，已讀的非維基頁面都沒有寫到1787與改名詔令；英文維基系及 Quora 有此說但不符規範。 |
| 雞籠 → 基隆 | 部分 | [コトバンク／平凡社《世界大百科事典》：劉銘伝（基隆―新竹鐵路，印證基隆港航運地位）](https://kotobank.jp/word/%E5%8A%89%E9%8A%98%E4%BC%9D-149794)（reference） | 『1875年設治並同年設臺北府』『字面不雅』『煤礦資源』三點未在已讀非維基頁面找到。 |
| 竹塹 → 新竹 | 部分 | 無 | 『取竹塹的竹加新字』『大甲以北設臺北府』細節與『道卡斯族竹塹社』詞源，未在已讀非維基頁面找到。 |
| 阿猴（阿緱） → 屏東 | 部分 | [nippon.com：「打狗」から「高雄」へ（1920年改名一覽：『阿緱→屏東』）](https://www.nippon.com/ja/articles/-/6347)（reference） | 官方（屏東縣政府/市公所）頁面搜尋未得；屏東書院命名說未在非維基頁面找到。 |
| 葫蘆墩 → 豐原 | 未找到 | 無 | 試過：搜尋〈豐原 葫蘆墩 1920 豐原區公所/台中市政府〉、日文〈豊原 葫蘆墩 大正9年〉，回傳均為維基系（Wikipedia/Wiktionary/Weblio維基鏡像）、個人部落格或新聞；台中市政府觀光網（travel.taichung.gov.tw）只有『大墩文化中心』相冊頁，無豐原由來內容。僅 JACAR/nippon.com 可佐證『1920年臺灣地方制度改正』的整體背景（未列豐原）。 |
| 打貓 → 民雄 | 已補 | [嘉義縣民雄鄉公所：歷史沿革（打貓→民雄）](https://minsyong.cyhg.gov.tw/cp.aspx?n=470)（official） |  |
| 哆囉滿（大魯宛） → 新城 | 部分 | [Taiwan Panorama（外交部發行）：Storehouse of Memories, Xincheng Township, Hualien（舊稱）](https://www.taiwan-panorama.com/en/Articles/Details?Guid=42a7f0be-f8fa-4322-bb3a-c3371cb1e5d4)（reference） | 「新城」起始年份(約1875)、1920改研海、1946復名皆未找到非維基來源。試過：搜尋新城鄉沿革/羅大春/研海（只出維基與日文部落格）、花蓮縣政府網站、新城鄉公所猜測網域。 |
| 臺灣（大員） → 安平 | 已補 | [交通部觀光署：安平古堡（1661年鄭成功改名安平）](https://jp.taiwan.net.tw/m1.aspx?id=147&sNo=0003016)（official）<br>[臺南市政府：歷史沿革（1661年鄭成功設東都、承天府、安平鎮；2010年縣市合併）](https://www.tainan.gov.tw/cp.aspx?n=13291)（official） |  |
| 赤崁（普羅民遮） → 東都明京 | 部分 | [臺南市政府：歷史沿革（1661年鄭成功設東都、承天府、安平鎮；2010年縣市合併）](https://www.tainan.gov.tw/cp.aspx?n=13291)（official）<br>[交通部觀光署：赤崁樓（1661年鄭成功驅荷，以普羅民遮城為首府）](https://jp.taiwan.net.tw/m1.aspx?id=471&sNo=0003119)（official） | 「東都明京」四字未在非維基來源讀到（Weblio為維基轉載，不採用）。 |
| 臺灣府（府城） → 臺南府 | 部分 | [Davidson 1903《The Island of Formosa, Past and Present》p.244-245（Internet Archive全文）](https://archive.org/stream/islandofformosap00davi/islandofformosap00davi_djvu.txt)（academic） | 臺灣大百科全書(nrch.culture.tw)搜尋結果取不到對應條目；沒有找到台灣機構頁面談1887年改名。 |
| 草山 → 陽明山 | 已補 | [臺北市政府觀光傳播局：陽明公園（草山→陽明山，1950年）](https://travel.taipei/ja/media/audio-guide/details/97)（official）<br>[新北市政府：地方沿革（1949年劃設草山管理局）](https://www.ntpc.gov.tw/ch/home.jsp?id=e43920d5ba4fff7f)（official）<br>[交通部觀光署：陽明山國家公園](https://jp.taiwan.net.tw/m1.aspx?id=738&sNo=0003090)（official） |  |
| 臺北縣 → 新北市 | 部分 | [新北市政府：地方沿革（臺北縣1945年設縣；2010年12月25日改制直轄市）](https://www.ntpc.gov.tw/ch/home.jsp?id=e43920d5ba4fff7f)（official） | 「新北」一名的由來（新的臺北市）未在已讀頁面找到。 |
| 臺中縣、臺中市 → 臺中市 | 已補 | [臺中市政府：歷史沿革（2010年12月25日縣市合併升格）](https://www.taichung.gov.tw/8868/9945/10011/676408/post)（official） |  |
| 臺南縣、臺南市 → 臺南市 | 已補 | [臺南市政府：歷史沿革（1661年鄭成功設東都、承天府、安平鎮；2010年縣市合併）](https://www.tainan.gov.tw/cp.aspx?n=13291)（official） |  |
| 高雄縣鳳山市 → 高雄市鳳山區 | 部分 | [高雄市政府：認識高雄（2010年12月25日縣市合併）](https://www.kcg.gov.tw/cp.aspx?n=07880B28C8E3EAEA)（official） | 「鳳山市改稱鳳山區」與「鳳山為縣治」未找到直接的非維基來源。 |
| 高雄縣 → 高雄市（併入） | 已補 | [高雄市政府：認識高雄（高雄縣的演變、1979年小港併入、2010年合併）](https://www.kcg.gov.tw/cp.aspx?n=07880B28C8E3EAEA)（official） |  |
| 桃園縣 → 桃園市 | 未找到 | 無 | 2014年12月25日升格桃園市、1950年設縣均未讀到非維基來源。試過桃園市政府(被擋)、搜尋區公所/統計資料（只出學校校史與日文頁）。 |
| 花蓮港廳 → 花蓮縣 | 未找到 | 無 | 花蓮港廳於1945年改制花蓮縣：試過花蓮縣政府、花蓮市公所、搜尋縣史沿革，只出維基/Weblio與日文部落格，未找到非維基來源。 |

### 發明（inventions.json）

| 項目 | 狀態 | 這次新加的來源（皆已讀） | 備註 |
|---|---|---|---|
| 雕版印刷 | 已補 | [Linda Hall Library：The Diamond Sutra（868 年 5 月 11 日刊印，現存最早有明確日期的完整印刷書）](https://www.lindahall.org/about/news/scientist-of-the-day/the-diamond-sutra/)（academic）<br>[國家文化記憶庫（文化部）：台灣活版印刷興衰產業史（1880 年長老教會帶入活字印刷；1885 年聚珍堂出版《台灣府城教會報》）](https://tcmb.culture.tw/zh-tw/detail?id=550702&indexCode=Culture_Invisible&recOffset=4)（official）<br>[台灣宣教基金會（長老教會刊物 PDF）：巴克禮 1884 年創設聚珍堂，為台灣第一家西式印刷所；1885 年 7 月發行《台灣府城教會報》](https://taiwanmissionfoundation.org/pdf/17%E9%81%87%E6%8C%AB%E6%84%88%E5%A0%85%E5%BC%B7267-272.pdf)（reference） |  |
| 活字印刷 | 部分 | [History of Information（Jeremy Norman）：The Invention of Movable Type in China, circa 1041 to 1048](https://historyofinformation.com/detail.php?id=19)（reference）<br>[Encyclopedia.com（Gale）：Pi Sheng（fl. 1030s–1040s）](https://www.encyclopedia.com/science/encyclopedias-almanacs-transcripts-and-maps/pi-sheng)（reference） | 試過：英文/中文搜尋畢昇、夢溪筆談、Library of Congress/museum；僅得到 reference 等級來源。 |
| 造紙術 | 已補 | [Robert C. Williams Museum of Papermaking（Georgia Tech）：The Birth of Papermaking](https://paper.gatech.edu/early-papermaking)（academic） |  |
| 火藥 | 已補 | [Needham & Yates, Science and Civilisation in China vol.5 pt.6 Military Technology: Missiles and Sieges（Cambridge Univ. Press 1994；archive.org 掃描全文）](https://archive.org/download/science-and-civilisation-in-china-volume-5-chemistry-and-chemical-technology-par_20210927_1445/Science%20and%20Civilisation%20in%20China%20Volume%205,%20Chemistry%20and%20Chemical%20Technology%20Part%206,%20Military%20Technology%20Missiles%20and%20Sieges%20by%20Joseph%20Needham,%20Robin%20D.%20S.%20Yates%20(z-lib.org)_text.pdf)（academic） |  |
| 指南針（羅盤） | 已補 | [IEEE Spectrum（IEEE The Institute）：History Lesson: The Magnetic Compass](https://spectrum.ieee.org/history-lesson-the-magnetic-compass)（academic）<br>[Needham & Yates（Cambridge UP）：vol.5 pt.6 中對《武經總要》成書年代](https://archive.org/download/science-and-civilisation-in-china-volume-5-chemistry-and-chemical-technology-par_20210927_1445/Science%20and%20Civilisation%20in%20China%20Volume%205,%20Chemistry%20and%20Chemical%20Technology%20Part%206,%20Military%20Technology%20Missiles%20and%20Sieges%20by%20Joseph%20Needham,%20Robin%20D.%20S.%20Yates%20(z-lib.org)_text.pdf)（academic） |  |
| 遠洋帆船（卡拉維爾） | 已補 | [The Mariners' Museum：Ages of Exploration — Caravel](https://exploration.marinersmuseum.org/watercraft/caravel/)（academic） |  |
| 望遠鏡 | 部分 | [Rice University Galileo Project：Hans Lipperhey](https://web.archive.org/web/2023/http://galileo.rice.edu/sci/lipperhey.html)（academic） | 伽利略 1609 年改良用於天文：未找到可讀的非維基來源。 |
| 牛痘疫苗 | 已補 | [U.S. National Library of Medicine：Smallpox — Vaccination](https://www.nlm.nih.gov/exhibition/smallpox/sp_vaccination.html)（official）<br>[Harvard Countway Library：To Slay the Devouring Monster — Edward Jenner](https://collections.countway.harvard.edu/onview/exhibits/show/to-slay-the-devouring-monster/edward-jenner)（academic） |  |
| 蒸汽機 | 部分 | [Science Museum（倫敦）部落格：In Pursuit Of Power（機械工程策展人 Ben Russell）](https://blog.sciencemuseum.org.uk/a-new-age/)（academic）<br>[BBC Devon History：Newcomen's steam revolution](https://www.bbc.co.uk/devon/content/articles/2008/01/30/thomas_newcomen_feature.shtml)（reference） | 瓦特 1769 年改良：未讀到來源（不在本次核對範圍的最小說法內）。 |
| 蒸汽火車（鐵路） | 已補 | [National Railway Museum（Science Museum Group）部落格：2025 Celebrating 200 Years of the Stockton & Darlington Railway](https://blog.railwaymuseum.org.uk/2025-celebrating-200-years-of-the-stockton-darlington-railway/)（academic）<br>[交通部臺灣鐵路管理局：臺北車站出版品（Taipei Station，PDF）](https://tip.railway.gov.tw/tra-tip-web/tip/file/ef87452a-34df-4808-97c0-c74b05b969a6)（official） |  |
| 蒸汽輪船 | 部分 | [Friends of Clermont（紐約州 Clermont 歷史園區友會，web.archive 存檔）：Livingston-Fulton Steamboat 1807–2007](https://web.archive.org/web/20080611080535/http:/www.friendsofclermont.org/steamboat/history.html)（reference） | 未找到可讀的學術/官方頁面直接寫『第一艘商業上成功的蒸汽船』；現有為 reference 等級，且 Clermont 船名未在已讀頁面中確認。 |
| 電報 | 已補 | [Library of Congress：Samuel F. B. Morse Papers — Invention of the Telegraph](https://www.loc.gov/collections/samuel-morse-papers/articles-and-essays/invention-of-the-telegraph/)（official）<br>[哥倫比亞大學商學院 CITI：Noam 編《Telecommunications in the Pacific Basin》Taiwan 章（Tseng & Mao）](https://business.columbia.edu/sites/default/files-efs/imce-uploads/CITI/Articles/Taiwan.pdf)（academic） |  |
| 照相術 | 已補 | [Library of Congress：The Daguerreotype Medium](https://www.loc.gov/static/collections/daguerreotypes/articles-and-essays/the-daguerreotype-medium/)（official）<br>[Nature World Library of Science：Science Photography Spotlight](https://www.nature.com/wls/spotlight/science-photography-10285104)（academic）<br>[Taipei Times：Rediscovering the heritage photographed in 1871](https://www.taipeitimes.com/News/feat/archives/2020/07/10/2003739669)（reference） |  |
| 電話 | 已補 | [Library of Congress Research Guides：Invention of the Telephone — Topics in Chronicling America](https://guides.loc.gov/chronicling-america-telephone-invention)（official）<br>[Google Patents：US174465A Improvement in telegraphy（Bell，美國專利 174,465 原文）](https://patents.google.com/patent/US174465A/en)（reference） |  |
| 電燈 | 部分 | [U.S. National Park Service, Thomas Edison NHP：The Electric Light System](https://home.nps.gov/edis/learn/kidsyouth/the-electric-light-system-phonograph-motion-pictures.htm)（official）<br>[Open-access 期刊 MOJ Civil Engineering：Neiwan hydro powerhouse（A conceptual reconstruction study）](https://medcraveonline.com/MOJCE/MOJCE-05-00144.pdf)（academic） | 斯萬（Swan）同期獨立研發、興市公司『約 1888 年、蒸汽發電機、僅維持月餘』細節：未讀到非維基來源（期刊只確認 1888 年與劉銘傳創辦電力公司）。 |
| 公用發電廠 | 部分 | [ETHW（IEEE）：Pearl Street Station](https://ethw.org/Pearl_Street_Station)（academic）<br>[IEEE Power & Energy Magazine：History（Pearl Street 站）](https://magazine.ieee-pes.org/marchapril-2013/history-7/)（academic）<br>[Open-access 期刊 MOJ Civil Engineering：Neiwan hydro powerhouse](https://medcraveonline.com/MOJCE/MOJCE-05-00144.pdf)（academic）<br>[期刊 J. Cultural Heritage / Architecture & Urbanism：Historical development and heritage significance of hydropower plants in Taiwan（Tkáč & Deng）](https://www.accscience.com/journal/JCAU/articles/online_first/5639)（academic） | 月份細節未證實。 |
| 汽車 | 已補 | [UNESCO Memory of the World：Patent DRP 37435 "Vehicle with gas engine operation" submitted by Carl Benz, 1886（世界記憶名錄）](https://www.unesco.org/en/memory-world/patent-drp-37435-vehicle-gas-engine-operation-submitted-carl-benz-1886)（official）<br>[Mercedes-Benz Group：Pioneering spirit in the DNA since 1886](https://group.mercedes-benz.com/company/tradition/company-history/pioneering-spirit-in-the-dna.html)（official） |  |
| 地下鐵 | 已補 | [TfL（倫敦交通局）：Tube 160 Heritage Leaflet（FOI 公開 PDF）](https://foi.tfl.gov.uk/FOI-0773-2324/TUBE160%20Heritage%20Leaflet.pdf)（official）<br>[臺北市政府捷運工程局：本局29週年局慶暨工程回顧展（《捷運工程》公報 PDF）](https://www-ws.gov.taipei/001/Upload/388/relfile/19519/3247144/f892239b-2907-4443-bdc6-e22b4e349940.pdf)（official） |  |
| 飛機 | 部分 | [美國國家航空太空博物館（Smithsonian NASM）：The Wright Brothers Made History at Kitty Hawk](https://airandspace.si.edu/stories/editorial/wright-brothers-made-history-kitty-hawk)（academic） | Taiwan 1914 年野島銀藏首飛：以中日文關鍵字搜尋（民航局、臺灣大百科、國史館），找不到可讀的非維基官方/學術頁面。 |
| 無線電廣播 | 部分 | [IEEE ETHW：Milestones: Westinghouse Radio Station KDKA, 1920](https://ethw.org/Milestones:Westinghouse_Radio_Station_KDKA,_1920)（academic）<br>[日本ラジオ博物館：台湾の放送とラジオ](https://www.japanradiomuseum.com/taiwanradio)（reference） | Taiwan 側的官方/學術來源（臺灣大百科、國圖臺灣記憶、國史館）：搜尋結果多為維基鏡像，未找到可讀頁面。 |
| 電影 | 部分 | [英國國家科學與媒體博物館（National Science and Media Museum）：The Lumière brothers: pioneers of cinema and photography](https://blog.scienceandmediamuseum.org.uk/the-lumiere-brothers-pioneers-of-cinema-and-colour-photography/)（academic）<br>[BFI Sight & Sound：In the beginning: cinema's murky origin story](https://www.bfi.org.uk/sight-and-sound/features/origins-cinema-early-inventors-pioneers)（academic）<br>[UC Berkeley Cinemaspace（Internet Archive 存檔）：Taiwanese Cinema – From the Beginning to the New Cinema](https://web.archive.org/web/20080705014230/http:/cinemaspace.berkeley.edu/Papers/CityOfSadness/behind2.html)（academic） | 1898 年首映的非維基來源：找不到。 |
| 電視 | 已補 | [IEEE ETHW：Milestones: First Public Demonstration of Television, 1926](https://ethw.org/Milestones:First_Public_Demonstration_of_Television,_1926)（academic）<br>[英國國家科學與媒體博物館：History of British television: Timeline, 1926–2017](https://blog.scienceandmediamuseum.org.uk/history-of-british-television-timeline/)（academic）<br>[University of North Texas（碩士論文，Li）：Television in Taiwan（Taiwan Television 發展史）](https://digital.library.unt.edu/ark:/67531/metadc504297/m2/1/high_res_d/1002775698-Li.pdf)（academic） |  |
| 盤尼西林（抗生素） | 已補 | [英國科學博物館（Science Museum）：How was penicillin developed?](https://www.sciencemuseum.org.uk/objects-and-stories/how-was-penicillin-developed)（academic） |  |
| 原子彈 | 已補 | [美國國家公園署（NPS）：Trinity Site, NM](https://www.nps.gov/places/000/trinity-site.htm)（official）<br>[美國能源部（DOE）：Trinity Site – World's First Nuclear Explosion](https://www.energy.gov/lm/trinity-site-worlds-first-nuclear-explosion)（official）<br>[NPS Manhattan Project NHP：Atomic Bomb Survivors](https://www.nps.gov/mapr/learn/historyculture/atomic-bomb-survivors.htm)（official） |  |
| 電晶體 | 已補 | [IEEE ETHW：Bell Demonstrates Transistor](https://ethw.org/Bell_Demonstrates_Transistor)（academic）<br>[IEEE Electron Devices Society：75th Anniversary of the Transistor](https://eds.ieee.org/about-eds/75th-anniversary-of-the-transistor)（academic） |  |
| 積體電路 | 已補 | [IEEE ETHW：Milestones: First Semiconductor Integrated Circuit (IC), 1958](https://ethw.org/Milestones:First_Semiconductor_Integrated_Circuit_(IC),_1958)（academic）<br>[德國專利商標局（DPMA）：Jack Kilby & Integrated Circuit](https://www.dpma.de/en/explore/milestones/computer-pioneers/jack-kilby-integrated-circuit)（official） |  |
| 人造衛星 | 部分 | [NASA：The Dawn of the Space Age](https://www.nasa.gov/history/dawn-of-the-space-age/)（official）<br>[NASA NSSDC：SPACEWARN Bulletin 543](https://nssdc.gsfc.nasa.gov/spacewarn/spx543.html)（official） | 國家太空中心（NSPO）官方福衛一號頁面：未找到可讀網址。 |
| 電子電腦 | 已補 | [賓州大學工程學院（Penn Engineering）：ENIAC](https://www.engineering.upenn.edu/about/history-heritage/eniac/)（academic） |  |
| 網際網路 | 部分 | [IEEE ETHW：Milestones: Birthplace of the Internet, 1969](https://ethw.org/Milestones:Birthplace_of_the_Internet,_1969)（academic）<br>[SRI International：ARPANET](https://www.sri.com/hoi/arpanet/)（academic）<br>[教育部電子計算機中心簡報（stp.nstc.gov.tw）：TANet](https://stp.nstc.gov.tw/File/147E4B7B86FCA02F)（official）<br>[APNIC：Internet in Taiwan（APSTER 第 19 期）](https://www.apnic.net/archive/apster-newsletter/issue-19.pdf)（academic） | 1991/12/3 美國專線的非維基來源：找不到。 |
| 手機 | 部分 | [IEEE ETHW：Handheld Wireless Telephone](https://ethw.org/Handheld_Wireless_Telephone)（academic） | Taiwan 1989 年電信總局引進第一代類比行動電話：搜尋中華電信、電信總局、臺灣大百科等，只找到維基與 logos-world.net（非可靠來源）；NCC/APEC/哥倫比亞大學 PDF 讀過但未出現 1989 行動電話字句。 |
| 高速鐵路 | 已補 | [IEEE ETHW：Milestones: Tokaido Shinkansen (Bullet Train), 1964](https://ethw.org/Milestones:Tokaido_Shinkansen_(Bullet_Train),_1964)（academic）<br>[東日本鐵道文化財團 JRTR 48：High-Speed Railways in Asia](https://www.ejrcf.or.jp/jrtr/jrtr48/pdf/f40_Shi.pdf)（academic）<br>[交通部觀光署（日文站）：台湾高鉄の旅](https://jp.taiwan.net.tw/m1.aspx?sNo=0015500)（official） |  |

## 來源與資料有出入（已依決定修改）

下面 24 項出入已依使用者的決定處理。原則：只寫讀過的來源支持的說法；來源不一致就寫「兩說」或「沒有定論」；不加來源沒寫的新事實。編號沿用原清單。

| # | 項目 | 處理 | 改了什麼 |
|---|---|---|---|
| 1 | 福爾摩沙 | 已改 | 名稱演進的說明改成「命名年份有 1542 與 1544 兩說」。事件資料（`events.json`、`events.draft.json` 各 1 筆）的 year 與 year_label 不動，摘要加一句「命名的年份有 1542 與 1544 兩說。」 |
| 2 | 福建臺灣省 | 不改 | |
| 3 | 福建臺灣省 | 不改 | |
| 4 | 臺灣總督府 | 已改 | 保留「5 月設置」，加「6 月在臺北舉行始政式」（JACAR 年表頁） |
| 5 | 臺灣省（戰後） | 已改 | 改成「10 月 25 日在臺北受降，總督府的統治自 10 月 26 日起停止」 |
| 6 | 打狗 → 高雄 | 已改 | 改成「日語讀音相近的『高雄』（Takao）；改名沒有留下官方理由，常見的『取自京都地名』說法沒有定論」 |
| 7 | 大墩 → 臺中 | 不改 | |
| 8 | 諸羅 → 嘉義 | 已改 | 拿掉「被圍約十個月」與「嘉其忠義」（沒有讀到來源支持），改成「諸羅城被圍，居民協助守城，清廷因此改名嘉義」 |
| 9 | 阿猴 → 屏東 | 已改 | 改成「名稱由來沒有定論；常見說法是在半屏山的東邊，另有一說與清代的屏東書院有關」 |
| 10、11 | 大員 → 安平 | 已改 | 改成「把熱蘭遮城所在的大員一帶改稱安平鎮（1661 或 1662 年，各資料寫法不同）」；year_label 同步改為「1661年（或1662年，各資料寫法不同）」，year 欄位仍為 1661；拿掉「一鯤鯓」 |
| 12 | 赤崁 → 東都明京 | 已改 | 改成「鄭成功以臺灣為東都，在赤崁（普羅民遮城）設承天府」；「改名後」欄位由「東都明京」改為「承天府」；「東都明京」沒有非維基來源，從這筆拿掉；後文改為「鄭經將東都改稱東寧」（臺南市政府歷史沿革頁有寫）。名稱演進裡的「東都明京／東寧」那筆這次沒有動 |
| 13 | 高雄縣 | 已改 | 保留 1945，加「1950 年行政區域調整後，才成為後來的高雄縣範圍」 |
| 14 | 雕版印刷（到台灣） | 已改 | 改成「1880 年英國長老教會把活字印刷帶到台南（一說是馬雅各捐贈印刷機），1884 年巴克禮設立聚珍堂」，保留 1885 年出版教會報；到台灣年份仍為 1884 |
| 15 | 火藥 | 已改 | 改成「唐代（約 9 世紀）煉丹家已在試驗類似的混合物；已知最早的配方見於 1044 年《武經總要》；約 10 世紀初用於戰爭」 |
| 16 | 指南針 | 已改 | 改成「1044 年前後的宋代書記載用於陸上辨向的磁性裝置，1088 年沈括描述磁針，之後才用於航海」 |
| 17 | 電報 | 已改 | 路線改為台南到高雄，「中國第一條」改為「中國人自建的第一套電報系統」；加「1886 年起劉銘傳鋪設海底電纜與連接基隆、淡水、台南、高雄的電報線」；保留丁日昌與 1877 年 |
| 18 | 電燈 | 不改 | |
| 19 | 無線電廣播 | 已改 | 加「1925 年 6 月曾有放送試驗」，保留 1928 年 JFAK |
| 20 | 電影 | 已改 | 改成「常見說法是 1901 年電影傳到台灣放映；也有資料寫 1898 年已有放映」；到台灣年份由 1898 改為 1901。時間軸與列表畫面只讀這個年份算差距，測試不依賴它，沒有其他連動。說明中沒有寫「高松豐次郎」：這個名字只在未讀全文的搜尋摘要出現，沒有讀到的來源支持 |
| 21 | 電視 | 已改 | 改成「1962 年 2 月教育電視實驗台開始試播；同年 10 月台視開播，是台灣第一家商業電視台」 |
| 22 | 人造衛星 | 已改 | 「自製」改為「與美方合作研製」，註明當時名稱是「中華衛星一號」 |
| 23 | 網際網路 | 已改 | 改成「1990 年 7 月開始建置 TANet；1991 年 12 月以專線連到美國，台灣正式連上網際網路（更早在 1987 年已有經日本轉接的國際學術網路）」。「1991 年 12 月專線」目前仍只有維基來源，到台灣年份維持 1991 |
| 24 | 高速鐵路 | 不改 | |

## 還沒找到

沒有任何非維基來源（資料仍只靠維基）：

- 東番（名稱）：試過：nmtl.gov.tw、nrch.culture.tw（動態頁無內容）、台灣記憶、kotobank、weblio、中日文搜尋〈東番記 陳第 1603〉；非維基且可讀的頁面都沒有找到。只在 sites.google.com 個人筆記與搜尋摘要看到相同說法，不符合來源規範，未採用。
- 葫蘆墩 → 豐原（地名）：試過：搜尋〈豐原 葫蘆墩 1920 豐原區公所/台中市政府〉、日文〈豊原 葫蘆墩 大正9年〉，回傳均為維基系（Wikipedia/Wiktionary/Weblio維基鏡像）、個人部落格或新聞；台中市政府觀光網（travel.taichung.gov.tw）只有『大墩文化中心』相冊頁，無豐原由來內容。僅 JACAR/nippon.com 可佐證『1920年臺灣地方制度改正』的整體背景（未列豐原）。
- 桃園縣 → 桃園市（地名）：2014年12月25日升格桃園市、1950年設縣均未讀到非維基來源。試過桃園市政府(被擋)、搜尋區公所/統計資料（只出學校校史與日文頁）。
- 花蓮港廳 → 花蓮縣（地名）：花蓮港廳於1945年改制花蓮縣：試過花蓮縣政府、花蓮市公所、搜尋縣史沿革，只出維基/Weblio與日文部落格，未找到非維基來源。

有非維基來源，但核心說法仍只有維基支持（「部分」）：

- 夷洲（名稱）：未找到以學術/官方網站直接討論『夷洲是否確指臺灣』爭議的可讀頁面（試過 nrch.culture.tw、gn.moi.gov.tw 均為動態頁/無內容；搜尋結果多為維基系或問答站）。
- 高砂（名稱）：江戶時代沿用與『高砂族』稱呼原住民在官方/學術頁面中的專門說明未找到（頁面僅提到高砂族一詞）。
- 大員／台員（名稱）：『1603年〈東番記〉最早出現大員』、『大武壠族自稱』、『連橫埋冤說（翁佳音認為附會）』三點未在可讀的非維基頁面中找到驗證。
- 雞籠／淡水（名稱）：『淡水』得名自淡水河、〈東番記〉出現『小淡水』兩點，未在非維基頁面驗證（東番記頁面讀不到）。
- 東都明京／東寧（名稱）：『東都明京』『東寧（王國）』名稱本身：試過 kotobank、weblio（維基鏡像，未採用）、EBSCO Research Starters（https://www.ebsco.com/research-starters/history/zheng-chenggong/ 已讀，僅確認1661年鄭成功奪取臺灣，未出現上述名稱）。
- 臺灣府（名稱）：『臺灣府存續到1895年』的明確年份未在上述頁面出現（僅『200余年』）。
- 福建臺灣省（名稱）：『福建臺灣省』一詞與1887年的對應：非維基頁面僅見『1885年建省』說法，未找到『1887年正式稱福建臺灣省』的可讀頁面（試過 weblio=維基鏡像，未採用）。
- 臺灣總督府（名稱）：『1920年大規模地方制度與地名改正』：JACAR 有1920年臺灣地方官官制修改的目錄條目（例如 https://www.jacar.archives.go.jp/das/meta-en/A01200180100 ，僅目錄標題頁、無內文），與 nippon.com 文章（https://www.nippon.com/ja/articles/-/6347 ，1920年8月府令47號，12廳改5州2
- 臺灣省（戰後）（名稱）：『各縣市地名陸續改用中文發音與新行政區劃』未在已讀的非維基頁面找到直接說明。
- 中華民國（臺灣）（名稱）：『教育部自2010年起公文一律用「臺灣」』與『官方文書多用臺、民間常用台』：搜尋只找到個人部落格引用的新聞（不符規範），教育部/行政院公告原文未找到可讀頁面；試過 depart.moe.edu.tw、dict.variants.moe.edu.tw（搜尋結果頁，與此規定無關）。
- 艋舺 → 萬華（地名）：『1920年改稱萬華』『取萬年繁華之意』『凱達格蘭語獨木舟音譯』三點，未在已讀的非維基頁面找到（試過 travel.taipei 全文為 403/僅 meta、台北市文獻與萬華區公所頁面搜尋無結果）。只有 JACAR 目錄條目顯示1920年臺灣地方官官制修正（未列地名）。
- 大墩 → 臺中（地名）：1887年省城規劃（橋孜圖）與邵友濂移省城於臺北的細節未在非維基頁面找到。
- 諸羅（山） → 嘉義（地名）：『1787年（乾隆52年）下詔改諸羅為嘉義、取嘉其忠義』這一核心說法：試過觀光署、kotobank、嘉義市文化局、nrch、gn.moi.gov.tw，已讀的非維基頁面都沒有寫到1787與改名詔令；英文維基系及 Quora 有此說但不符規範。
- 雞籠 → 基隆（地名）：『1875年設治並同年設臺北府』『字面不雅』『煤礦資源』三點未在已讀非維基頁面找到。
- 竹塹 → 新竹（地名）：『取竹塹的竹加新字』『大甲以北設臺北府』細節與『道卡斯族竹塹社』詞源，未在已讀非維基頁面找到。
- 阿猴（阿緱） → 屏東（地名）：官方（屏東縣政府/市公所）頁面搜尋未得；屏東書院命名說未在非維基頁面找到。
- 哆囉滿（大魯宛） → 新城（地名）：「新城」起始年份(約1875)、1920改研海、1946復名皆未找到非維基來源。試過：搜尋新城鄉沿革/羅大春/研海（只出維基與日文部落格）、花蓮縣政府網站、新城鄉公所猜測網域。
- 赤崁（普羅民遮） → 東都明京（地名）：「東都明京」四字未在非維基來源讀到（Weblio為維基轉載，不採用）。
- 臺灣府（府城） → 臺南府（地名）：臺灣大百科全書(nrch.culture.tw)搜尋結果取不到對應條目；沒有找到台灣機構頁面談1887年改名。
- 臺北縣 → 新北市（地名）：「新北」一名的由來（新的臺北市）未在已讀頁面找到。
- 高雄縣鳳山市 → 高雄市鳳山區（地名）：「鳳山市改稱鳳山區」與「鳳山為縣治」未找到直接的非維基來源。
- 活字印刷（發明）：試過：英文/中文搜尋畢昇、夢溪筆談、Library of Congress/museum；僅得到 reference 等級來源。
- 望遠鏡（發明）：伽利略 1609 年改良用於天文：未找到可讀的非維基來源。
- 蒸汽機（發明）：瓦特 1769 年改良：未讀到來源（不在本次核對範圍的最小說法內）。
- 蒸汽輪船（發明）：未找到可讀的學術/官方頁面直接寫『第一艘商業上成功的蒸汽船』；現有為 reference 等級，且 Clermont 船名未在已讀頁面中確認。
- 電燈（發明）：斯萬（Swan）同期獨立研發、興市公司『約 1888 年、蒸汽發電機、僅維持月餘』細節：未讀到非維基來源（期刊只確認 1888 年與劉銘傳創辦電力公司）。
- 公用發電廠（發明）：月份細節未證實。
- 飛機（發明）：Taiwan 1914 年野島銀藏首飛：以中日文關鍵字搜尋（民航局、臺灣大百科、國史館），找不到可讀的非維基官方/學術頁面。
- 無線電廣播（發明）：Taiwan 側的官方/學術來源（臺灣大百科、國圖臺灣記憶、國史館）：搜尋結果多為維基鏡像，未找到可讀頁面。
- 電影（發明）：1898 年首映的非維基來源：找不到。
- 人造衛星（發明）：國家太空中心（NSPO）官方福衛一號頁面：未找到可讀網址。
- 網際網路（發明）：1991/12/3 美國專線的非維基來源：找不到。
- 手機（發明）：Taiwan 1989 年電信總局引進第一代類比行動電話：搜尋中華電信、電信總局、臺灣大百科等，只找到維基與 logos-world.net（非可靠來源）；NCC/APEC/哥倫比亞大學 PDF 讀過但未出現 1989 行動電話字句。

有非維基來源，但全部只是 `reference` 等級（百科轉載或新聞，沒有官方或學術頁面）：

- 夷洲（名稱）
- 流求（名稱）
- 高砂（名稱）
- 福爾摩沙（名稱）
- 臺灣府（名稱）
- 福建臺灣省（名稱）
- 中華民國（臺灣）（名稱）
- 打狗 → 高雄（地名）
- 艋舺 → 萬華（地名）
- 大墩 → 臺中（地名）
- 雞籠 → 基隆（地名）
- 竹塹 → 新竹（地名）
- 阿猴（阿緱） → 屏東（地名）
- 哆囉滿（大魯宛） → 新城（地名）
- 活字印刷（發明）
- 蒸汽輪船（發明）

## 數字

- 有補上新來源的筆數：56 / 65
- 狀態：已補 28、部分 33、未找到 4
- 有出入的筆數：22（共 24 項出入）

## 補充：名稱演進「東都／東寧」與地名兩筆對齊

名稱演進裡原名「東都明京／東寧」的那筆，name 改為「東都／東寧」；說明改為「以台灣為『東都』（一說『東都明京』），在赤崁（普羅民遮城）設承天府與天興、萬年二縣；熱蘭遮城所在的大員一帶改稱安平鎮；之後鄭經改稱『東寧』」。天興、萬年二縣的名稱，臺南市政府歷史沿革頁有寫。兩筆維基來源標題裡的「東都明京」維持原樣（那是維基頁的說法）。
