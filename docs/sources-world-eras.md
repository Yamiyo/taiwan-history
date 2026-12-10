# world-eras.json 來源學術化（P3-10 第三部分）

目標：世界對照表 11 列 × 9 地區共 99 格，原本 173 個來源全是英文維基。每格補上至少一個非維基來源，維基保留作補充。

## 前後比較

| 項目 | 前 | 後 |
|---|---|---|
| 來源條目總數（world-eras.json 的 sources） | 173 | 366 |
| 其中維基 | 173（100%） | 173（47%） |
| 各格引用次數（99 格加總） | 180 次，全是維基 | 402 次，維基 180 次（45%） |
| 有非維基來源的格數 | 0 / 99 | 99 / 99 |

新增 193 個來源（`official` 99、`reference` 73、`academic` 21），都有 `kind` 欄位；各格的 `src` 把非維基來源排在前面，維基排後面當補充。舊維基來源沒有改動。

## 讀過內容的方式

每個新來源都開啟頁面讀過本文，確認頁面上寫到該格的名稱、統治者或年份才加入；只回 200、只有搜尋摘要的都不算。檢查另有三道：

1. 抽查：隨機抽 16 個來源，重新下載頁面，確認「讀到的內容」所寫的年份（如 1989、2019、1997、1842、1648、1598、1640、1535、1592、1898、1950、1953、1933）都出現在頁面文字中，16 個全數通過。另外用上下文確認過三個：葡萄牙若昂四世 1640 年 12 月 15 日即位、日本 Heisei 時代政治文章、史丹佛文化大革命介紹（1966–1976）。
2. 網址必須是 https（資料測試要求）。有 3 個來源只有 http 或連不上 https，已不放入：中國社科院英文網兩頁（p1、p2 中國）、韓國文化遺產網一頁（清治時期韓國）。
3. 重新連線檢查時，故宮博物院青少年網頁（p3 中國的一個來源）連線逾時、無法重新讀到，已移除；p3 中國仍有史密松尼宋、元兩頁。另有 5 個聯合國教科文組織與日本外務省頁面用一般下載會回 403，改用瀏覽器式讀取確認內容後保留；其中拉斯科所在的韋澤爾河谷、日本外務省藍皮書兩頁，以及史丹佛文革介紹的網路存檔，我自己重新讀過。
另外韓國學中央研究院 Korea100 的兩個頁面是草稿式維基頁（p2 韓國、現代韓國），不符合「非維基」，已不放入。

限制：大英百科全書、大都會博物館時間軸、世界歷史百科、史密松尼 si.edu 故事頁在此環境讀不到，沒有引用。標為 `reference` 的來源以 EBSCO Research Starters、Livius.org、BBC、國家地理教育頁為主，是正式出版的參考資料，但不是一手史料。各格領導人的在位年份，多數只核對了其中一兩位，細節見下方逐格備註。

## 來源與資料有出入（已依決定修改）

19 筆有出入的處理：下列 8 項已依決定修改，其餘維持原樣。

| # | 格子 | 修改前 | 修改後 | 依據 |
|---|---|---|---|---|
| 1 | 舊石器時代 × 日本 | 約前14000年起出現繩文陶器（years 到約前14000） | 約前13000年（years 與 event 一併改） | 官方繩文網站 |
| 2 | 舊石器時代 × 韓國／朝鮮 | 約前8000年起出現櫛文陶器（years 到約前8000） | 約前7000年起（各資料定年不同） | 哥倫比亞大學 AFE、EBSCO |
| 3 | 舊石器時代 × 西班牙／葡萄牙 | 尼安德塔人與現代智人 | 洞窟藝術的作者是現代智人 | UNESCO |
| 4 | 新石器時代 × 英國 | 約前3000年起建造巨石陣；主要建造階段約前3000–前2000 | 約前3000年先挖環形壕溝，約前2500年豎立巨石（lead、event 皆改） | English Heritage |
| 5 | 新石器時代 × 荷蘭 | 約前3500年建造的巨石墓 | 約前3500–前3000年建造（各資料不同） | 荷蘭官方旅遊網 |
| 6 | 新石器時代 × 美洲 | 奧爾梅克（約前1200–前400） | 奧爾梅克（約前1200–前400，一說前500） | 國家地理教育頁 |
| 7 | 金屬器時代 × 韓國／朝鮮 | 新羅統一（676） | 新羅統一（668年滅高句麗，676年統一大同江以南） | 哥倫比亞大學 AFE 年表 |
| 8 | 清治時期 × 西班牙／葡萄牙 | 1700–1714年西班牙王位繼承戰爭 | 1701–1714年 | EBSCO |

決定維持原樣的項目：仰韶文化（約前5000）、阿爾塔米拉年代、美洲約1.5萬年前、第二次布匿戰爭到前201、唐太宗626年起、格拉納達陷落日期、瑪雅古典期250年、丙子胡亂1636–1637、明斯特和約、新尼德蘭1624、英國2020年1月31日脫歐。這些的來源說法仍記在下表供對照。

原始出入清單（合併同一格後 19 筆）：

