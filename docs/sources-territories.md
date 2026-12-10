# territories.json 來源學術化（P3-10 第三部分）

目標：`territories.json` 裡只靠維基百科支撐的行政區，補上至少一個非維基、能支持名稱、設置與廢止年份的來源。維基保留作補充，沒有刪除。資料內容與 geometry 沒有因為來源而修改。

## 前後比較

| 項目 | 前 | 後 |
|---|---|---|
| 行政區總數 | 149 | 149 |
| 只有維基來源的筆數 | 115 | 27 |
| 至少有一個非維基來源的筆數 | 34 | 122 |
| 維基連結數 | 204 | 204（沒有刪） |
| 來源連結總數 | 238 | 417（新增 179，其中 8 條是離島歸屬） |
| 維基占比（維基連結／全部連結） | 86% | 49% |

說明：「只有維基」把下面小琉球、龜山島歸屬用的觀光署與風景管理處頁面排除不算，因為它們只證明島的歸屬，不證明該縣的設置年份。

新增來源的 `strength` 欄位依性質標示：政府機關與檔案館為 `official`，學術論文與學術出版社為 `academic`，百科與新聞為 `reference`。舊來源沒有改動。

## 讀過內容的方式與限制

- 每個新來源都實際打開頁面（或下載 PDF 抽出文字），確認頁面上寫著該年份或名稱才加入。每筆「讀到的原句」列在下面。
- 另外抽查 17 個來源（重新下載頁面，用關鍵字比對是否真的出現）：故宮《築城風雲》展第 4、5 頁、日本國立公文書館 4 頁（1897 年六縣三廳、1898 年、1901 年恆春廳、1926 年澎湖廳）、nippon.com、基隆市政府英文網、高雄市政府文獻頁、觀光署澎湖頁、Taipei Times 社論、J-STAGE 論文、臺灣資料庫，以及 kotobank 的彰化、嘉義、宜蘭、台灣府。17 個都找得到對應字句。
- 限制一：日本國立公文書館與 JACAR 只讀到目錄與理由書的文字，沒有讀到各縣廳轄區條文，所以日治部分只能證明「某年設了哪些縣廳」，不能證明轄區組成。
- 限制二：臺灣大百科全書、國史館臺灣文獻館、多數縣市政府沿革頁在這個環境讀不到內容（動態頁、403 或 PDF 無法解析），所以戰後縣市有不少筆仍只有維基。
- 限制三：kotobank 轉載的平凡社、小學館百科標 `reference`。它是正式出版的百科，但不是一手史料。
- 限制四：「新北市統計年報」「桃園市行政組織」等 PDF 太長，只抽取相關段落。


## 鄭氏與清代：新增來源（皆已讀）