| 格子 | 資料的說法 | 來源的說法 |
|---|---|---|
| 舊石器時代（長濱文化） × 中國 | 約前5000年起仰韶文化；時期止於約前3000 | CSSN 稱仰韶約前5000至前2900年 （[來源](http://english.cssn.cn/skw_culture/202304/t20230406_5653907.shtml)） |
| 舊石器時代（長濱文化） × 日本 | 約前14000年起出現繩文陶器 | 官方繩文網站年表寫草創期約前13,000年；AFE 寫繩文約前10,500年起 （[來源](https://jomon-japan.jp/en/learn/jomon-culture)） |
| 舊石器時代（長濱文化） × 韓國／朝鮮 | 約前8000年起出現櫛文陶器的新石器文化 | AFE 寫新石器約前7000年起 （[來源](https://afe.easia.columbia.edu/tps/4000bce_ko.htm)） |
| 舊石器時代（長濱文化） × 韓國／朝鮮 | 同上 | EBSCO 寫新石器前6000年起，櫛文陶器（Chulmun）約前3000年出現 （[來源](https://www.ebsco.com/research-starters/history/korea-ancient-world/)） |
| 舊石器時代（長濱文化） × 西班牙／葡萄牙 | 阿爾塔米拉壁畫年代約3.6萬年前至1.3萬年前 | UNESCO 寫上舊石器時代洞窟藝術 35,000–11,000 BP （[來源](https://whc.unesco.org/en/list/310/)） |
| 舊石器時代（長濱文化） × 西班牙／葡萄牙 | 格子寫「尼安德塔人與現代智人」 | UNESCO 該頁只把洞窟藝術連到智人（Homo sapiens），未提尼安德塔人 （[來源](https://whc.unesco.org/en/list/310/)） |
| 舊石器時代（長濱文化） × 美洲（北美／拉美） | 人類抵達美洲至少約1.5萬年前已有證據 | NPS 頁面以約1.45萬年前為古印地安時期上限 （[來源](https://www.nps.gov/articles/000/paleo-indian-period-10-000-to-14-500-years-ago.htm)） |
| 新石器時代（大坌坑、圓山、卑南） × 英國 | 巨石陣約前3000年起建造；主要建造階段約前3000–前2000 | EH 寫壕溝約前3000年，石圈約前2500年 （[來源](https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/history/)） |
| 新石器時代（大坌坑、圓山、卑南） × 荷蘭 | 約前3500年建造的巨石墓 | 該頁寫約前3000年、約5000年前 （[來源](https://www.holland.com/global/tourism/visit-the-netherlands/countryside-escapes/natural-areas/hunebedden)） |
| 新石器時代（大坌坑、圓山、卑南） × 西班牙／葡萄牙 | 前218–前201年第二次布匿戰爭 | Livius 寫戰爭持續到前202年（札馬戰役），格子寫前201 （[來源](https://www.livius.org/articles/person/hasdrubal-3-barca/)） |
| 新石器時代（大坌坑、圓山、卑南） × 美洲（北美／拉美） | 奧爾梅克約前1200–前400 | National Geographic 寫前1200–前500年 （[來源](https://education.nationalgeographic.org/resource/olmec-civilization)） |
| 金屬器時代（十三行、靜浦） × 中國 | 唐太宗626–649在位 | EBSCO 傳記頁寫627至649年在位 （[來源](https://www.ebsco.com/research-starters/biography/taizong/)） |
| 金屬器時代（十三行、靜浦） × 韓國／朝鮮 | 新羅統一（676） | AFE 年表寫統一新羅自668年起 （[來源](https://afe.easia.columbia.edu/timelines/korea_timeline.htm)） |
| 金屬器時代（十三行、靜浦） × 西班牙／葡萄牙 | 1492年格拉納達陷落 | EBSCO 寫1492年1月1日投降（常見說法為1月2日） （[來源](https://www.ebsco.com/research-starters/history/fall-granada/)） |
| 金屬器時代（十三行、靜浦） × 美洲（北美／拉美） | 瑪雅古典期約250–900 | EBSCO 此頁寫300–900年（EBSCO 他頁亦有寫250–900） （[來源](https://www.ebsco.com/research-starters/history/ancient-maya/)） |
| 荷西時期 × 韓國／朝鮮 | 丙子胡亂為1636–1637年 | EBSCO Abahai頁面寫「1638年底」清帝率軍入朝鮮並於一個月內使朝鮮王臣服（與通說1636–37年不同，疑為該頁筆誤） （[來源](https://www.ebsco.com/research-starters/history/abahai/)） |
| 荷西時期 × 荷蘭 | 1648年《明斯特和約》承認荷蘭獨立 | EBSCO頁面僅寫和約承認「Spanish Netherlands 與瑞士脫離神聖羅馬帝國而獨立」，未寫明西班牙承認荷蘭共和國 （[來源](https://www.ebsco.com/research-starters/history/peace-westphalia/)） |
| 荷西時期 × 美洲（北美／拉美） | 1624年起荷蘭人建立新尼德蘭殖民地 | EBSCO WIC頁面寫新尼德蘭「1625年開始殖民」；NYSM與NYC檔案局則寫1624年 （[來源](https://www.ebsco.com/research-starters/history/dutch-west-india-company/)） |
| 清治時期 × 西班牙／葡萄牙 | 西班牙王位繼承戰爭 1700–1714 | EBSCO寫戰爭開始於1701年（查理二世於1700年11月去世），1714年結束；格子的1700為王位空缺年 （[來源](https://www.ebsco.com/research-starters/religion-and-philosophy/treaty-utrecht/)） |
| 中華民國時期・現代 × 英國 | 2020年1月31日正式退出歐盟 | 歐盟執委會寫退出協議於2020年2月1日生效（英國時間1月31日23時、歐盟中歐時間2月1日零時），日期差一天為時區因素 （[來源](https://commission.europa.eu/strategy-and-policy/relations-united-kingdom/eu-uk-withdrawal-agreement_en)） |

下列 7 筆來源沒有反對資料，只是說明或尚未驗證，不算有出入：

| 格子 | 資料的說法 | 來源的說法 |
|---|---|---|
| 舊石器時代（長濱文化） × 東南亞（菲律賓／印尼） | 和平文化約前一萬年前後出現 | HAL 論文寫整體時間跨度約4萬至4千年前（BP），並非單一年代 （[來源](https://hal.science/hal-04655057)） |
| 新石器時代（大坌坑、圓山、卑南） × 日本 | 彌生時代引入稻作與金屬器 | 該頁只明確寫稻作與社會轉型，金屬器（銅鐸為主題）未逐字讀到起始年代說法 （[來源](https://www.kyohaku.go.jp/eng/learn/home/dictio/kouko/45dotaku/)） |
| 新石器時代（大坌坑、圓山、卑南） × 東南亞（菲律賓／印尼） | 約前2000年前後進入菲律賓北部 | 論文寫約4000年前（4.1–4.2 kya）離台、與菲律賓早期接觸，約等於前2000年，相符 （[來源](https://pmc.ncbi.nlm.nih.gov/articles/PMC3951936/)） |
| 清治時期 × 中國 | 鴉片戰爭 1840–1842 | 該頁標題範圍為1839–1844（涵蓋美國外交與1844望廈條約），南京條約結束戰爭為1842；非矛盾，僅標題年份範圍較寬 （[來源](https://history.state.gov/milestones/1830-1860/china-1)） |
| 清治時期 × 荷蘭 | 威廉三世（1672–1702） | 未找到非維基來源；此項未驗證 （未找到來源） |
| 日治時期 × 荷蘭 | 威廉明娜女王（1890–1948在位） | 未找到非維基來源；此項未驗證 （未找到來源） |
| 中華民國時期・現代 × 日本 | 規模未在格子中寫明（僅寫2011年3月11日東日本大震災） | NOAA寫Mw 9.1，日本氣象廳寫規模9.0，兩者略有不同 （[來源](https://www.ncei.noaa.gov/news/day-2011-japan-earthquake-and-tsunami)） |

## 還沒找到

沒有整格完全找不到的（99 格都至少有一個非維基來源）。以下是格子裡某些細項還沒有非維基來源支持，只能靠維基（或根本未驗證）：

| 格子 | 沒找到的內容與試過的路 |
|---|---|
| 歐洲人初見福爾摩沙 × 韓國／朝鮮 | 宣祖（1567–1608）在位年份未在非維基頁面讀到；Met/WorldHistory 403或429。 |
| 歐洲人初見福爾摩沙 × 美洲（北美／拉美） | 新法蘭西1608魁北克未找到可讀的非維基來源。 |
| 荷西時期 × 韓國／朝鮮 | 仁祖在位年份、南漢山城之圍未能於非維基頁面讀到（UNESCO 1439以瀏覽器式讀取無相符文字）。 |
| 荷西時期 × 法國 | 路易十三頁面（ebsco louis-xiii）可讀但未驗證關鍵字。 |
| 荷西時期 × 荷蘭 | 1624年大員（台灣）據點、荷蘭黃金時代、執政腓特烈·亨德里克未找到可讀的非維基來源。 |
| 鄭氏時期 × 中國 | 1683年清廷取得台灣：未找到可讀的非維基來源（EBSCO zheng-chenggong頁無相符關鍵字）。 |
| 鄭氏時期 × 韓國／朝鮮 | 肅宗（1674–1720）、1680庚申換局未找到可讀非維基來源：Met 429、ebsco無該條目、ctext/NWE為wiki性質不採用。上列哥大年表只支持「朝鮮1392–1897」。 |
| 鄭氏時期 × 東南亞（菲律賓／印尼） | 馬打藍蘇丹國、特魯諾佳雅叛亂（1674–1680）、阿芒古拉特一世未找到可讀的非維基來源（ebsco無條目，搜尋結果僅維基）。 |
| 鄭氏時期 × 法國 | 柯爾貝頁面可讀但未見1665/1683關鍵字。 |
| 鄭氏時期 × 西班牙／葡萄牙 | 佩德羅二世1683年起攝政/國王未讀到。 |
| 清治時期 × 英國 | 鴉片戰爭、工業革命兩項未在上述英國官方頁面找到，這兩項見 qing.china 來源。 |
| 清治時期 × 法國 | 中法戰爭（含基隆之役）找不到可讀的非維基頁面：LOC (403)、Academia Sinica PDF（下載為空）、Britannica(403)。 |
| 日治時期 × 日本 | 天皇在位年代（大正1912–1926、昭和1926–1989）未找到非維基來源，未驗證。 |
| 日治時期 × 東南亞（菲律賓／印尼） | 印尼1945年8月17日宣布獨立、日本占領荷屬東印度1942–1945：Brill PDF(403)、Wikipedia以外頁面無法讀；僅history.state.gov提到1945–50獨立鬥爭，具體日期未驗證。 |
| 日治時期 × 英國 | 1940年不列顛戰役：IWM(403)、National Archives頁面404，未找到可讀的非維基頁面。 |
| 日治時期 × 西班牙／葡萄牙 | 阿方索十三世（1886–1931）、佛朗哥1939–1975未找到非維基來源，未驗證。 |

此外，大多數格子的領導人在位年份只核對部分，未核對的部分在下面各格備註寫「未核對」或沒有列出。

## 逐格新增的來源（皆已讀過內容）

括號內是 `kind`（academic／official／reference）。

#### 舊石器時代（長濱文化） × 中國
- [哥倫比亞大學 Asia for Educators：Neolithic Korea/China 年表（4000 BCE 頁）](https://afe.easia.columbia.edu/tps/4000bce_ko.htm)（academic）：頁面列出 Neolithic China 約前10,000至前2,000年，支持新石器時代的大範圍。

#### 舊石器時代（長濱文化） × 日本
- [繩文世界遺產官方網站（jomon-japan.jp）：About the Jomon period](https://jomon-japan.jp/en/learn/jomon-culture)（official）：頁面寫繩文陶器已延續約一萬年，年表標示草創期約自前13,000年，並以陶器與石鏃起始。
- [哥倫比亞大學 Asia for Educators：4000 BCE 年表頁](https://afe.easia.columbia.edu/tps/4000bce_ko.htm)（academic）：頁面列 Neolithic Japan, Jomon 約前10,500至前300年。

#### 舊石器時代（長濱文化） × 韓國／朝鮮
- [哥倫比亞大學 Asia for Educators：Korea 4000 BCE 頁](https://afe.easia.columbia.edu/tps/4000bce_ko.htm)（academic）：頁面寫新石器時代約自前7000年起，小型聚落沿河、沿海，以狩獵採集為生。
- [EBSCO Research Starters：Korea in the Ancient World](https://www.ebsco.com/research-starters/history/korea-ancient-world/)（reference）：頁面寫朝鮮半島新石器時代（前6000–前1000年）以陶器與磨製石器出現為始，櫛文陶器約前3000年出現。

#### 舊石器時代（長濱文化） × 東南亞（菲律賓／印尼）
- [HAL / L'anthropologie 2023：Le façonnage unifacial sur galet en Asie du Sud-Est: l'Hoabinhien du Cambodge](https://hal.science/hal-04655057)（academic）：摘要寫和平文化是東南亞熱帶森林的礫石工具體系，時間從晚更新世末到全新世中期，涵蓋約4萬至4千年前，工具為單面砍砸器等，屬狩獵採集。
- [哥倫比亞大學 Asia for Educators：4000 BCE 年表頁](https://afe.easia.columbia.edu/tps/4000bce_ko.htm)（academic）：頁面列 Neolithic Southeast Asia 約前7000至前1500年。

#### 舊石器時代（長濱文化） × 英國
- [Archaeology（AIA）：Mapping a Vanished Landscape（Doggerland）](https://archaeology.org/issues/march-april-2022/letters-from/doggerland-mesolithic-submerged-landscape/)（reference）：頁面寫多格蘭是冰河期後歐洲狩獵採集者的核心地帶，約8000年前沉入海中，並提到大英博物館專家參與研究。
- [Wessex Archaeology：The secrets of Doggerland](https://www.wessexarch.co.uk/news/secrets-doggerland)（academic）：頁面寫多格蘭是被淹沒的地景，於8000多年前被海水淹沒，並由考古單位取得連續沉積岩芯。

#### 舊石器時代（長濱文化） × 法國
- [UNESCO 世界遺產：Prehistoric Sites and Decorated Caves of the Vézère Valley](https://whc.unesco.org/en/list/85/)（official）：頁面寫維澤爾河谷有150處舊石器遺址、約30處壁畫洞窟，拉斯科洞窟壁畫於1940年發現，遺址年代跨40萬至1萬年前；未直接寫拉斯科約前17000年。

#### 舊石器時代（長濱文化） × 荷蘭
- [Wessex Archaeology：The secrets of Doggerland](https://www.wessexarch.co.uk/news/secrets-doggerland)（academic）：頁面寫北海南部與英吉利海峽的多格蘭地景在8000多年前被淹沒。
- [Archaeology（AIA）：Mapping a Vanished Landscape（Doggerland）](https://archaeology.org/issues/march-april-2022/letters-from/doggerland-mesolithic-submerged-landscape/)（reference）：頁面寫多格蘭曾是狩獵採集者的家園，約8000年前沒入北海。

#### 舊石器時代（長濱文化） × 西班牙／葡萄牙
- [UNESCO 世界遺產：Cave of Altamira and Palaeolithic Cave Art of Northern Spain](https://whc.unesco.org/en/list/310/)（official）：頁面寫阿爾塔米拉洞窟畫由 Sanz de Sautuola 於1879年發現，北西班牙洞窟藝術屬上舊石器時代（35,000–11,000 BP），與智人出現相連。

#### 舊石器時代（長濱文化） × 美洲（北美／拉美）
- [美國國家公園管理局（NPS）：Paleo-Indian Period, 10,000 to 14,500 Years Ago](https://www.nps.gov/articles/000/paleo-indian-period-10-000-to-14-500-years-ago.htm)（official）：頁面標題與內文寫古印地安人約在1萬至1.45萬年前，祖先經白令陸橋進入美洲。

#### 新石器時代（大坌坑、圓山、卑南） × 中國
- [Smithsonian 國立亞洲藝術博物館：Qin dynasty (221–206 BCE)](https://asia-archive.si.edu/learn/for-educators/teaching-china-with-the-smithsonian/explore-by-dynasty/qin-dynasty/)（official）：頁面標題與首段寫戰國末期秦國併吞他國，建立秦朝（前221–前206年）。

#### 新石器時代（大坌坑、圓山、卑南） × 日本
- [京都國立博物館（kyohaku.go.jp）：Dotaku and the Yayoi Period](https://www.kyohaku.go.jp/eng/learn/home/dictio/kouko/45dotaku/)（official）：頁面寫彌生時代約前3世紀至公元3世紀，水稻耕作普及，社會由狩獵採集轉向農耕。

#### 新石器時代（大坌坑、圓山、卑南） × 韓國／朝鮮
- [EBSCO Research Starters：Korea in the Ancient World](https://www.ebsco.com/research-starters/history/korea-ancient-world/)（reference）：頁面寫新石器時代（前6000–前1000年）至三國時代的朝鮮半島古代史概況。 【格內未驗證：古朝鮮傳統紀年前2333、衛滿朝鮮約前194–前108】

#### 新石器時代（大坌坑、圓山、卑南） × 東南亞（菲律賓／印尼）
- [PMC / PNAS 系：Early Austronesians: Into and Out Of Taiwan（Delfin 等，菲律賓大學與清華大學作者）](https://pmc.ncbi.nlm.nih.gov/articles/PMC3951936/)（academic）：摘要寫南島語族約6000年前抵台，約4000年前離開台灣擴散到島嶼東南亞，與考古上約4000年前接觸菲律賓一致。 【格內未驗證：越南東山文化（約前700起）】

#### 新石器時代（大坌坑、圓山、卑南） × 英國
- [English Heritage：Stonehenge history](https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/history/)（official）：頁面寫約前3000年挖出環形壕溝，石圈約前2500年（晚新石器時代）豎立。
- [English Heritage：Introduction to Roman Britain](https://www.english-heritage.org.uk/learn/story-of-england/romans/introduction)（official）：頁面寫凱撒於前55年首次偵察性入侵，前54年再度進攻並降服英格蘭東南部主要部落。

#### 新石器時代（大坌坑、圓山、卑南） × 法國
- [法國文化部（archeologie.culture.gouv.fr）：Alésia](https://archeologie.culture.gouv.fr/sources-archeologie/en/glossary/alesia)（official）：頁面寫阿萊西亞由維欽托利與高盧聯軍防守，是前52年高盧戰爭的決定性戰役，由凱撒獲勝。

#### 新石器時代（大坌坑、圓山、卑南） × 荷蘭
- [荷蘭官方旅遊（holland.com）：Hunebedden](https://www.holland.com/global/tourism/visit-the-netherlands/countryside-escapes/natural-areas/hunebedden)（official）：頁面寫漏斗杯文化成員約5000年前（約前3000年）建造巨石墓（hunebed），位於德倫特。

#### 新石器時代（大坌坑、圓山、卑南） × 西班牙／葡萄牙
- [Livius.org：Hasdrubal Barca](https://www.livius.org/articles/person/hasdrubal-3-barca/)（reference）：頁面寫前218年漢尼拔越過埃布羅河，是第二次布匿戰爭開端，羅馬開闢伊比利第二戰線。
- [Livius.org：Appian, The Punic Wars 2](https://www.livius.org/sources/content/appian/appian-the-punic-wars/appian-the-punic-wars-2/)（reference）：古典史料譯文寫迦太基入侵西班牙、漢尼拔入義大利，羅馬將領 Scipio 兄弟在西班牙作戰。
- [UNESCO：Archaeological Ensemble of Tarraco](https://whc.unesco.org/en/list/875/)（official）：頁面寫塔拉科是伊比利半島最早、最古老的羅馬聚落，建於共和時期（前3世紀）。

#### 新石器時代（大坌坑、圓山、卑南） × 美洲（北美／拉美）
- [美國國家地理教育：Olmec Civilization](https://education.nationalgeographic.org/resource/olmec-civilization)（reference）：頁面寫考古學者將特萬特佩克地峽北半部約前1200–前500年的遺物歸為奧爾梅克社會。
- [EBSCO Research Starters：Olmec Civilization](https://www.ebsco.com/research-starters/arts-and-entertainment/olmec-civilization/)（reference）：頁面寫奧爾梅克以巨大石雕頭像等紀念性建築聞名。 【格內未驗證：查文文化約前900–前200】

#### 金屬器時代（十三行、靜浦） × 中國
- [Smithsonian 國立亞洲藝術博物館：Song dynasty (960–1279)](https://asia-archive.si.edu/learn/for-educators/teaching-china-with-the-smithsonian/explore-by-dynasty/song-dynasty/)（official）：頁面寫趙匡胤建立宋朝（960–1279），自任第一位皇帝太祖。
- [Smithsonian 國立亞洲藝術博物館：Yuan dynasty](https://asia-archive.si.edu/learn/for-educators/teaching-china-with-the-smithsonian/explore-by-dynasty/yuan-dynasty/)（official）：頁面寫忽必烈（約1215–約1294）於1271年宣布建立元朝。 【格內未驗證：元世祖忽必烈1260–1294；明成祖1402–1424】

#### 金屬器時代（十三行、靜浦） × 日本
- [哥倫比亞大學 Asia for Educators：Japan timeline](https://afe.easia.columbia.edu/timelines/japan_timeline.htm)（academic）：年表寫平安時代794–1185、鎌倉時代1185–1333（武家政權始）、足利（室町）時代1336–1573。
- [日本國土交通省九州地方整備局：Introduction of Firearms](https://www.qsr.mlit.go.jp/suishin/story2019/english/03_8.html)（official）：頁面寫1543年葡萄牙人乘漂流船抵種子島，首度將火繩槍傳入日本。 【格內未驗證：足利義滿1368–1394任將軍；源賴朝；桓武天皇遷都】

#### 金屬器時代（十三行、靜浦） × 韓國／朝鮮
- [韓國政府官方網站 Korea.net：Hangeul（Culture 專文）](https://www.korea.net/NewsFocus/Culture/view?articleId=145583)（official）：頁面寫世宗1443年命學者創制訓民正音，1446年正式頒布。
- [韓國政府官方網站 Korea.net：Hangeul（Honorary Reporters）](https://www.korea.net/NewsFocus/HonoraryReporters/view?articleId=190540)（official）：頁面寫1443年12月30日《朝鮮王朝實錄》載世宗創制28字，1446年頒布。
- [韓國國立韓文博物館：National Hangeul Museum](https://www.hangeul.go.kr/en/exhi/dailyExhibition.do)（official）：頁面寫1443年世宗創制訓民正音，1446年出版《訓民正音》說明原理。
- [哥倫比亞大學 Asia for Educators：Korea timeline](https://afe.easia.columbia.edu/timelines/korea_timeline.htm)（academic）：年表寫高麗918–1392、朝鮮1392–、世宗1418–1450在位。

#### 金屬器時代（十三行、靜浦） × 東南亞（菲律賓／印尼）
- [哥倫比亞大學 Asia for Educators：1000 CE 年表頁](https://afe.easia.columbia.edu/tps/1000ce_sa.htm)（academic）：頁面寫吳哥時期（柬埔寨，有時含緬、泰、寮、越）為802至1431年。
- [UNESCO 暫定名單：Former Capital City of Majapahit Kingdom（Trowulan）](https://whc.unesco.org/en/tentativelists/5466)（official）：頁面寫特羅武蘭是麻喏巴歇王國故都，約13至15世紀間，使用超過200年。
- [EBSCO Research Starters：Ferdinand Magellan Expedition](https://www.ebsco.com/research-starters/history/ferdinand-magellan-expedition/)（reference）：頁面寫麥哲倫（約1480–1521）在菲律賓死於當地衝突，船隊由埃爾卡諾率領於1522年完成環球。 【格內未驗證：1521年麥哲倫抵達菲律賓；麻喏巴歇約1293–約1527；室利佛逝約7–13世紀】

#### 金屬器時代（十三行、靜浦） × 英國
- [English Heritage：1066 and the Norman Conquest](https://www.english-heritage.org.uk/learn/histories/1066-and-the-norman-conquest/)（official）：頁面寫1066年10月14日黑斯廷斯戰役，哈羅德陣亡，威廉得以繼承英格蘭王位。
- [英國國家檔案館：Domesday Book research guide](https://www.nationalarchives.gov.uk/help-with-your-research/research-guides/domesday-book/)（official）：頁面寫征服者威廉於1085年聖誕下令調查，記錄1066年諾曼征服後的土地。
- [英國國家檔案館：Magna Carta education resource](https://www.nationalarchives.gov.uk/education/resources/magna-carta/)（official）：頁面寫1215年約翰王同意《大憲章》，1225年亨利三世修訂。
- [English Heritage：Introduction to Roman Britain](https://www.english-heritage.org.uk/learn/story-of-england/romans/introduction)（official）：頁面寫克勞狄烏斯於公元43年入侵不列顛。
- [英國王室官網 royal.uk：Alfred 'The Great' (r. 871-899)](https://www.royal.uk/alfred-great-r-871-899)（official）：頁面標題與內文寫阿爾弗雷德在位871–899年，並寫871年阿什當戰役擊敗維京軍。

#### 金屬器時代（十三行、靜浦） × 法國
- [EBSCO Research Starters：Charlemagne](https://www.ebsco.com/research-starters/biography/charlemagne/)（reference）：頁面寫800年查理曼由教宗利奧三世加冕為皇帝。
- [BBC History：British History in depth: The Hundred Years War](https://www.bbc.com/history/british/middle_ages/hundred_years_war_01.shtml)（reference）：頁面寫傳統上英法百年戰爭自1337年至1453年，1337年因腓力六世沒收阿基坦引發，1453年英軍失去法國大部分領地。
- [Encyclopedia.com：Hundred Years War](https://www.encyclopedia.com/history/modern-europe/wars-and-battles/hundred-years-war)（reference）：頁面寫百年戰爭指1337–1453年英法敵對，1453年英軍被逐出加斯科涅。 【格內未驗證：克洛維一世、法蘭索瓦一世】

#### 金屬器時代（十三行、靜浦） × 荷蘭
- [阿姆斯特丹國立博物館（Rijksmuseum）：De Sint-Elisabethsvloed（SK-A-3147-B）](https://www.rijksmuseum.nl/nl/collectie/object/De-Sint-Elisabethsvloed--f9caaa65ebb369e1731f57e9b4c97e3d)（official）：館藏說明寫1421年11月18至19日夜間荷蘭大片地區被淹，多德雷赫特一帶23個村莊沉沒、約2000人死亡。
- [Biesbosch MuseumEiland：Sint Elisabethsvloed](https://www.museum.nl/en/biesbosch-museumeiland/showpiece/sint-elisabethsvloed)（reference）：頁面寫1421年洪水使Groote Waard變成內海，是比斯博斯（Biesbosch）形成的起點。 【格內未驗證：勃艮第公爵、查理五世1515年起統治低地】

#### 金屬器時代（十三行、靜浦） × 西班牙／葡萄牙
- [EBSCO Research Starters：The Fall of Granada](https://www.ebsco.com/research-starters/history/fall-granada/)（reference）：頁面寫天主教雙王自1482年起對格拉納達發動戰爭，1492年1月1日末代君主 Boabdil 投降，結束西班牙穆斯林統治。
- [EBSCO Research Starters：Vasco da Gama Rounds the Cape of Good Hope](https://www.ebsco.com/research-starters/history/vasco-da-gama-rounds-cape-good-hope/)（reference）：頁面寫達伽馬1497年7月8日自里斯本出發，1498年5月20日抵達印度卡利卡特。 【格內未驗證：711年穆斯林入侵；曼努埃爾一世1495–1521；哥倫布1492】

#### 金屬器時代（十三行、靜浦） × 美洲（北美／拉美）
- [EBSCO Research Starters：Cortés Takes Aztec Capital](https://www.ebsco.com/research-starters/history/cortes-takes-aztec-capital/)（reference）：頁面寫1521年8月13日科爾特斯攻占阿茲特克首都特諾奇提特蘭。
- [EBSCO Research Starters：Pizarro Conquers the Incas in Peru](https://www.ebsco.com/research-starters/history/pizarro-conquers-incas-peru/)（reference）：頁面寫1532年皮薩羅俘虜阿塔瓦爾帕，阿塔瓦爾帕在位1532–1533，1533年初佩德羅攻掠帕查卡馬克。
- [EBSCO Research Starters：Ancient Maya](https://www.ebsco.com/research-starters/history/ancient-maya/)（reference）：頁面寫瑪雅古典期（300–900年）為文明高峰，約900年衰落。 【格內未驗證：阿茲特克1428起、印加約1438起、哥倫布1492】

#### 歐洲人初見福爾摩沙 × 中國
- [哥倫比亞大學 Asia for Educators：中國年表](https://afe.easia.columbia.edu/timelines/china_timeline.htm)（academic）：年表列「1368-1644 Ming Dynasty」與「1644-1912 Qing」
- [EBSCO Research Starters：Longqing Emperor](https://www.ebsco.com/research-starters/history/longqing/)（reference）：頁面寫明隆慶帝1567–1572在位，解除民間海外貿易禁令、減少沿海海盜
- [EBSCO Research Starters：Wanli](https://www.ebsco.com/research-starters/history/wanli/)（reference）：頁面寫明萬曆帝為明朝皇帝，1572–1620在位

#### 歐洲人初見福爾摩沙 × 日本
- [哥倫比亞大學 Asia for Educators：日本年表](https://afe.easia.columbia.edu/timelines/japan_timeline.htm)（academic）：年表列「1568-1598 內戰/統一」「1600-1867 Tokugawa (Edo) Period」
- [EBSCO Research Starters：Toyotomi Hideyoshi](https://www.ebsco.com/research-starters/history/toyotomi-hideyoshi/)（reference）：頁面寫明秀吉1592、1597年兩度出兵朝鮮，1598年去世
- [EBSCO Research Starters：Tokugawa Ieyasu](https://www.ebsco.com/research-starters/history/tokugawa-ieyasu/)（reference）：頁面寫明家康1603年受任征夷大將軍、重建幕府
- [EBSCO Research Starters：Oda Nobunaga](https://www.ebsco.com/research-starters/history/oda-nobunaga/)（reference）：頁面寫明信長1568年入京、1582年本能寺之變

#### 歐洲人初見福爾摩沙 × 韓國／朝鮮
- [哥倫比亞大學 Asia for Educators：韓國年表](https://afe.easia.columbia.edu/timelines/korea_timeline.htm)（academic）：年表列「1392-1897 Choson Dynasty」「1592-1598 Imjin Wars (Hideyoshi Invasions)」
- [EBSCO Research Starters：Toyotomi Hideyoshi（旁證壬辰倭亂）](https://www.ebsco.com/research-starters/history/toyotomi-hideyoshi/)（reference）：頁面寫明秀吉1592年入侵朝鮮、遭遇朝鮮人頑強抵抗

#### 歐洲人初見福爾摩沙 × 東南亞（菲律賓／印尼）
- [EBSCO Research Starters：Miguel López de Legazpi](https://www.ebsco.com/research-starters/history/miguel-lopez-de-legazpi/)（reference）：頁面寫明黎牙實比1565年抵宿霧建立Villa San Miguel，1571年攻取馬尼拉
- [菲律賓國家博物館：Birds of “Old” Manila](https://www.nationalmuseum.gov.ph/2022/06/24/birds-of-old-manila/)（official）：頁面寫明1571年在Legazpi（Legaspi）領導下建立馬尼拉王城 Intramuros，成為殖民地首都

#### 歐洲人初見福爾摩沙 × 英國
- [英國王室官網 royal.uk：Elizabeth I](https://www.royal.uk/elizabeth-i)（official）：頁面寫明伊麗莎白一世1558年繼位、1588年擊敗西班牙無敵艦隊、約1599年底設立東印度公司、1603年去世，由詹姆斯一世繼位
- [EBSCO Research Starters：East India Company](https://www.ebsco.com/research-starters/history/east-india-company/)（reference）：頁面寫明東印度公司1600年由伊麗莎白一世特許狀設立
- [EBSCO Research Starters：Defeat of the Spanish Armada](https://www.ebsco.com/research-starters/history/defeat-spanish-armada/)（reference）：頁面寫明1588年擊敗西班牙無敵艦隊

#### 歐洲人初見福爾摩沙 × 法國
- [EBSCO Research Starters：St. Bartholomew's Day Massacre](https://www.ebsco.com/research-starters/history/st-bartholomews-day-massacre/)（reference）：頁面寫明1572年8月24–25日巴黎聖巴托羅繆日大屠殺
- [EBSCO Research Starters：Edict of Nantes](https://www.ebsco.com/research-starters/history/edict-nantes/)（reference）：頁面寫明亨利四世1598年頒布南特敕令
- [EBSCO Research Starters：Henry IV of France](https://www.ebsco.com/research-starters/history/henry-iv-france/)（reference）：頁面寫明亨利四世與聖巴托羅繆日屠殺及南特敕令

#### 歐洲人初見福爾摩沙 × 荷蘭
- [荷蘭國家檔案館 Nationaal Archief：VOC 檔案 1.04.02](https://www.nationaalarchief.nl/en/research/archive/1.04.02)（official）：檔案目錄標示荷蘭東印度公司（VOC）1602–1795，並含1602年3月20日的特許狀
- [EBSCO Research Starters：William the Silent](https://www.ebsco.com/research-starters/history/william-silent/)（reference）：頁面寫明沉默者威廉1568年4月發動兩次進攻對抗阿爾瓦公爵，1584年遇刺身亡

#### 歐洲人初見福爾摩沙 × 西班牙／葡萄牙
- [EBSCO Research Starters：Battle of Lepanto](https://www.ebsco.com/research-starters/history/battle-lepanto/)（reference）：頁面寫明勒班陀海戰為1571年10月7日
- [EBSCO Research Starters：Philip II of Spain](https://www.ebsco.com/research-starters/history/philip-ii-spain/)（reference）：頁面寫明腓力二世1580年取得葡萄牙王位，約1555–56年接掌統治
- [EBSCO Research Starters：Philip IV（旁證王朝延續）](https://www.ebsco.com/research-starters/history/philip-iv/)（reference）：頁面寫明腓力三世1598–1621在位

#### 歐洲人初見福爾摩沙 × 美洲（北美／拉美）
- [美國國家公園署 Jamestown：History & Culture](https://www.nps.gov/jame/learn/historyculture/index.htm)（official）：頁面寫明1607年英國以維吉尼亞公司建立詹姆斯鎮，為第一個永久殖民地
- [EBSCO Research Starters：St. Augustine, Florida](https://www.ebsco.com/research-starters/history/st-augustine-florida/)（reference）：頁面寫明聖奧古斯丁1565年由西班牙人建立
- [EBSCO Research Starters：New Spain](https://www.ebsco.com/research-starters/history/new-spain/)（reference）：頁面寫明1535年西班牙國王頒令成立新西班牙總督轄區

#### 荷西時期 × 中國
- [哥倫比亞大學 Asia for Educators：中國年表](https://afe.easia.columbia.edu/timelines/china_timeline.htm)（academic）：年表列「1368-1644 Ming Dynasty」與「1644-1912 Qing」
- [EBSCO Research Starters：Shunzhi Emperor](https://www.ebsco.com/research-starters/history/shunzhi/)（reference）：頁面寫明1644年清軍與吳三桂占北京，福臨以順治為年號即位
- [EBSCO Research Starters：Chongzhen Emperor](https://www.ebsco.com/research-starters/history/chongzhen/)（reference）：頁面寫明崇禎1627年即位、1644年4月自縊

#### 荷西時期 × 日本
- [nippon.com：Foreign Relations in Early Modern Japan: Exploding the Myth of National Seclusion](https://www.nippon.com/en/articles/-/13190)（reference）：文章談德川幕府鎖國；寫明1635年限制海外航行、1637–38島原之亂、1639年驅逐葡萄牙船，1630年代起荷蘭商館長須赴江戶
- [哥倫比亞大學 Asia for Educators：日本年表](https://afe.easia.columbia.edu/timelines/japan_timeline.htm)（academic）：年表列「1568-1598 內戰/統一」「1600-1867 Tokugawa (Edo) Period」
- [EBSCO Research Starters：Tokugawa Tsunayoshi（旁證將軍序列）](https://www.ebsco.com/research-starters/history/tokugawa-tsunayoshi/)（reference）：頁面寫明家綱1651–1680在任

#### 荷西時期 × 韓國／朝鮮
- [哥倫比亞大學 Asia for Educators：韓國年表](https://afe.easia.columbia.edu/timelines/korea_timeline.htm)（academic）：年表列「1392-1897 Choson Dynasty」「1592-1598 Imjin Wars (Hideyoshi Invasions)」
- [EBSCO Research Starters：Abahai (Hong Taiji)](https://www.ebsco.com/research-starters/history/abahai/)（reference）：頁面寫明皇太極1636年5月14日稱帝、國號大清，並率軍入朝鮮迫使朝鮮王臣服

#### 荷西時期 × 東南亞（菲律賓／印尼）
- [荷蘭國家博物館 Rijksmuseum：總督 Jan Pietersz Coen](https://www.rijksmuseum.nl/nl/collectie/object/Gouverneur-generaal-Jan-Pietersz-Coen--be72e4019f4ffbca515a4f05461fbfda)（reference）：頁面（荷文）寫明總督Coen於1619年建立巴達維亞
- [荷蘭國家博物館 Rijksmuseum：De wapens van de VOC en Batavia](https://www.rijksmuseum.nl/nl/collectie/object/De-wapens-van-de-VOC-en-Batavia--c168a0bb084734e9c6a9bc0ee5c4319e)（reference）：頁面寫明Coen將Jacatra改名Batavia並建城堡與倉庫
- [EBSCO Research Starters：Manila galleon](https://www.ebsco.com/research-starters/history/manila-galleon/)（reference）：頁面寫明西班牙馬尼拉大帆船在菲律賓與墨西哥間航行1565–1815

#### 荷西時期 × 英國
- [EBSCO Research Starters：English Civil Wars](https://www.ebsco.com/research-starters/history/english-civil-wars/)（reference）：頁面寫明內戰為1642–1651年
- [EBSCO Research Starters：Charles I](https://www.ebsco.com/research-starters/history/charles-i/)（reference）：頁面寫明查理一世1649年1月30日被處決
- [EBSCO Research Starters：Oliver Cromwell](https://www.ebsco.com/research-starters/history/oliver-cromwell/)（reference）：頁面寫明克倫威爾1653年12月出任護國公，1658年去世

#### 荷西時期 × 法國
- [EBSCO Research Starters：Louis XIV](https://www.ebsco.com/research-starters/history/louis-xiv/)（reference）：頁面寫明1648–1653年投石黨之亂，由馬薩林平定，路易十四早年受其輔導
- [EBSCO Research Starters：Anne of Austria](https://www.ebsco.com/research-starters/history/anne-austria/)（reference）：頁面寫明1648–1653年投石黨戰爭期間王太后攝政

#### 荷西時期 × 荷蘭
- [EBSCO Research Starters：Peace of Westphalia](https://www.ebsco.com/research-starters/history/peace-westphalia/)（reference）：頁面寫明1648年10月24日於奧斯納布呂克與明斯特簽訂威斯特伐利亞和約
- [EBSCO Research Starters：Dutch West India Company](https://www.ebsco.com/research-starters/history/dutch-west-india-company/)（reference）：頁面寫明荷蘭西印度公司1621年成立

#### 荷西時期 × 西班牙／葡萄牙
- [基隆市政府：History](https://www.klcg.gov.tw/en/klcg2/3280.html)（official）：頁面寫明1626年西班牙人從呂宋來到基隆和平島建聖薩爾瓦多城，1642年被荷蘭人占領
- [EBSCO Research Starters：Philip IV of Spain](https://www.ebsco.com/research-starters/history/philip-iv/)（reference）：頁面寫明腓力四世1621–1665在位，1640年葡萄牙恢復獨立
- [EBSCO Research Starters：John IV of Portugal](https://www.ebsco.com/research-starters/history/john-iv/)（reference）：頁面寫明若昂四世1640年12月15日即位恢復葡萄牙獨立，1656年去世

#### 荷西時期 × 美洲（北美／拉美）
- [紐約州立博物館 NYSM：Fort Orange](https://nysm.nysed.gov/exhibitions/ongoing/fort-orange)（official）：頁面寫明Fort Orange為新尼德蘭第一個永久荷蘭據點，西印度公司1624年建於今奧爾巴尼（哈德遜河）
- [美國國家公園署 Saint Paul’s Church NHS：New Netherland](https://home.nps.gov/sapa/planyourvisit/new-netherland-the-dutch-commercial-colony.htm)（official）：頁面寫明新尼德蘭1621年作為荷蘭西印度公司商業殖民地設立，沿哈德遜河發展
- [紐約市檔案局 DORIS：New Netherland](https://www.archives.nyc/blog/tag/New+Netherland)（official）：頁面寫明首批殖民者1624年抵Fort Orange，1626年移居曼哈頓並稱新阿姆斯特丹

#### 鄭氏時期 × 中國
- [EBSCO Research Starters：Kangxi Emperor](https://www.ebsco.com/research-starters/history/kangxi/)（reference）：頁面寫明康熙1661年繼位（時年7歲）、1722年去世
- [EBSCO Research Starters：Rebellion of the Three Feudatories](https://www.ebsco.com/research-starters/history/rebellion-three-feudatories/)（reference）：頁面寫明三藩之亂1673年12月起、1681年平定

#### 鄭氏時期 × 日本
- [EBSCO Research Starters：Tokugawa Tsunayoshi](https://www.ebsco.com/research-starters/history/tokugawa-tsunayoshi/)（reference）：頁面寫明綱吉於1680年家綱去世後繼任將軍，1709年去世；家綱1651–1680在任

#### 鄭氏時期 × 韓國／朝鮮
- [哥倫比亞大學 Asia for Educators：韓國年表](https://afe.easia.columbia.edu/timelines/korea_timeline.htm)（academic）：年表列「1392-1897 Choson Dynasty」「1592-1598 Imjin Wars (Hideyoshi Invasions)」

#### 鄭氏時期 × 東南亞（菲律賓／印尼）
- [EBSCO Research Starters：Manila galleon](https://www.ebsco.com/research-starters/history/manila-galleon/)（reference）：頁面寫明西屬菲律賓大帆船貿易1565–1815（僅支持西屬菲律賓部分）

#### 鄭氏時期 × 英國
- [EBSCO Research Starters：Charles II of England](https://www.ebsco.com/research-starters/history/charles-ii-england/)（reference）：頁面寫明查理二世1660年復辟、1685年2月6日去世
- [EBSCO Research Starters：Great Plague of London](https://www.ebsco.com/research-starters/history/great-plague-london/)（reference）：頁面寫明倫敦大瘟疫1665–1666年
- [EBSCO Research Starters：Great Fire of London](https://www.ebsco.com/research-starters/history/great-fire-london/)（reference）：頁面寫明倫敦大火1666年9月

#### 鄭氏時期 × 法國
- [EBSCO Research Starters：Palace of Versailles](https://www.ebsco.com/research-starters/history/palace-versailles/)（reference）：頁面寫明路易十四1682年將宮廷遷往凡爾賽
- [EBSCO Research Starters：Louis XIV](https://www.ebsco.com/research-starters/history/louis-xiv/)（reference）：頁面寫明路易十四親政、建凡爾賽宮、絕對君主

#### 鄭氏時期 × 荷蘭
- [EBSCO Research Starters：William III](https://www.ebsco.com/research-starters/history/william-iii/)（reference）：頁面寫明1672年路易十四入侵聯省，德維特政策崩潰，威廉三世出任執政

#### 鄭氏時期 × 西班牙／葡萄牙
- [EBSCO Research Starters：John IV of Portugal](https://www.ebsco.com/research-starters/history/john-iv/)（reference）：頁面寫明西班牙1668年以里斯本條約承認葡萄牙獨立
- [EBSCO Research Starters：Charles II of Spain](https://www.ebsco.com/research-starters/history/charles-ii-spain/)（reference）：頁面寫明卡洛斯二世1665–1700在位

#### 鄭氏時期 × 美洲（北美／拉美）
- [EBSCO Research Starters：Pueblo Revolt](https://www.ebsco.com/research-starters/history/pueblo-revolt/)（reference）：頁面寫明普韋布洛起義1680年8月10日爆發，驅逐西班牙人
- [EBSCO Research Starters：Peter Stuyvesant](https://www.ebsco.com/research-starters/history/peter-stuyvesant/)（reference）：頁面寫明1664年英國奪取新阿姆斯特丹並改名紐約

#### 清治時期 × 中國
- [美國國務院歷史學家辦公室：The Opening to China Part I: the First Opium War, the United States, and the Treaty of Wangxia, 1839–1844](https://history.state.gov/milestones/1830-1860/china-1)（official）：頁面寫明南京條約於1842年結束第一次鴉片戰爭。
- [哥倫比亞大學 Asia for Educators](https://afe.easia.columbia.edu/main_pop/kpct/kp_1750-1919.htm)（academic）：關鍵年表列「1894-95 Sino-Japanese War」並列鴉片戰爭為中國面對西方衝擊的重要事件。
- [Encyclopedia.com：Shimonoseki, Treaty of](https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/shimonoseki-treaty)（reference）：頁面寫明1895年4月17日下關條約結束第一次中日戰爭（1894–1895）。

#### 清治時期 × 日本
- [美國國務院歷史學家辦公室：The United States and the Opening to Japan, 1853](https://history.state.gov/milestones/1830-1860/opening-to-japan)（official）：頁面寫明1853年7月佩里准將抵達日本，並寫明天皇在1868年明治維新取得正式統治權。
- [哥倫比亞大學 Asia for Educators](https://afe.easia.columbia.edu/timelines/japan_timeline.htm)（academic）：年表列「Modern Period 1868-1912 Meiji Restoration / Meiji Era」。

#### 清治時期 × 韓國／朝鮮
- [韓國學中央研究院 AKS Korea100：Japan Wins the First Port-Opening Pact of Joseon in 1876](https://dhlab.aks.ac.kr/Korea100/wiki/index.php/Draft_The_Opening_of_Joseon)（academic）：頁面寫明朝鮮因日本武力施壓簽訂江華條約而開港，標題為1876年。
- [Korea.net（韓國政府官網）：Gov't to commemorate Donghak Peasant Revolution for 1st time](https://www.korea.net/NewsFocus/Society/view?articleId=170844)（official）：文中寫明東學農民革命發起於1894年。
- [哥倫比亞大學 Asia for Educators](https://afe.easia.columbia.edu/timelines/korea_timeline.htm)（academic）：年表列「1724-1800 Reigns of Yongjo and Chongjo」，與格子英祖、正祖的年代相符。

#### 清治時期 × 東南亞（菲律賓／印尼）
- [菲律賓社會科學理事會 PSSC：British-Philippine Relations (PDF)](https://pssc.org.ph/wp-content/pssc-archives/Philippine%20Migration%20Research%20Network/In%20de%20Olde%20Worlde--Views%20of%20Filipino%20Migrants%20in%20Europe/British-Philippine%20Relations.pdf)（reference）：文中寫明1762年英軍（Cornish、Draper）占領馬尼拉，1763年巴黎條約後歸還西班牙。
- [Ulbe Bosma, 'The Cultivation System (1830-1870) and its private entrepreneurs on colonial Java', Journal of Southeast Asian Studies (2007, doi:10.1017/S0022463407000045)](https://www.wistorian.com/uploads/1/0/7/8/107849133/the_cultivation_system_and_liberal_policy.pdf)（academic）：論文標題與內文寫明爪哇強制種植制度1830–1870。（讀取的是作者PDF轉載檔）

#### 清治時期 × 英國
- [英國王室官網 royal.uk：William III (r. 1689-1702) and Mary II (r. 1689-1694)](https://www.royal.uk/william-and-mary)（official）：頁面標題寫明威廉三世、瑪麗二世1689年起在位，內文討論「Glorious Revolution」。
- [英國王室官網 royal.uk：Queen Anne](https://www.royal.uk/queen-anne)（official）：頁面寫明1707年聯合議會在西敏開會，英格蘭與蘇格蘭合併。
- [英國王室官網 royal.uk：George I (r. 1714-1727)](https://www.royal.uk/george-i)（official）：頁面標題寫明喬治一世1714年起在位，依1701年《王位繼承法》繼位。
- [英國王室官網 royal.uk：Victoria (r. 1837-1901)](https://www.royal.uk/queen-victoria)（official）：頁面標題寫明維多利亞在位1837–1901。

#### 清治時期 × 法國
- [美國國務院歷史學家辦公室：The United States and the French Revolution, 1789–1799](https://history.state.gov/milestones/1784-1800/french-rev)（official）：頁面標題與內文寫明法國大革命1789年起，路易十六1793年1月21日被處決。
- [美國國務院歷史學家辦公室：French Intervention in Mexico and the American Civil War, 1862–1867](https://history.state.gov/milestones/1861-1865/french-intervention)（official）：頁面寫明1862年拿破崙三世在位時干預墨西哥。

#### 清治時期 × 荷蘭
- [荷蘭王室 royal-house.nl：King Willem I (1772-1843)](https://www.royal-house.nl/topics/history/kings-and-queens/king-willem-i-1772-1843)（official）：頁面寫明威廉一世是荷蘭王國第一位國王，1815年3月16日接受王位、1815年9月21日於布魯塞爾即位。
- [烏特勒支大學論文 'Envisioning ...' (dspace.library.uu.nl PDF)](https://dspace.library.uu.nl/bitstream/handle/1874/390900/envisioning.pdf?isAllowed=y&sequence=1)（academic）：文中寫明Batavian Revolution（1795–1801），荷蘭共和國轉為巴達維亞革命政權。
- [阿姆斯特丹大學 UvA 論文：Door gelijkheid gegrepen (Rutjes, 2012)](https://pure.uva.nl/ws/files/2985783/145808_10.pdf)（academic）：摘要寫明巴達維亞共和國（1795-1806）的政治辯論。

#### 清治時期 × 西班牙／葡萄牙
- [美國地質調查所 USGS：Far field tsunami simulations of the 1755 Lisbon earthquake (Marine Geology 2009)](https://pubs.usgs.gov/publication/70036556)（official）：摘要寫明1755年11月1日里斯本大地震，矩震級8.5–9.0，為歐洲史上最具破壞力地震。
- [EBSCO Research Starters：Treaty of Utrecht](https://www.ebsco.com/research-starters/religion-and-philosophy/treaty-utrecht/)（reference）：頁面寫明西班牙王位繼承戰爭始於1701年（查理二世死後），1713年烏特勒支條約、1714年拉施塔特與巴登條約結束戰事，並列腓力五世為關鍵人物。

#### 清治時期 × 美洲（北美／拉美）
- [美國國務院歷史學家辦公室：The Declaration of Independence, 1776](https://history.state.gov/milestones/1776-1783/declaration)（official）：頁面標題寫明1776年獨立宣言。
- [美國國務院歷史學家辦公室：Washington's Farewell Address, 1796](https://history.state.gov/milestones/1784-1800/washington-farewell)（official）：頁面寫明華盛頓1796年告別演說（總統任期內）。
- [美國國務院歷史學家辦公室：1861–1865: The Civil War and International Diplomacy](https://history.state.gov/milestones/1861-1865/foreword)（official）：頁面標題寫明美國內戰1861–1865。
- [美國國務院歷史學家辦公室：The Monroe Doctrine](https://history.state.gov/milestones/1801-1829/monroe)（official）：頁面寫明新獨立的拉丁美洲國家與歐洲殖民勢力的關係。

#### 日治時期 × 中國
- [美國國務院歷史學家辦公室：The Chinese Revolution of 1911](https://history.state.gov/milestones/1899-1913/chinese-rev)（official）：頁面寫明1912年2月清帝退位、清朝被推翻後建立中華民國。
- [美國國務院歷史學家辦公室：Japan, China, the United States and the Road to Pearl Harbor, 1937–41](https://history.state.gov/milestones/1937-1945/pearl-harbor)（official）：頁面寫明1937年起中日衝突升高。
- [哥倫比亞大學 Asia for Educators](https://afe.easia.columbia.edu/main_pop/kpct/kp_1900-1950.htm)（academic）：年表寫明「1937-1945 Japanese Invasion & occupation」、1912–1949 民國時期。

#### 日治時期 × 日本
- [美國國務院歷史學家辦公室：The Treaty of Portsmouth and the Russo-Japanese War, 1904–1905](https://history.state.gov/milestones/1899-1913/portsmouth-treaty)（official）：頁面標題寫明日俄戰爭1904–1905與朴茨茅斯條約。
- [美國國務院歷史學家辦公室：Occupation and Reconstruction of Japan, 1945–52](https://history.state.gov/milestones/1945-1952/japan-reconstruction)（official）：頁面寫明波茨坦宣言要求日本無條件投降，1945年8月目標達成；9月起盟軍占領。

#### 日治時期 × 韓國／朝鮮
- [Korea.net（韓國政府官網）：3 recommended spots to see vestiges of 1919 movement](https://www.korea.net/NewsFocus/Culture/view?articleId=247601)（official）：文中寫明1919年3月1日三一獨立運動，抗議日本殖民統治。
- [Asia-Pacific Journal: Japan Focus：The 1919 Independence Movement in Korea and Interconnected East Asia (Baik)](https://apjjf.org/2021/21/baik)（academic）：論文寫明1897年建立大韓帝國（Daehan Empire）、1910年遭日本強行併吞、1919年三一運動。
- [哥倫比亞大學 Asia for Educators](https://afe.easia.columbia.edu/timelines/korea_timeline.htm)（academic）：年表列「1910-1945 Japanese colonial rule」。

#### 日治時期 × 東南亞（菲律賓／印尼）
- [菲律賓國家文化藝術委員會 NCCA（Internet Archive存檔）：Andres Bonifacio and the 1896 Revolution](https://web.archive.org/web/20170211184657/http:/ncca.gov.ph/about-culture-and-arts/in-focus/andres-bonifacio-and-the-1896-revolution/)（official）：頁面寫明1896年Katipunan召開全國會議並發動革命。
- [美國國務院歷史學家辦公室：The Spanish-American War, 1898](https://history.state.gov/milestones/1866-1898/spanish-american-war)（official）：頁面寫明西班牙放棄古巴，並將關島、波多黎各、菲律賓讓與美國（1898）。
- [美國國務院歷史學家辦公室：Decolonization of Asia and Africa, 1945–1960](https://history.state.gov/milestones/1945-1952/asia-and-africa)（official）：頁面寫明印尼對荷蘭的獨立鬥爭（1945–50），並提及民族主義者曾與日本作戰。

#### 日治時期 × 英國
- [英國王室官網 royal.uk：Edward VII (r.1901-1910)](https://www.royal.uk/edward-vii)（official）：頁面標題寫明愛德華七世在位1901–1910。
- [英國王室官網 royal.uk：George V (r. 1910-1936)](https://www.royal.uk/george-v)（official）：頁面標題寫明喬治五世在位1910–1936，內文寫明1914年第一次世界大戰爆發。
- [英國王室官網 royal.uk：George VI (r.1936-1952)](https://www.royal.uk/george-vi)（official）：頁面標題寫明喬治六世在位1936–1952，並寫明與戰時首相邱吉爾合作。

#### 日治時期 × 法國
- [巴黎市檔案館 Archives de Paris：Paris en guerre, Paris occupé, Paris libéré (1939-1945)](https://archives.paris.fr/offre-pedagogique/ressources-pedagogiques/paris-en-guerre-paris-occupe-paris-libere-1939-1945)（official）：頁面寫明1940年6月德軍進入巴黎，第三共和被視為戰敗責任方，維琪政權成立。
- [巴黎市檔案館 Archives de Paris：Été 1944-1945, combats de la Libération](https://archives.paris.fr/offre-pedagogique/ressources-pedagogiques/paris-en-guerre-paris-occupe-paris-libere-1939-1945/ete-1944-1945-combats-de-la-liberation-nouveaux-pouvoirs-et-victoire-des-allies)（official）：頁面寫明解放戰鬥始於8月19日，1944年8月25日占領當局投降；戴高樂領導的臨時政府。

#### 日治時期 × 荷蘭
- [阿姆斯特丹大學 UvA 論文：The Hunger Winter: Fighting famine in the occupied Netherlands, 1944-1945 (de Zwarte, 2018)](https://pure.uva.nl/ws/files/21698086/Thesis.pdf)（academic）：論文標題與內文寫明1940年5月荷蘭敗於納粹德國、1940–45占領，以及1944–1945饑餓之冬。
- [荷蘭人口研究所 NIDI：The Dutch Famine of 1944-45 as a Human Laboratory (Lumey, 2013) PDF](https://nidi.nl/shared/content/output/2013/lumey-2013-nutrition-health-famine.pdf)（academic）：章節標題寫明1944–45荷蘭饑荒。

#### 日治時期 × 西班牙／葡萄牙
- [美國大屠殺紀念博物館 USHMM：Spanish Civil War](https://encyclopedia.ushmm.org/content/en/article/spanish-civil-war)（official）：頁面寫明西班牙內戰1936年7月17日由Mola與佛朗哥發動叛變開始（1936–39）。
- [美國國務院歷史學家辦公室：The Spanish-American War, 1898](https://history.state.gov/milestones/1866-1898/spanish-american-war)（official）：頁面寫明1898年戰後西班牙放棄古巴並讓出關島、波多黎各、菲律賓。

#### 日治時期 × 美洲（北美／拉美）
- [美國國務院歷史學家辦公室：Building the Panama Canal, 1903–1914](https://history.state.gov/milestones/1899-1913/panama-canal)（official）：頁面寫明老羅斯福任內完成巴拿馬運河，標題寫明1903–1914。
- [美國國務院歷史學家辦公室：Japan, China, the United States and the Road to Pearl Harbor, 1937–41](https://history.state.gov/milestones/1937-1945/pearl-harbor)（official）：頁面寫明1941年12月7日日機轟炸珍珠港，次日美國對日宣戰。
- [美國國務院歷史學家辦公室：U.S. Entry into World War I, 1917](https://history.state.gov/milestones/1914-1920/wwi)（official）：頁面寫明1917年4月2日威爾遜向國會請求對德宣戰。
- [美國國務院歷史學家辦公室：Good Neighbor Policy, 1933](https://history.state.gov/milestones/1921-1936/good-neighbor)（official）：頁面寫明小羅斯福就任後推行睦鄰政策（1933）。

#### 中華民國時期・戰後與戒嚴 × 中國
- [美國國務院歷史辦公室：The Chinese Revolution of 1949](https://history.state.gov/milestones/1945-1952/chinese-rev)（official）：頁面寫明1949年10月1日毛澤東宣告成立中華人民共和國，並提到國民黨蔣介石一方
- [史丹佛大學 SPICE：Introduction to the Cultural Revolution（Wayback存檔）](https://web.archive.org/web/20240306163749/https:/spice.fsi.stanford.edu/docs/introduction_to_the_cultural_revolution)（academic）：頁面寫明文化大革命為1966至1976年，起因於大躍進後毛澤東的路線
- 備註：國務院頁面支持1949年10月1日中華人民共和國成立，史丹佛頁面支持文革1966–1976；蔣中正的細節僅在前者被提及，毛澤東任期1949–1976年份未逐字核對。

#### 中華民國時期・戰後與戒嚴 × 日本
- [美國國務院歷史辦公室：Occupation and Reconstruction of Japan, 1945–52](https://history.state.gov/milestones/1945-1952/japan-reconstruction)（official）：頁面寫明1945至1952年由麥克阿瑟領導的美軍占領，並提到1947年盟軍顧問主導擬定新憲法
- 備註：頁面支持盟軍（美軍）占領期1945–1952與1947年新憲法；吉田茂與1964東京奧運未在所讀頁面中找到。

#### 中華民國時期・戰後與戒嚴 × 韓國／朝鮮
- [美國國務院歷史辦公室：The Korean War, 1950–1953](https://history.state.gov/milestones/1945-1952/korean-war)（official）：頁面寫明韓戰1950年爆發、1953年結束，並述及1945年後朝鮮半島分裂
- [哥倫比亞大學 International Journal of Korean Studies：Democratization in Korea (Stueck)](https://ciaotest.cc.columbia.edu/journals/ijoks/v2i1/index.html)（academic）：摘要寫明盧泰愚1987年6月29日宣布總統直選，為六月民主抗爭的結果
- 備註：國務院頁面支持韓戰1950–1953，哥大期刊目錄支持1987年6月29日宣言（六月抗爭成果）；李承晚、朴正熙任期未逐字核對。

#### 中華民國時期・戰後與戒嚴 × 東南亞（菲律賓／印尼）
- [美國國務院歷史辦公室：Countries – Indonesia](https://history.state.gov/countries/indonesia)（official）：頁面寫明美國於1949年12月28日承認印尼聯邦共和國，蘇卡諾為總統，印尼先前屬荷蘭主權
- [美國國務院 FRUS 1949 文件403：Batavia總領事電報](https://history.state.gov/historicaldocuments/frus1949v07p1/d403)（official）：1949年電報提到蘇卡諾當選未來印尼聯邦共和國首任總統
- [俄亥俄州立大學 Origins：The People Power Revolution, Philippines 1986](https://origins.osu.edu/milestones/people-power-revolution-philippines-1986)（academic）：頁面寫明1986年2月22至25日群眾在EDSA抗議馬可仕，馬可仕一家隨後下台
- 備註：國務院頁面支持印尼1949年底主權移轉與蘇卡諾，OSU Origins支持1986年2月EDSA人民力量革命與馬可仕下台；菲律賓1946獨立、蘇哈托1967年任期未核對。

#### 中華民國時期・戰後與戒嚴 × 英國
- [英國國家檔案館：The foundation of the NHS](https://www.nationalarchives.gov.uk/explore-the-collection/stories/the-foundation-of-the-nhs/)（official）：頁面寫明1948年7月5日NHS成立，貝文（Bevan）為衛生大臣，工黨1945年勝選後執政
- [英國政府歷史部落格：The founding of the NHS, 75 years on](https://history.blog.gov.uk/2023/07/13/the-founding-of-the-nhs-75-years-on/)（official）：頁面寫明1948年7月5日NHS成立，由首相艾德禮（Attlee）領導的政府推動
- 備註：兩個英國官方頁面支持1948年7月5日NHS成立與艾德禮政府；福克蘭戰爭（1982）因官方頁面多為403未能讀取，本格僅涵蓋NHS。

#### 中華民國時期・戰後與戒嚴 × 法國
- [法國憲法委員會：67e anniversaire de la Constitution de la Ve République](https://www.conseil-constitutionnel.fr/actualites/67e-anniversaire-de-la-constitution-de-la-ve-republique)（official）：頁面寫明1958年戴高樂回朝、第四共和結束與1958年第五共和憲法誕生經過
- [法國總統府：The Constitution of the Fifth Republic](https://www.elysee.fr/en/french-presidency/constitution-of-4-october-1958)（official）：頁面寫明第五共和依1958年10月4日憲法運作，目的在強化行政權
- 備註：兩個法國官方頁面支持1958年第五共和成立與戴高樂；1968五月風暴因找不到可讀的非政治立場來源而未涵蓋。

#### 中華民國時期・戰後與戒嚴 × 荷蘭
- [荷蘭水利局 Rijkswaterstaat：De Deltawerken](https://www.rijkswaterstaat.nl/water/waterbeheer/bescherming-tegen-het-water/waterkeringen/deltawerken)（official）：頁面述及1953年水災（Watersnoodramp）後的Deltaplan與三角洲工程，由Johan van Veen構想
- [Watersnoodmuseum：Delta Works（Wayback存檔）](https://web.archive.org/web/20210308123044/https://watersnoodmuseum.nl/en/knowledgecentre/delta-works/)（reference）：頁面寫明1953年水災後制定Delta Act與三角洲防禦體系
- 備註：兩頁支持1953年北海洪水後興建三角洲工程；朱莉安娜女王任期與1949承認印尼主權未在所讀頁面中核對。

#### 中華民國時期・戰後與戒嚴 × 西班牙／葡萄牙
- [葡萄牙國會：A construção da Democracia (1974-1976)](https://www.parlamento.pt/Parlamento/Paginas/construcao-democracia_1974-1976.aspx)（official）：頁面寫明1974年4月25日革命由武裝部隊運動（MFA）發動，終結新國家體制並開啟民主化
- [BBC History Extra：Carnation Revolution](https://www.historyextra.com/period/20th-century/carnation-revolution-guide-facts-coup-portugal-estado-novo-regime/)（reference）：頁面寫明1974年4月25日康乃馨革命推翻延續四十餘年的葡萄牙獨裁
- 備註：兩頁支持1974年葡萄牙康乃馨革命；西班牙1975年佛朗哥去世後的民主轉型找不到可讀的非維基來源，未涵蓋。

#### 中華民國時期・戰後與戒嚴 × 美洲（北美／拉美）
- [美國國務院歷史辦公室：The Cuban Missile Crisis, October 1962](https://history.state.gov/milestones/1961-1968/cuban-missile-crisis)（official）：頁面寫明1962年10月美蘇古巴飛彈危機，涉及甘迺迪與赫魯雪夫
- [NASA：Apollo 11](https://www.nasa.gov/mission/apollo-11/)（official）：頁面寫明1969年7月20日阿波羅11號登月，阿姆斯壯與艾德林登陸
- 備註：兩個官方頁面支持1962年古巴飛彈危機與1969年阿波羅11號登月；杜魯門、尼克森任期未核對。

#### 中華民國時期・民主化 × 中國
- [美國國務院歷史辦公室：Tiananmen Square, 1989](https://history.state.gov/milestones/1989-1992/tiananmen-square)（official）：頁面寫明1989年6月4日中國政府暴力鎮壓天安門廣場示威
- [香港政制及內地事務局：The Joint Declaration](https://www.cmab.gov.hk/en/issues/jd2.htm)（official）：聯合聲明寫明中國自1997年7月1日起對香港恢復行使主權
- [中國外交部（西班牙文）：中葡聯合聲明主要內容](https://www.mfa.gov.cn/esp/ljzg/xgam/200304/t20030401_928753.html)（official）：頁面寫明中國於1999年12月20日恢復對澳門行使主權，設立特別行政區
- 備註：三個官方頁面分別支持1989年天安門鎮壓、1997年7月1日香港主權移交與1999年12月20日澳門移交；江澤民、朱鎔基任期未核對。

#### 中華民國時期・民主化 × 日本
- [Nippon.com：Politics in the Heisei Era](https://www.nippon.com/en/articles/-/14604)（reference）：頁面寫明平成時代自1989年開始，天皇明仁於2019年退位
- [世界核能協會：Tokaimura Criticality Accident 1999](https://world-nuclear.org/information-library/safety-and-security/safety-of-plants/tokaimura-criticality-accident)（reference）：頁面為1999年東海村JCO臨界事故專文（內文標示1999）
- 備註：Nippon.com支持1989年起的平成時代，WNA頁面支持1999年東海村臨界事故；泡沫經濟破滅與昭和天皇逝世日期未在所讀頁面核對。

#### 中華民國時期・民主化 × 韓國／朝鮮
- [挪威諾貝爾委員會：The Nobel Peace Prize 2000 Press release](https://www.nobelprize.org/prizes/peace/2000/press-release/)（reference）：新聞稿寫明2000年諾貝爾和平獎頒給金大中，因其陽光政策與對北韓和解
- [諾貝爾獎官網：Kim Dae-jung Nobel Lecture](https://www.nobelprize.org/prizes/peace/2000/dae-jung/lecture/)（reference）：演講提到2000年6月赴平壤與金正日會面（首次南北韓高峰會）
- [美國聯邦準備銀行歷史：Asian Financial Crisis](https://www.federalreservehistory.org/essays/asian-financial-crisis)（official）：頁面寫明1997年7月亞洲金融風暴自泰國擴散，南韓受衝擊
- [Olympedia：1988 Summer Olympics](https://www.olympedia.org/editions/22)（reference）：頁面寫明1988年9月17日至10月2日於首爾舉辦奧運
- 備註：支持2000年6月南北韓高峰會與陽光政策、1997年亞洲金融風暴與1988首爾奧運；IMF救助與盧泰愚、金泳三任期未核對。

#### 中華民國時期・民主化 × 東南亞（菲律賓／印尼）
- [聯合國安理會：S/PRST/1999/27 東帝汶聲明](https://mandates.un.org/mandate/S/PRST/1999/27)（official）：聲明歡迎1999年8月30日東帝汶人民的公民諮詢成功舉行
- [聯合國維和部門：UNTAET](https://peacekeeping.un.org/mission/past/etimor/etimor.htm)（official）：頁面寫明1999年8月30日東帝汶人民以直接秘密投票表達意願
- 備註：兩個聯合國頁面支持1999年8月30日東帝汶公投；1998年蘇哈托下台及各領導人任期找不到可讀的非維基來源，未涵蓋。

#### 中華民國時期・民主化 × 英國
- [香港政制及內地事務局：The Joint Declaration](https://www.cmab.gov.hk/en/issues/jd2.htm)（official）：聯合聲明寫明英國將於1997年7月1日把香港交還中國
- [英國政府：The Belfast Agreement](https://www.gov.uk/government/publications/the-belfast-agreement)（official）：頁面寫明《貝爾法斯特協議》（即耶穌受難日協議）於1998年4月10日簽署
- [蘇格蘭議會：History of the Scottish Parliament](https://www.parliament.scot/about/history-of-the-scottish-parliament)（official）：頁面寫明依1998年蘇格蘭法成立，首次會議為1999年5月12日
- 備註：三個官方頁面支持1997年香港移交、1998年耶穌受難日協議、1999年蘇格蘭議會；威爾斯議會與布萊爾、梅傑任期未核對。

#### 中華民國時期・民主化 × 法國
- [歐盟官網：History of the EU 1990-99](https://european-union.europa.eu/principles-countries-history/history-eu/1990-99_en)（official）：頁面寫明1992年2月7日於荷蘭馬斯垂克簽署《歐洲聯盟條約》
- [歐洲央行：Joining the euro area](https://www.ecb.europa.eu/euro/changeover/html/index.en.html)（official）：頁面寫明歐元自1999年起（現金自2002年）使用，法國為首批成員
- 備註：歐盟與歐洲央行頁面支持1992年馬斯垂克條約與1999年歐元啟用（法國列為首批國）；1998世界盃與密特朗、席哈克任期未核對。

#### 中華民國時期・民主化 × 荷蘭
- [歐盟官網：History of the EU 1990-99](https://european-union.europa.eu/principles-countries-history/history-eu/1990-99_en)（official）：頁面寫明1992年2月7日於荷蘭馬斯垂克簽署《歐洲聯盟條約》
- [NRC 檔案：Dossier Ramp Enschede](https://retro.nrc.nl/W2/Lab/Enschede/)（reference）：頁面述及2000年5月13日Enschede煙火災難與Oosting委員會調查
- 備註：歐盟頁面支持1992年馬斯垂克簽署，NRC檔案支持2000年5月13日恩斯赫德煙火爆炸；NRC稱22人死亡，與一般說法23人不同但本格未寫死亡人數。

#### 中華民國時期・民主化 × 西班牙／葡萄牙
- [Olympedia：1992 Summer Olympics](https://www.olympedia.org/editions/23)（reference）：頁面寫明1992年7月25日至8月9日於巴塞隆納舉辦奧運
- [中國外交部（西班牙文）：中葡聯合聲明主要內容](https://www.mfa.gov.cn/esp/ljzg/xgam/200304/t20030401_928753.html)（official）：頁面寫明1999年12月20日澳門回歸中國
- 備註：Olympedia支持1992巴塞隆納奧運，外交部頁面支持1999年12月20日澳門移交；首相與總理任期未核對。

#### 中華民國時期・民主化 × 美洲（北美／拉美）
- [美國貿易代表署：NAFTA](https://ustr.gov/about-us/policy-offices/press-office/ustr-archives/north-american-free-trade-agreement-nafta)（official）：頁面寫明NAFTA於1994年1月1日生效
- [美國國務院歷史辦公室：The Panama Canal and the Torrijos-Carter Treaties](https://history.state.gov/milestones/1977-1980/panama-canal)（official）：頁面寫明依條約，運河於1999年12月31日移交巴拿馬
- 備註：兩個美國官方頁面支持1994年NAFTA生效與1999年12月31日巴拿馬運河移交；雷根、老布希、柯林頓任期未核對。

#### 中華民國時期・現代 × 中國
- [世界貿易組織：Accessions – China](https://www.wto.org/english/thewto_e/acc_e/a1_chine_e.htm)（official）：頁面寫明中國於2001年12月11日成為WTO第143個成員
- [Olympedia：2008 Summer Olympics](https://www.olympedia.org/editions/53)（reference）：頁面寫明2008年8月8日至24日於北京舉辦奧運
- 備註：WTO與Olympedia頁面分別支持2001年加入WTO與2008北京奧運；胡錦濤、習近平任期未核對。

#### 中華民國時期・現代 × 日本
- [NOAA NCEI：On This Day: 2011 Tohoku Earthquake and Tsunami](https://www.ncei.noaa.gov/news/day-2011-japan-earthquake-and-tsunami)（official）：頁面寫明2011年3月11日日本東北外海發生規模9.1地震與海嘯
- [日本氣象廳：2011 Great East Japan Earthquake](https://www.jma.go.jp/jma/en/News/2011_Earthquake_01.html)（official）：頁面寫明3月11日東北地方外海規模9.0地震，命名為東日本大震災
- [日本外務省外交藍皮書：From Heisei to Reiwa](https://www.mofa.go.jp/policy/other/bluebook/2020/html/feature/f0101.html)（official）：頁面寫明5月1日天皇即位，年號由平成改為令和
- 備註：NOAA與氣象廳支持2011年3月11日東日本大震災，外務省支持2019年5月1日改元令和；德仁天皇名字該頁未出現。

#### 中華民國時期・現代 × 韓國／朝鮮
- [耶魯國際法期刊：A Closer Look at the Korean Constitutional Court's Ruling on Park Geun-hye's Impeachment](https://yjil.yale.edu/posts/2017-05-18-a-closer-look-at-the-korean-constitutional-courts-ruling-on-park-geun-hyes)（academic）：文章寫明2017年3月10日憲法法院一致通過彈劾朴槿惠
- 備註：耶魯期刊支持2017年3月10日朴槿惠遭彈劾去職，韓國學中央研究院頁面支持2002年韓日共辦世界盃；盧武鉉等任期未核對。

#### 中華民國時期・現代 × 東南亞（菲律賓／印尼）
- [美國地質調查所：2005 Sumatra Tsunami Study](https://cmgds.marine.usgs.gov/data/sumatra05/index.html)（official）：頁面為2004年12月26日印度洋海嘯的蘇門答臘調查，寫明亞齊省受創最重
- [NASA：Super Typhoon Haiyan](https://science.nasa.gov/photojournal/super-typhoon-haiyan)（official）：頁面寫明海燕颱風2013年11月8日登陸菲律賓中部
- 備註：USGS支持2004年12月南亞大海嘯亞齊受創最重，NASA支持2013年11月海燕襲菲；尤多約諾、杜特蒂任期未核對。

#### 中華民國時期・現代 × 英國
- [英國國會立法：European Union (Withdrawal Agreement) Act 2020](https://www.legislation.gov.uk/ukpga/2020/1/contents/enacted)（official）：法案2020年第1號，規範依「脫歐日」生效的英國退出歐盟安排
- [歐盟執委會：The EU-UK Withdrawal Agreement](https://commission.europa.eu/strategy-and-policy/relations-united-kingdom/eu-uk-withdrawal-agreement_en)（official）：頁面寫明《退出協議》2019年10月17日達成、2020年2月1日生效
- 備註：兩個官方頁面支持英國2020年初依退出協議脫歐；2016年公投日期（6月23日）因國會研究簡報403未能讀取。

#### 中華民國時期・現代 × 法國
- [歐盟官網：History of the EU 2000-09](https://european-union.europa.eu/principles-countries-history/history-eu/2000-09_en)（official）：頁面寫明2002年1月1日歐元紙鈔與硬幣在12國開始流通
- [歐洲央行：Joining the euro area](https://www.ecb.europa.eu/euro/changeover/html/index.en.html)（official）：頁面寫明法國等國2002年起使用歐元現金
- 備註：兩個歐盟官方頁面支持2002年歐元現金流通；2015年巴黎恐攻官方頁面皆403，未涵蓋；總統任期未核對。

#### 中華民國時期・現代 × 荷蘭
- [皮尤研究中心：Key facts about same-sex marriage, 25 years after the Netherlands legalized it](https://www.pewresearch.org/short-reads/2026/03/25/key-facts-about-same-sex-marriage-around-the-world-25-years-after-the-netherlands-legalized-it/)（reference）：頁面寫明荷蘭2001年4月1日起同性伴侶可合法結婚，為全球首例
- 備註：Pew頁面支持2001年荷蘭為首個承認同性婚姻的國家；威廉-亞歷山大即位年份未核對。

#### 中華民國時期・現代 × 西班牙／葡萄牙
- [歐盟對外行動署 EEAS：Remembering Victims of Terrorism](https://www.eeas.europa.eu/eeas/remembering-victims-terrorism-growing-stronger-together_und_en)（official）：頁面寫明2004年3月11日馬德里四列通勤列車10枚炸彈爆炸，造成193人死亡
- 備註：EEAS頁面支持2004年3月11日馬德里火車爆炸；歐債危機官方頁面多為403或無法讀出內文，未涵蓋。

#### 中華民國時期・現代 × 美洲（北美／拉美）
- [美國911委員會：Executive Summary](https://www.9-11commission.gov/report/911Report_Exec.htm)（official）：報告寫明2001年9月11日劫機攻擊，包含撞擊五角大廈
- [美國地質調查所：The MW 7.0 Haiti Earthquake of January 12, 2010](https://pubs.usgs.gov/of/2010/1048/)（official）：報告寫明2010年1月12日海地Mw 7.0地震，重創太子港
- 備註：911委員會與USGS報告分別支持2001年9月11日攻擊與2010年海地大地震；各任總統名單未核對。