| 來源 | 強度 | 支持的行政區 | 讀到的內容 |
|---|---|---|---|
| [Tonio Andrade《How Taiwan Became Chinese》第4章（Gutenberg-e／哥倫比亞大學出版社）：西班牙1626年在雞籠建要塞、荷蘭1624年在大員設據點（支持西班牙與荷蘭的起年）](https://web.archive.org/web/2022/http://www.gutenberg-e.org/andrade/andrade04.html) | academic | spanish-formosa-north、dutch-formosa-south | spanish-formosa-north: "established a fortress in the Bay of Jilong (雞籠) in northern Taiwan in 1626" ｜ dutch-formosa-south: "In 1624, when t |
| [Tonio Andrade《How Taiwan Became Chinese》第5章：1642年荷蘭攻雞籠，西班牙要塞陷落、西班牙人退出（支持西班牙止年）](https://web.archive.org/web/2022/http://www.gutenberg-e.org/andrade/andrade05.html) | academic | spanish-formosa-north、dutch-formosa-south | spanish-formosa-north: "early August 1642, a sampan landed in front of the Spanish fort"; "the Dutch captured the redoubt the Spanish were l |
| [Tonio Andrade《How Taiwan Became Chinese》第10章：1662年1月起鄭成功攻熱蘭遮城、荷蘭投降（支持荷蘭止年1662）](https://web.archive.org/web/2022/http://www.gutenberg-e.org/andrade/andrade10.html) | academic | dutch-formosa-south | "In January 1662, his men began preparing batteries"; "the governor and the Council of Formosa ... ready to surrender"; "Chenggong raised hi |
| [David K. Jordan（UC San Diego）：Administrative Officers of Taiwan Province in the Qing Dynasty（1894年前後臺北府、臺灣府、臺南府、臺東直隸州下轄各縣廳名稱，僅支持名稱不含年份）](https://pages.ucsd.edu/~dkjordan/tw/TaiwanChingGovtOrg.html) | academic | qing-taipei-fu-1887、qing-taiwan-fu-1887、qing-tainan-fu、qing-taitung-zhou、qing-tamsui-xian、qing-hsinchu-xian 等 13 筆 | "Táiběi Zhīfǔ 台北府" 下列 基隆/宜蘭/新竹/淡水；"Táiwān Zhīfǔ 台湾知府" 下列 埔里社廳/苗栗/雲林/彰化/臺灣縣；"Táinán Zhīfǔ 台南知府" 下列 澎湖廳/恆春/嘉義/安平/鳳山；"Táidōng Zhílì Zhōu 台东直隶州" |
| [國立故宮博物院《築城風雲：清代文獻與圖像中的臺灣諸城》（日文版第3頁）：清代前期臺灣府、鳳山縣、諸羅縣、彰化縣、淡水廳五大據點陸續設立](https://theme.npm.edu.tw/NPMwalls113/ja/page-3) | official | qing-taiwan-county、qing-fengshan、qing-zhuluo、qing-changhua、qing-tamsui-ting | "台湾府（附郭）・鳳山県・諸羅県・彰化県・淡水庁が徐々に設立された"（18世紀前期）；台灣縣為府城附郭 |
| [國立故宮博物院《築城風雲》（日文版第4頁）：嘉慶17年（1812）設噶瑪蘭廳；林爽文事件後諸羅城改名嘉義](https://theme.npm.edu.tw/NPMwalls113/ja/page-4) | official | qing-kavalan-ting、qing-jiayi、qing-zhuluo | qing-kavalan-ting: "嘉慶17年（1812）に噶瑪蘭庁設置許可" ｜ qing-jiayi/zhuluo: "諸羅城は…嘉義への改名と改築が許された"（乾隆五十二～五十三年奏摺） |
| [國立故宮博物院《築城風雲》（日文版第5頁）：1875年（光緒元年）分鳳山縣率芒溪以南設恆春縣、設臺北府；省城定於彰化橋孜圖](https://theme.npm.edu.tw/NPMwalls113/ja/page-5) | official | qing-hengchun、qing-fengshan-late、qing-taipei-fu、qing-taiwan-fu-1887、qing-puli | qing-hengchun/fengshan-late: "鳳山県を分割し、率芒渓以南の地に別の県を設置"「恒春」(光緒元年1875) ｜ qing-taipei-fu: "光緒元年（1875）…台北府が設置され" ｜ qing-taiwan-fu-1887: "省城は彰化県の橋 |
| [新北市政府（外語網站首頁）：光緒元年（1875）沈葆楨奏請設臺北府](https://foreigner.ntpc.gov.tw/) | official | qing-taipei-fu | "first year of the Guangxu reign period (1875 A.D.) ... Shen Baozhen called for the establishment of a Taipeh Prefecture" |
| [Taipei Times〈Taiwan in Time: Adjusting internal borders during the Qing Dynasty〉（引施雅軒、莊吉發〈從故宮檔案看清代台灣行政區域調整〉；鄭氏至清末行政區沿革）](https://www.taipeitimes.com/News/feat/archives/2025/05/25/2003837455) | reference | zheng-chengtian、zheng-tianxing、zheng-wannian、zheng-penghu、qing-taiwan-county、qing-fengshan 等 20 筆 | zheng-chengtian: "renamed Fort Provintia “Chengtian Prefecture” (承天府" ｜ tianxing: "to the north was Tianxing County (天興" ｜ wannian: "to the  |
| [Taipei Times〈Taiwan in Time: The ill-fated walled city〉：1684年設鳳山縣，約1694年以興隆莊為縣治，1788年縣治正式移埤頭](https://www.taipeitimes.com/News/feat/archives/2023/07/09/2003802906) | reference | qing-fengshan | "The Qing established Fongshan County in 1684, and around 1694 designated Singlong Village as its administrative seat" |
| [コトバンク（小学館『日本大百科全書』等轉載）「台南」：1684年清置台湾県；1887年改稱安平県](https://kotobank.jp/word/%E5%8F%B0%E5%8D%97-557989) | reference | qing-taiwan-county | "1684年、清が…ここに台湾県を置き"；"1887年安平県と改称し" |
| [コトバンク（平凡社『世界大百科事典』轉載）「台湾府」：1684年清設台灣府隸屬福建省](https://kotobank.jp/word/%E5%8F%B0%E6%B9%BE%E5%BA%9C-1360156) | reference | qing-taiwan-county | "84年、清は台湾府を設置し福建省に隷属させた" |
| [コトバンク「台湾」：荷蘭1624年據台南、西班牙1626年據基隆淡水並於1642年被荷蘭逐出、1661年鄭成功驅荷、1683年清收台灣](https://kotobank.jp/word/%E5%8F%B0%E6%B9%BE-176148) | reference | dutch-formosa-south、spanish-formosa-north、zheng-chengtian | "オランダが…1624年に南部台湾を占領"；"スペインは1626年に北部のキールン、淡水を占拠したが、1642年…撤退"；"1661年に…鄭成功…オランダ人を台湾から駆逐" |
| [コトバンク「鄭氏政権」：1683年鄭克塽降清、政權消滅](https://kotobank.jp/word/%E9%84%AD%E6%B0%8F%E6%94%BF%E6%A8%A9-853297) | reference | zheng-chengtian、zheng-tianxing、zheng-wannian | "1683年，その子・鄭克爽が清軍に降伏して政権は消滅した"（止年1683） |
| [コトバンク「淡水」：1626年西班牙建聖多明哥城，1642年被荷蘭逐出](https://kotobank.jp/word/%E6%B7%A1%E6%B0%B4-564223) | reference | spanish-formosa-north | "1626年スペイン人がサント・ドミンゴ城を建設したが、1642年オランダ人に追われた" |
| [みんなの台湾修学旅行ナビ「赤崁楼」：1661年鄭成功佔領普羅民遮城並設承天府，1683年清滅鄭氏](https://taiwan-shugakuryoko.jp/spot_south/270/) | reference | zheng-chengtian | "1661年、鄭成功はプロヴィンティア城（赤崁楼）を占領し、ここに承天府という政府機構を設立" |
| [コトバンク「彰化」：1723年清置彰化縣](https://kotobank.jp/word/%E5%BD%B0%E5%8C%96-530728) | reference | qing-changhua | "1723年清朝が…改称し、県が置かれた" |
| [コトバンク「嘉義」：1684年置諸羅縣，後改稱嘉義（該條寫1786年）](https://kotobank.jp/word/%E5%98%89%E7%BE%A9-459542) | reference | qing-zhuluo、qing-jiayi | "1684年に諸羅県が置かれ、1786年に清朝が…嘉義と改称した" |
| [コトバンク「宜蘭」：1812年設噶瑪蘭廳，之後改稱宜蘭（該條寫1875年）](https://kotobank.jp/word/%E5%AE%9C%E8%98%AD-674765) | reference | qing-kavalan-ting、qing-yilan-xian | "1812年清朝がここに噶瑪蘭庁を置き、1875年に宜蘭と改称した" |
| [コトバンク「台北」：雍正年間屬淡水廳；1875年設台北府](https://kotobank.jp/word/%E5%8F%B0%E5%8C%97-558295) | reference | qing-tamsui-ting、qing-taipei-fu | "雍正年間（1723～1735）には淡水庁に属し、1875年台北府が設けられる" |
| [コトバンク「恒春」：1875年清築城並設縣](https://kotobank.jp/word/%E6%81%92%E6%98%A5-1164732) | reference | qing-hengchun | "1875年、清…築城して県を置いた" |
| [コトバンク「台東」：1887年設台東直隸州](https://kotobank.jp/word/%E5%8F%B0%E6%9D%B1-557851) | reference | qing-taitung-zhou | "清末の1887年台東直隷州が置かれ" |

## 日治時期：新增來源（皆已讀）

| 來源 | 強度 | 支持的行政區 | 讀到的內容 |
|---|---|---|---|
| [日本國立公文書館：台湾総督府地方官官制・御署名原本・明治二十九年・勅令第九十一號（1896 年設臺北縣、臺中縣、臺南縣、澎湖島廳）](https://www.digital.archives.go.jp/file/en/155337) | official | japan-1896-01、japan-1896-02、japan-1896-03、japan-1896-04 | 臺灣ニ臺北縣、臺中縣、臺南縣及澎湖島庁ヲ置ク |
| [日本國立公文書館：台湾総督府地方官官制ヲ改正ス（公文類聚，明治30年5月3日；舊制 3 縣 1 島廳 12 支廳，改為 6 縣 3 廳並設辨務署）](https://www.digital.archives.go.jp/item/en/1641419) | official | japan-1896-01、japan-1896-02、japan-1896-03、japan-1896-04、japan-1897-01、japan-1897-02 等 13 筆 | 現時台湾地方行政機関は３県１島庁及１２支庁に止り…行政区画を改め６県、３庁を設置し県、庁の下枢要の地に弁務署を置き |
| [日本國立公文書館：台湾総督府地方官官制改正・御署名原本・明治三十年・勅令第百五十二號（1897 年六縣三廳）](https://www.digital.archives.go.jp/file/en/158911) | official | japan-1897-01、japan-1897-02、japan-1897-03、japan-1897-04、japan-1897-05、japan-1897-06 等 9 筆 | 臺北県、新竹県、臺中県、嘉義県、臺南県、鳳山県、宜蘭県、臺東庁及澎湖庁ヲ置ク |
| [日本國立公文書館：台湾総督府地方官官制改正…御署名原本・明治三十一年・勅令第百八號（1898 年六月十八日公布，三縣三廳）](https://www.digital.archives.go.jp/file/en/155878) | official | japan-1898-01、japan-1898-02、japan-1898-03、japan-1898-04、japan-1898-05、japan-1898-06 | 台湾ニ台北県、台中県、台南県、宜蘭庁、台東庁及澎湖庁ヲ置ク |
| [日本國立公文書館：台湾総督府地方官官制中ヲ改正ス（明治34年4月30日，勅令87；恆春辨務署改設恆春廳，此前恆春屬臺南縣）](https://www.digital.archives.go.jp/item/en/1675841) | official | japan-1898-03 | 台南県下恒春地方は従来台南県の所轄に属し恒春弁務署を置きて之を統治し来りたる…恒春弁務署を廃して恒春庁を新設する |
| [日本國立公文書館：台湾総督府地方官官制ヲ改正ス（大正9年7月26日，勅令218；台灣地方制度改正）](https://www.digital.archives.go.jp/item/en/1680474) | official | japan-taihoku、japan-shinchiku、japan-taichu、japan-tainan、japan-takao、japan-karenko 等 8 筆 | 台湾地方制度改正に伴ひ台湾地方官官制改正の必要を認む（勅令二百十八，大正09年07月26日） |
| [nippon.com：「高雄」の名は京都か東京か（1920 年 12 廳改為 5 州 2 廳，同年 9 月 1 日施行）](https://www.nippon.com/ja/articles/-/6347) | reference | japan-taihoku、japan-shinchiku、japan-taichu、japan-tainan、japan-takao、japan-karenko 等 7 筆 | 1920（大正９）年8月10日、総督府の府令第47号により…それまでの「12廰」を「5州2廰」に改組し、同年9月1日からこれを正式に施行 |
| [日本國立公文書館：台湾総督府地方官官制中ヲ改正ス（昭和元年6月19日，勅令180；廢高雄州澎湖郡、新設澎湖廳）](https://www.digital.archives.go.jp/item/en/1687595) | official | japan-penghu、japan-takao | 高雄州澎湖郡を廃し澎湖庁を新設する為改正の必要あるに由る |
| [JACAR（アジア歴史資料センター）A01200796100：台湾総督府条例ヲ定ム（明治28年8月6日，陸達70；軍政下的軍事官衙組織）](https://www.jacar.archives.go.jp/das/meta-en/A01200796100) | official | japan-1895-01、japan-1895-02、japan-1895-03 | 台湾総督府条例…第一条 台湾全島鎮定ニ至ル迄台湾総督ノ下ニ軍事官衙ヲ組織スル（僅支持 1895 年 8 月改行軍政，不含民政支部/縣名稱） |

## 中華民國：北部與中部：新增來源（皆已讀）

| 來源 | 強度 | 支持的行政區 | 讀到的內容 |
|---|---|---|---|
| [新北市政府主計處：112年新北市統計年報「參、行政組織 一、行政區域演變」（臺北縣光復初期分設、1950年9月宜蘭獨立設縣、1968年六鄉鎮併入臺北市、2007年準直轄市、2010年12月25日改制）](https://oas.bas.ntpc.gov.tw/CWSSLWEB/Attachment/Download.ashx?VP_FileName=112%E6%96%B0%E5%8C%97%E5%B8%82%E7%B5%B1%E8%A8%88%E5%B9%B4%E5%A0%B1(%E5%90%AB%E5%B0%81%E9%9D%A2).pdf&VP_LinkSheetName=SDB_BookCatalog&VP_LinkUID=455) | official | roc-tpc-1945、roc-tpc-1950、roc-tpc-1968、roc-tpc-2010、roc-ila-1950、roc-tpe-1968 | 光復初期分為臺北縣、臺北市及基隆市，嗣民國39年9月…原隸臺北縣行政區域之宜蘭縣獨立設縣…至民國57年又將內湖、南港、木柵、景美、士林及北投等6鄉鎮併入臺北市，自96年10月新北市升格為準直轄市，並自99年12月25日改制為直轄市。（PDF，web_fetch 不支援 PDF，改 |
| [臺北市政府：臺北市沿革（Taipei City 'The History of Taipei City'，1945 年成為省轄市、1967 年 7 月 1 日改制院轄市、1968 年 7 月 1 日六鄉鎮併入）](https://www-ws.gov.taipei/001/Upload/368/relfile/48521/8011726/ea077ebe-d814-4f38-be20-7fd68368e389.pdf) | official | roc-tpe-1945、roc-tpe-1967、roc-tpe-1968 | Upon the Retrocession of Taiwan in August 1945, the provincial system was reinstated and Taipei officially became a provincial municipality. |
| [桃園市政府主計處：104年統計要覽「參、行政組織」（桃園縣 2011 年 1 月 1 日起準直轄市、2014 年 12 月 25 日升格直轄市）](https://ws.tycg.gov.tw/Download.ashx?n=MDAzLTEwNOW5tC3ooYzmlL/ntYTnuZQucGRm&u=LzAwMS9VcGxvYWQvMTUyL1JlbEZpbGUvMTg1NTMvMTI0MDExMS8wMDMtMTA05bm0LeihjOaUv%2Be1hOe5lC5wZGY%3D) | official | roc-tyn-1950、roc-tyn-2014 | 100年1月1日起升格準直轄市 ／ 103年12月25日桃園市升格為直轄市，各公所(復興區公所除外)為市政府派出機關（PDF，以 curl＋pypdf 讀取；只支持 2011、2014 兩個年份，不涵蓋 1950 設縣） |
| [基隆市政府：About Keelung「Something about Keelung」與「History」（戰後國民政府使基隆成為省轄市；1945 年臺灣交接後市政府重建基隆）](https://www.klcg.gov.tw/en/klcg2/3279.html) | official | roc-kel-1945 | when the Nationalists came to Taiwan from mainland China following World War II they made Keelung a provincial city（另見 https://www.klcg.gov. |
| [中華民國外交部駐洛杉磯辦事處：Taoyuan to be upgraded to special municipality（行政院 2013 年 1 月 3 日決議，桃園 2014 年 12 月 25 日成為直轄市）](https://www.taiwanembassy.org/uslax_en/post/2197.html) | official | roc-tyn-2014 | When Taoyuan is inaugurated a special municipality Dec. 25, 2014, it will act as a bellwether for the integration of high-tech industries an |
| [日本貿易振興機構アジア経済研究所《アジア動向年報》：2010年の台湾　新直轄市の誕生とECFAの締結（2010年12月25日新直轄市成立、台北県改稱新北市、台中縣市合併、桃園縣2011年1月1日起準用直轄市規定）](https://www.jstage.jst.go.jp/article/asiadoukou/2011/0/2011_153/_html/-char/ja) | academic | roc-tpc-2010、roc-tc-2010、roc-tyn-1950 | 新直轄市は12月25日に成立し、直轄市は合わせて5つとなった。…台北県は昇格に伴い、「新北市」に改称された。…桃園県は、6月7日に人口200万人を突破したため、2011年1月1日より財政上、直轄市に準じて扱われている。 |
| [Taiwan Documents Project：Local Administration（臺北市 1967-07-01 升院轄市；2010-12-25 新北/臺中/臺南/高雄；新北 2007-10-01 準直轄市；桃園 2011-01-01 準直轄、2014-12-25 升格；新竹/嘉義 1982-07-01 自縣分出）](https://taiwan-database.net/LL-M09.htm) | reference | roc-tpe-1967、roc-tpc-2010、roc-tpc-1968、roc-tc-2010、roc-tc-1945、roc-tyn-2014 等 9 筆 | Taipei City was upgraded to special municipality on July 1, 1967 … Hsinchu city was administratively split from Hsinchu county on July 1, 19 |
| [Taipei Times 社論：Hsinchu's interests are served by merger（新竹、嘉義 1945 省轄市、1951 降縣轄市、1982 再升省轄市）](https://www.taipeitimes.com/News/editorials/archives/2022/01/02/2003770561) | reference | roc-hsz-1945、roc-hsz-1982、roc-hszc-1982 | They were designated as provincial cities in 1945, downgraded to county-administered cities in 1951 and elevated again to provincial cities  |
| [Taipei Times：Taoyuan to become special municipality（桃園為第六個直轄市，2014年12月25日生效；新北、臺中、臺南、高雄 2010年12月生效）](https://www.taipeitimes.com/News/taiwan/archives/2013/01/04/2003551738) | reference | roc-tyn-2014、roc-tpc-2010、roc-tc-2010 | Taoyuan County will become the nation's sixth special municipality, effective Dec. 25 next year, the Cabinet decided at a meeting yesterday. |
| [コトバンク（小学館 日本大百科全書）：陽明山（舊稱草山，1950年改稱陽明山）](https://kotobank.jp/word/%E9%99%BD%E6%98%8E%E5%B1%B1-876092) | reference | roc-yms-1950 | 旧称は草山(そうざん)。…50年明(みん)代の儒家王陽明(おうようめい)を記念して陽明山と改称した。（只支持「1950 年改名陽明山」；不涵蓋管理局設立／裁撤） |
| [Taipei Times：Jhongsing development continues, despite high costs（中興新村 1956 年建於南投縣，曾為臺灣省政府所在地）](https://www.taipeitimes.com/News/taiwan/archives/2016/05/29/2003647392) | reference | roc-nan-1950 | Once the seat of the Taiwan Provincial Government, Jhongsing New Village (中興新村), a planned community founded in 1956 in Nantou County（只支持 19 |

## 中華民國：南部、東部與離島：新增來源（皆已讀）

| 來源 | 強度 | 支持的行政區 | 讀到的內容 |
|---|---|---|---|
| [高雄市政府：高雄市行政概況（94年版 Overview of Kaohsiung City Administration 2005，序言：1979年7月1日升格院轄市；市議會沿革：1946年市參議會、1951年省轄市議會、1979年7月1日臨時市議會、1981年12月25日院轄市議會）](https://orgws.kcg.gov.tw/001/KcgOrgUploadFiles/413/relfile/74536/223752/ac8bcb89-c909-4eb1-95a3-166de9e7fc0a.pdf) | official | roc-kh-1979、roc-kh-1945 | On July 1, 1979, Kaohsiung City was transformed into a municipality. … Kaohsiung City Council (provincial city): since January 11, 1951. … K |
| [高雄市政府：高雄市行政概況（91年版 2002，人口段：「1979年7月1日升格為院轄市」）](https://orgws.kcg.gov.tw/001/KcgOrgUploadFiles/413/relfile/74536/223747/1609e132-c36c-40dd-8573-d88c4a870728.pdf) | official | roc-kh-1979 | On the 1st of July 1979, our city was promoted into a special municipality.（PDF，curl＋pypdf 讀取） |
| [高雄市政府《Ocean Capital Kaohsiung》2001年6月號「市港合一大事紀」（68.07.01 高雄市改制為院轄市）](https://takao.kcg.gov.tw/issue/article/268) | official | roc-kh-1979 | 68.07.01 高雄市改制為院轄市，高雄港維持由台灣省代管。 |
| [臺南市政府：市長施政報告（Tainan City Council 2nd Session 8th Meeting，2010年12月25日臺南市縣合併改制直轄市）](https://w3fs.tainan.gov.tw/Download.ashx?icon=..pdf&n=VGFpbmFuIENpdHkgQ291bmNpbCBNZWV0aW5nICgybmQgU2Vzc2lvbiwgOHRoIE1lZXRpbmcpIC0gTWF5b3LigJlzIFBvbGljeSBBZGRyZXNzIChPcmFsIFJlcG9ydCkucGRm&u=LzAwMS9VcGxvYWQvMTM1L3JlbGZpbGUvMTM2ODgvMTM5NTY1OS9hNWIzZjVmOS1kMTBmLTQxZjItYWJlNS04NjhiYTYxMWNiODAucGRm) | official | roc-tn-2010 | On December 25th, 2010, Tainan City and County merged to become a special municipality, which was a historical moment in Tainan’s developmen |
| [Taipei Times：新直轄市（臺中、臺南、高雄縣市合併）將於2010年12月25日成立（行政院前一年6月核定）](https://www.taipeitimes.com/News/taiwan/archives/2010/01/03/2003462509) | reference | roc-tn-2010、roc-kh-2010、roc-tnc-1950、roc-khc-1979 | The Executive Yuan approved a plan last June to merge … Tainan City and Tainan County, and Kaohsiung City and Kaohsiung County into special  |
| [交通部觀光署澎湖國家風景區管理處：澎湖簡史（1945年二戰後設澎湖縣，民國34年12月25日澎湖改為澎湖縣）](https://www.penghu-nsa.gov.tw/Handlers/File.ashx?f=cS5cKlm7dEm_wVcdapr7MA&m=Activities) | official | roc-pen-1945 | 1945 二戰後設澎湖縣 … 民國 34 年 12 月 25 日 澎湖改為「澎湖縣」。 / On December 25th, the 34th year of the Republic of China, Penghu was renamed Penghu County.（PD |
| [kotobank／小學館 日本大百科全書：台南（1945年在安平縣市街區設台南市）](https://kotobank.jp/word/%E5%8F%B0%E5%8D%97-557989) | reference | roc-tn-1945 | 1887年安平県と改称し、1945年その市街区に台南市が設けられた。 |
| [kotobank／小學館 日本大百科全書：台東（1945年成為台東縣；日治時期為台東廳）](https://kotobank.jp/word/%E5%8F%B0%E6%9D%B1-557851) | reference | roc-ttt-1945 | 日本統治時代に台東庁と改められ、1945年台東県となった。 |
| [交通部觀光署：連江縣（馬祖）（1949年國軍駐防馬祖；1994年5月31日解除出入境限制）](https://jp.taiwan.net.tw/m1.aspx?sNo=0003127) | official | roc-lie-1949 | 1949年に国軍がこの地に駐屯して膨大な経費と人力で国防施設を建設し、以来海上を守るトーチカの役割を果たしてきました。1994年5月31日島への出入境制限が解除され |

## 小琉球與龜山島歸屬（地圖補洞）

另一項工作在地圖補上小琉球與龜山島的海岸線後，`check-round3` 有 36 個取樣點沒有縣市。處理方式：用 `taiwan-islands.json` 的海岸線，把小琉球併入屏東縣、龜山島併入宜蘭縣；`gen-roc-territories.py` 也同步修改，重跑會得到相同結果。

| 行政區 | 併入的島 | 年份段 | 歸屬來源（皆已讀） |
|---|---|---|---|
| 屏東縣 roc-ptc-1950 | 小琉球 | 1950 起 | [交通部觀光署：小琉球（屏東縣；珊瑚礁島，東港乘船約 30 分鐘）](https://jp.taiwan.net.tw/m1.aspx?id=2500&sNo=0003122) |
| 高雄縣 roc-khc-1945 | 小琉球 | 1945–1949（屏東縣尚未獨立，屏東地區屬高雄縣） | 同上；「1945–1949 年小琉球屬高雄縣」這一點沒有找到直接寫出的來源，是依「1950 年屏東縣才從高雄縣分出」推得 |
| 宜蘭縣 roc-ila-1950 | 龜山島 | 1950 起 | [東北角及宜蘭海岸國家風景區管理處：龜山島（宜蘭縣頭城鎮海岸以東約 10 公里）](https://events.necoast-nsa.gov.tw/coast/Articles.aspx?a=2656)；[交通部觀光署：龜山島（宜蘭縣）](https://jp.taiwan.net.tw/m1.aspx?id=C100_164&sNo=0003106) |
| 臺北縣 roc-tpc-1945、roc-tpc-1949 | 龜山島 | 1945–1949（宜蘭屬臺北縣） | 同上；年份段同樣是依宜蘭縣 1950 年才獨立推得 |

限制：想找屏東縣琉球鄉公所、宜蘭縣頭城鎮公所的官方頁面，網站在這個環境連不上，所以用觀光署與風景管理處的頁面代替。這兩種頁面都是官方，但不是公所的沿革頁。

邊界做法：海岸線外擴 0.003 度，避免取樣點剛好落在海岸線上。geometry 之外沒有改任何欄位。重跑生成腳本時，臺北縣 1945–1949 兩筆的 `center` 會從 [121.691, 24.846] 變成 [121.683, 24.821]（龜山島併入後最大多邊形改變）。這次資料沒有改 `center`，下次重跑時請留意。

## 來源與資料有出入（已依決定處理）

共 12 筆，已依你的決定處理。只改描述文字（與 `qing-fengshan` 的 `capital`），年份欄位與 geometry 都沒動。

| 編號 | 行政區 | 決定 | 結果 |
|---|---|---|---|
| 1 | qing-yilan-xian | 修改 | 描述加「1875 年奏請、1876 年設」 |
| 2 | qing-taipei-fu | 不改 | 描述已寫 1875 奏請、1876 核准，與來源不衝突 |
| 3 | qing-jiayi | 不改 | 1787 與故宮文件相容；kotobank 的 1786 視為不準 |
| 4 | qing-fengshan | 修改 | 描述改為「縣治原定興隆莊（今左營），1788 年正式移到埤頭（今鳳山）」，拿掉「初期暫設府城」；capital 改為「興隆莊（1788 年起埤頭）」 |
| 5 | qing-taiwan-county | 不改 | 與 Taipei Times 一致 |
| 6 | japan-1897-07 | 不改 | 目錄寫「宜蘭県」應是轉寫誤植，1898 年勅令寫「宜蘭庁」 |
| 7 | japan-karenko | 修改 | 描述加「花蓮港廳 1909 年設立；1920 年改制後繼續存在」 |
| 8 | japan-penghu | 修改 | 描述拿掉「7 月」，改為「1926 年從高雄州分出，升格為澎湖廳」 |
| 9 | roc-hsz-1945 | 修改 | 描述改為「1950 年行政區域調整時併入新竹縣，成為縣轄市（一說 1951 年正式降格）」 |
| 10 | roc-hszc-1950 | 修改 | 同上，改寫在新竹縣 1950 年這一筆 |
| 11 | roc-tpc-1945 | 不改 | 官方來源未提 1949 切點，維持原樣 |
| 12 | roc-tyn-1950 | 不改 | 維持「升格那年算新政區」的做法（桃園縣到 2013 年止、桃園市從 2014 年起），與 2010 年五都的處理一致 |

原本記下的出入細節如下，供查證。

1. **qing-yilan-xian**：資料年份 1876；コトバンク「宜蘭」寫『1875年に宜蘭と改称』。清廷核准多在光緒元年底至二年初，兩者可能是奏請年與核准年之差，建議在文字中註明『1875 奏請、1876 設』。  
   來源：https://kotobank.jp/word/%E5%AE%9C%E8%98%AD-674765
2. **qing-taipei-fu**：資料 year_start 1876；故宮與新北市政府都寫光緒元年（1875）奏請／設臺北府。資料描述已寫『1875 奏請、1876 年 1 月核准』，與來源不衝突，僅提醒年份標示方式。  
   來源：https://theme.npm.edu.tw/NPMwalls113/ja/page-5
3. **qing-jiayi**：資料寫 1787 改名嘉義；コトバンク「嘉義」寫 1786。故宮文件系列為乾隆五十二～五十三年（1787–88），Taipei Times 亦在林爽文事件後，與資料 1787 相容，コトバンク 1786 應視為不準。  
   來源：https://kotobank.jp/word/%E5%98%89%E7%BE%A9-459542
4. **qing-fengshan**：資料把縣治寫成興隆莊（1684–1874 全期，並稱初期暫設府城）。Taipei Times 引杜劍鋒：約 1694 年定興隆莊為縣治，但官署實際在埤頭（今鳳山），1788 年正式移埤頭，1847 年放棄回興隆莊的計畫；『初期暫設府城』未在已讀來源找到。  
   來源：https://www.taipeitimes.com/News/feat/archives/2023/07/09/2003802906
5. **qing-taiwan-county**：Taipei Times 說 1684 年承天府改稱台灣縣；資料描述 1684 設台灣縣，兩者一致。另 Taipei Times 稱鄭氏時期天興、萬年於 1684 分別改為諸羅、鳳山，資料的 qing-zhuluo / qing-fengshan 起年 1684 與此一致。  
   來源：https://www.taipeitimes.com/News/feat/archives/2025/05/25/2003837455
6. **japan-1897-07**：勅令152 目錄文字寫「宜蘭県」而非「宜蘭庁」；但同一目錄頁（類00781100）稱「６県、３庁」，六縣已列臺北、新竹、臺中、嘉義、臺南、鳳山，故應為目錄轉寫誤植，資料「宜蘭廳」仍合理，建議以 1898 勅令108「宜蘭庁」佐證，不改資料。  
   來源：https://www.digital.archives.go.jp/file/en/158911
7. **japan-karenko**：花蓮港廳並非 1920 年才設：樞密院 1909 年（明治42）案文為「臺東庁ノ次ニ花蓮港庁ヲ加フ」，並廢基隆等九廳；1920 年僅改制為五州二廳（臺東、花蓮港兩廳續存）。資料年份 1920–1945 指本時期，建議描述不要暗示 1920 新設。  
   來源：https://www.jacar.archives.go.jp/das/meta-en/A03033064800
8. **japan-penghu**：勅令180 目錄日期為昭和元年(1926)6 月 19 日（公布/上奏日），資料寫 7 月升格；目錄未載施行日，不矛盾但未能確認 7 月。  
   來源：https://www.digital.archives.go.jp/item/en/1687595
9. **roc-hsz-1945**：資料寫新竹市 1950 年重劃時降為縣轄市（year_end 1949）。Taipei Times 社論寫 1945 省轄市、1951 降為縣轄市、1982 升回省轄市；1950 年 10 月新竹縣一分為三、新竹市併入縣，但正式降格日期可能是 1951 年。建議 year_end 與 description 註明「1950 併入新竹縣、1951 正式降為縣轄市」，或維持現狀並標注歧異（只有 reference 級來源，未找到官方原文）。  
   來源：https://www.taipeitimes.com/News/editorials/archives/2022/01/02/2003770561
10. **roc-hszc-1950**：同上：資料寫「1950 年新竹市降為縣轄市併入新竹縣」；Taipei Times 寫降格在 1951 年。  
   來源：https://www.taipeitimes.com/News/editorials/archives/2022/01/02/2003770561
11. **roc-tpc-1945**：新北市統計年報寫「光復初期分為臺北縣、臺北市及基隆市」，與資料「臺北州（臺北市、基隆市除外）改制為臺北縣」一致；但資料 year_end=1948 與 roc-tpc-1949（北投、士林劃出）的切點，官方來源未直接提到 1949，未驗證。  
   來源：https://oas.bas.ntpc.gov.tw/CWSSLWEB/Attachment/Download.ashx?VP_FileName=112%E6%96%B0%E5%8C%97%E5%B8%82%E7%B5%B1%E8%A8%88%E5%B9%B4%E5%A0%B1(%E5%90%AB%E5%B0%81%E9%9D%A2).pdf&VP_LinkSheetName=SDB_BookCatalog&VP_LinkUID=455
12. **roc-tyn-1950**：資料寫「2011 年起準用部分直轄市規定」，J-STAGE 與桃園市主計處一致（2011-01-01）；但資料同時 year_end=2013，而桃園縣實際延續到 2014-12-24 才升格（roc-tyn-2014 start=2014），2014 年 1 月至 12 月 24 日之間有一年空窗。  
   來源：https://www.jstage.jst.go.jp/article/asiadoukou/2011/0/2011_153/_html/-char/ja


## 還沒找到

### 完全沒有非維基來源（27 筆，仍只靠維基）

- zheng-autonomous（原住民族自主地域 1662–1683）
- qing-peinan（卑南廳 1875–1886）
- roc-tpc-1949（臺北縣 1949–1949）
- roc-yms-1949（草山管理局 1949–1949）
- roc-hszc-1945（新竹縣 1945–1949）
- roc-hszc-1950（新竹縣 1950–1981）
- roc-mia-1950（苗栗縣 1950–2030）
- roc-tcc-1945（臺中縣 1945–1949）
- roc-tcc-1950（臺中縣 1950–2009）
- roc-chc-1950（彰化縣 1950–2030）
- roc-chs-1945（彰化市 1945–1949）
- roc-yun-1950（雲林縣 1950–2030）
- roc-cyc-1950（嘉義縣 1950–1981）
- roc-cyc-1982（嘉義縣 1982–2030）
- roc-cys-1945（嘉義市 1945–1949）
- roc-cys-1982（嘉義市 1982–2030）
- roc-tnc-1945（臺南縣 1945–1949）
- roc-khc-1945（高雄縣 1945–1949）
- roc-khc-1950（高雄縣 1950–1978）
- roc-ptc-1950（屏東縣 1950–2030）
- roc-pts-1945（屏東市 1945–1949）
- roc-hua-1945（花蓮縣 1945–2030）
- roc-kin-1945（金門縣 1945–1948）
- roc-kin-1949（金門軍管區 1949–1952）
- roc-kin-1953（金門縣 1953–2030）
- roc-lie-1953（連江縣 1953–2030）
- japan-1895-04（澎湖島廳 1895–1895）

原因共通：戰後縣市的「1950 年重劃獨立設縣」「1982 年升格」等，縣市政府沿革頁在這個環境多半讀不到內容；日治 1895 年的民政支部、澎湖島廳沒有找到非維基原文；鄭氏的原住民族自主地域與清代的卑南廳屬於示意性或細節性的概念，找不到可引用的頁面。

### 只有部分支持（有非維基來源，但設置或廢止年份仍只有維基）

- qing-puli：故宮築城展（只提埔里社廳，無設廳年）、Jordan（1894 名稱）、搜尋埔里鎮公所／南投縣政府沿革頁（搜尋未得可打開的官方頁面）。1875 與 1884 兩說無法由已讀來源判定。
- qing-keelung-ting：Jordan（1894 有基隆撫民理番同知，只證名稱）、Taipei Times（臺北府轄基隆）、コトバンク「台北」「基隆」。1876 年由淡水廳分出一事找不到可打開的來源。
- qing-tamsui-xian：Jordan（1894 有淡水知縣，僅名稱）、Taipei Times、コトバンク「台北」（只說 1875 設台北府）。1876 年淡水廳改縣的年份沒有已讀來源。
- qing-hsinchu-xian：Jordan（1894 有新竹知縣）、Taipei Times（臺北府轄新竹）。1876 年由淡水廳分出一事沒有已讀來源；另有一頁寫 1889 年新竹、苗栗分治但為 Google Sites 個人頁，未列用。
- qing-penghu-ting：Taipei Times（只說約與 1723 同期升為廳，無年份）、Jordan（1894 有澎湖廳）、澎湖國家風景區『澎湖簡史』PDF（下載後格式不支援讀取）。1727 年增設通判的年份沒有已讀來源。
- japan-1895-01：JACAR/國立公文書館搜尋民政支部、臺北縣、軍政；只讀到 1895-08-06 陸達70 軍政條例（陸軍大臣大山巖），未讀到「臺北縣保留、下設基隆等四支廳」原文
- japan-1895-02：同上；未讀到「臺灣民政支部」及苗栗、鹿港等出張所的非維基頁面
- japan-1895-03：同上；未讀到「臺南民政支部」及嘉義（11/13 改隸）等出張所的非維基頁面
- japan-taihoku/shinchiku/taichu/tainan/takao/karenko/taito：勅令218 目錄與 nippon.com 只確認五州二廳及年份，未讀到各州轄區（今縣市對應）與州廳所在地的非維基原文；府令47 原件圖片頁未能讀文字
- japan-1897-01..09 / 1898-01..06 辨務署清單：勅令152/108 本文片段只載縣廳名稱，辨務署名稱與數量（如十三、十五、十一、十四個）及 1898 縣廳轄區未能在可讀頁面驗證
- japan-1896-02：「臺灣縣改名臺中縣」與支廳（苗栗、鹿港、埔里社、雲林）細節未讀到；勅令91 只確認臺中縣之名
- roc-yms-1950：只讀到 kotobank 支持「1950 年改名陽明山」；管理局 1949 設立與 1974 裁撤（資料年份 1967 結束／1974 撤銷）沒有非維基來源。
- roc-tyn-1950：桃園市稅務局歷史頁（https://t-tytax.tycg.gov.tw/en/cp.aspx?n=4774，搜尋摘要有 1950 年 10 月分為桃園/新竹/苗栗）web_fetch 與 curl 皆逾時，未能讀到頁面，不列入；官方來源只支持 2011 準用與 2014 升格。
- roc-tc-1945：臺中市政府英文沿革搜尋；只有 taiwan-database 泛述省轄市，無臺中市 1945 專述。
- roc-nan-1950：南投縣政府沿革、英文搜尋；只讀到 Taipei Times 支持 1956 中興新村，1950 設縣沒有非維基來源。
- roc-tnc-1950：同上。
- roc-khc-1979：高雄市行政概況 PDF 讀不到「小港鄉劃歸高雄市」文字；只有 Weblio（轉載維基）寫到，未列入。
- roc-kh-2010：只有 Taipei Times 2010-01-03 支持合併日期，列在 sources；高雄市府自己的 2010 合併頁未找到。

## 驗證

在 `frontend/` 執行：`npm test`、`npx tsc --noEmit`、`node scripts/check-round3.mjs`、`node scripts/verify-geo.mjs`，結果見 commit 訊息。
