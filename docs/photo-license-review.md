# 照片授權複核（major 事件）

複核日期：2026-12-01。範圍：`events.draft.json` 中 severity=major 的 10 件事件。未下載任何圖片；未改事件文字、標題、嚴重度、座標，未動 `events.json`。

方法：以 Commons API 讀每個檔案的授權欄位（extmetadata）與頁面 wikitext（授權模板、作者、來源、日期、分類），再讀授權模板的說明文字判斷成立理由。PD 理由是我依模板說明與年份推斷，不是法律意見；上線前如要更穩，請有權限者再看過。

狀態：**ok** = 可公開使用，附 attribution；**needs-review** = 授權或內容有疑慮，先不要用；**reject** = 不可用（本次沒有）。

## 總表

| 事件 | 照片數 | ok | needs-review | reject |
|---|---|---|---|---|
| d-05 鄭成功攻台與荷蘭投降 | 2 | 2 | 0 | 0 |
| d-08 牡丹社事件 | 2 | 2 | 0 | 0 |
| d-10 霧社事件 | 3 | 2 | 1 | 0 |
| d-11 新竹－台中大地震 | 3 | 3 | 0 | 0 |
| d-12 二二八事件 | 3 | 2 | 1 | 0 |
| d-13 白色恐怖與景美看守所 | 2 | 2 | 0 | 0 |
| d-14 美麗島事件 | 3 | 2 | 1 | 0 |
| d-17 九二一大地震 | 3 | 2 | 1 | 0 |
| d-18 車籠埔斷層與地震教育園區 | 1 | 1 | 0 | 0 |
| d-20 莫拉克颱風與八八水災 | 2 | 1 | 1 | 0 |

**10 件 major 事件中，有 ≥1 張 ok 照片的有 10 件。**
表列 24 張 = 原有 22 筆 + d-05 新增 2 張。d-13、d-14 共用同一張「警總軍法處第一法庭」，所以不重複為 23 張。
原 23 張候選中，另有 1 張在非 major 事件 d-15，本次未複核（狀態預設 needs-review）。

## 逐張依據

### d-05 鄭成功攻台與荷蘭投降

- **ok**　[Zeelandia from Dutch.jpg](https://commons.wikimedia.org/wiki/File:Zeelandia_from_Dutch.jpg)
  - 授權：PD-Art　作者/來源：Johannes Vingboons, c. 1635（荷蘭國家檔案館 Nationaal Archief）
  - 依據：作者 Vingboons 卒於 1670，逾 350 年；2D 古畫忠實複製（PD-Art）；來源 Nationaal Archief。
  - 網站標示：約翰·芬伯翁（Johannes Vingboons）《熱蘭遮城鳥瞰圖》c.1635，荷蘭國家檔案館藏，公有領域
  - 本次新增（d-05 原本無候選）。
- **ok**　[De zelfopoffering van predikant Hambroeck op Formosa, 1662, SK-A-4269.jpg](https://commons.wikimedia.org/wiki/File:De_zelfopoffering_van_predikant_Hambroeck_op_Formosa,_1662,_SK-A-4269.jpg)
  - 授權：CC0　作者/來源：Jan Willem Pieneman, 1810（荷蘭國立博物館 Rijksmuseum）
  - 依據：1810 年油畫，作者卒於 1853；Rijksmuseum 於 Commons 以 CC0 釋出。
  - 網站標示：揚·威廉·皮內曼（J. W. Pieneman）《牧師韓布魯克的自我犧牲》1810，荷蘭國立博物館 SK-A-4269，CC0
  - 本次新增（d-05 原本無候選）。

### d-08 牡丹社事件

- **ok**　[TaiwanShuppei.jpg](https://commons.wikimedia.org/wiki/File:TaiwanShuppei.jpg)
  - 授權：PD-old　作者/來源：Yoshitoshi Tsukioka（月岡芳年）, 1874
  - 依據：作者月岡芳年卒於 1892，逾 100 年；Commons 模板 PD-old-auto-expired (deathyear=1892)；版畫原作非近年拍攝複製（2D 作品忠實複製）。
  - 網站標示：月岡芳年《台灣新聞：牡丹征伐石門進撃》，1874，早稻田大學圖書館藏，公有領域
- **ok**　[Taiwanese aborigine leader臺灣排灣族頭目卓杞篤(Tokitok or Tauketok, 左) - 西鄉從道(中) - 一色(Isa, 右)於1874.jpg](https://commons.wikimedia.org/wiki/File:Taiwanese_aborigine_leader%E8%87%BA%E7%81%A3%E6%8E%92%E7%81%A3%E6%97%8F%E9%A0%AD%E7%9B%AE%E5%8D%93%E6%9D%9E%E7%AF%A4(Tokitok_or_Tauketok,_%E5%B7%A6)_-_%E8%A5%BF%E9%84%89%E5%BE%9E%E9%81%93(%E4%B8%AD)_-_%E4%B8%80%E8%89%B2(Isa,_%E5%8F%B3)%E6%96%BC1874.jpg)
  - 授權：PD-old　作者/來源：Unknown author, 1874
  - 依據：出自 1903 年出版之書（archive.org 有全文），美國 1931 前出版即公有領域；Commons 模板 PD-Old-100。Commons 直接來源為部落格轉載，但書本出處可查。
  - 網站標示：J. W. Davidson《The Island of Formosa, Past and Present》(1903) 插圖，原攝影者不詳，公有領域

### d-10 霧社事件

- **ok**　[View of Musha.JPG](https://commons.wikimedia.org/wiki/File:View_of_Musha.JPG)
  - 授權：PD-Japan-oldphoto　作者/來源：Unknown author, 1930
  - 依據：1931 年出版之寫真帖，日本老照片（PD-Japan-oldphoto，日本 1958 前發表，美國亦屬公有領域）。
  - 網站標示：《霧社討伐寫眞帖》（臺北：共進商會，1931），攝影者不詳，公有領域
- **needs-review**　[The scene of the Wushe Incident.JPG](https://commons.wikimedia.org/wiki/File:The_scene_of_the_Wushe_Incident.JPG)
  - 授權：PD-Japan-oldphoto　作者/來源：Unknown author, 1930-10
  - 依據：授權依據同上，可用。但日文圖說為「公學校官舍，校長以下數十人死亡，屍體收容直後」，屬傷亡現場照片，需使用者決定是否顯示（見文件）。
  - 網站標示：《霧社討伐寫眞帖》（臺北：共進商會，1931），攝影者不詳，公有領域
- **ok**　[Mona Rudao and Seediq tribal leaders.jpg](https://commons.wikimedia.org/wiki/File:Mona_Rudao_and_Seediq_tribal_leaders.jpg)
  - 授權：PD-Japan-oldphoto　作者/來源：Unknown photographer, before 1930
  - 依據：出自 1931 年寫真帖，日本老照片（PD-Japan-oldphoto，日本 1958 前發表，美國亦屬公有領域）。拍攝日期「1930 前」是 Commons 估計，出版年 1931 明確。
  - 網站標示：《霧社討伐寫眞帖》（臺北：共進商會，1931），攝影者不詳，公有領域

### d-11 新竹－台中大地震

- **ok**　[Damaged railroad in the 1935 Taichu-Shichiku earthquake.jpg](https://commons.wikimedia.org/wiki/File:Damaged_railroad_in_the_1935_Taichu-Shichiku_earthquake.jpg)
  - 授權：PD-Japan-oldphoto　作者/來源：臺灣總督府, c. 1935
  - 依據：臺灣總督府 1936 年出版之書，日本老照片（PD-Japan-oldphoto，日本 1958 前發表，美國亦屬公有領域）；團體著作，亦已逾 50 年。
  - 網站標示：臺灣總督府《昭和十年臺灣震災誌》（1936），公有領域
- **ok**　[Relief team of Red Cross in Seisuigai (1935 Taichu-Shinchiku earthquake).jpg](https://commons.wikimedia.org/wiki/File:Relief_team_of_Red_Cross_in_Seisuigai_(1935_Taichu-Shinchiku_earthquake).jpg)
  - 授權：PD-Japan-oldphoto　作者/來源：台灣總督府, c. 1935
  - 依據：同上，出自 1936 年出版之震災誌，日本老照片（PD-Japan-oldphoto，日本 1958 前發表，美國亦屬公有領域）。
  - 網站標示：臺灣總督府《昭和十年臺灣震災誌》（1936），公有領域
- **ok**　[1935 Shinchiku-Taichū earthquake.jpg](https://commons.wikimedia.org/wiki/File:1935_Shinchiku-Taich%C5%AB_earthquake.jpg)
  - 授權：PD-Japan-oldphoto　作者/來源：Unknown author, 1935
  - 依據：1935 年攝影，日本老照片（PD-Japan-oldphoto，日本 1958 前發表，美國亦屬公有領域）。直接取自「台灣回憶探險團」網站轉載，出版社與出版日 Commons 未載；因 1935 年攝影，即使當年未出版，日本法下亦已逾期，結論不變。
  - 網站標示：《臺中震災寫真帖》（1935），攝影者不詳，公有領域

### d-12 二二八事件

- **needs-review**　[228 Incident h.jpg](https://commons.wikimedia.org/wiki/File:228_Incident_h.jpg)
  - 授權：PD-Taiwan-1996　作者/來源：Unknown, 1947
  - 依據：Commons 模板 PD-Taiwan-1996，但攝影者不明、首次發表日不明；來源是 2004 年國民黨電子報（kmt.org.tw）轉載。若 1947 年未曾公開發表，則「發表後 50 年」不成立。需查原始出版（如《台灣新生報》或官方檔案）才可用。
- **ok**　[1947年3月，陸軍整編第21師進駐台南 (cropped).png](https://commons.wikimedia.org/wiki/File:1947%E5%B9%B43%E6%9C%88%EF%BC%8C%E9%99%B8%E8%BB%8D%E6%95%B4%E7%B7%A8%E7%AC%AC21%E5%B8%AB%E9%80%B2%E9%A7%90%E5%8F%B0%E5%8D%97_(cropped).png)
  - 授權：PD-Taiwan　作者/來源：魏雲樓, 1947-03-11
  - 依據：1947 年出版之書，攝影著作發表後 50 年即消滅（1997），2002 年 URAA 日已屬公有，美國亦公有。來源可查（臺灣記憶）。注意：圖為軍隊進駐，屬官方視角宣傳圖，使用時需中性說明。
  - 網站標示：魏雲樓攝，《二二八事變始末記》（國防部新聞局掃蕩週報社，1947），國家圖書館臺灣記憶典藏，公有領域
- **ok**　[1947年3月7日台灣新生報 (cropped).png](https://commons.wikimedia.org/wiki/File:1947%E5%B9%B43%E6%9C%887%E6%97%A5%E5%8F%B0%E7%81%A3%E6%96%B0%E7%94%9F%E5%A0%B1_(cropped).png)
  - 授權：PD-Taiwan　作者/來源：Unknown, 1947-03-07
  - 依據：1947 年報紙（法人著作，發表後 50 年消滅），PD-Taiwan。
  - 網站標示：《台灣新生報》1947 年 3 月 7 日，公有領域

### d-13 白色恐怖與景美看守所

- **ok**　[新店二十張景美軍事看守所.JPG](https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%BA%97%E4%BA%8C%E5%8D%81%E5%BC%B5%E6%99%AF%E7%BE%8E%E8%BB%8D%E4%BA%8B%E7%9C%8B%E5%AE%88%E6%89%80.JPG)
  - 授權：CC BY-SA 3.0　作者/來源：Alice, 2013-08-13
  - 依據：自攝（Wiki Loves Monuments 2013），Commons 頁面與授權模板 cc-by-sa-3.0 一致。
  - 網站標示：Alice / Wikimedia Commons，CC BY-SA 3.0
- **ok**　[警總軍法處第一法庭.JPG](https://commons.wikimedia.org/wiki/File:%E8%AD%A6%E7%B8%BD%E8%BB%8D%E6%B3%95%E8%99%95%E7%AC%AC%E4%B8%80%E6%B3%95%E5%BA%AD.JPG)
  - 授權：CC BY-SA 4.0　作者/來源：賴亮名, 2014-08-24
  - 依據：自攝，Commons 授權模板 cc-by-sa-4.0。
  - 網站標示：賴亮名 / Wikimedia Commons，CC BY-SA 4.0

### d-14 美麗島事件

- **ok**　[警總軍法處第一法庭.JPG](https://commons.wikimedia.org/wiki/File:%E8%AD%A6%E7%B8%BD%E8%BB%8D%E6%B3%95%E8%99%95%E7%AC%AC%E4%B8%80%E6%B3%95%E5%BA%AD.JPG)
  - 授權：CC BY-SA 4.0　作者/來源：賴亮名, 2014-08-24
  - 依據：自攝，Commons 授權模板 cc-by-sa-4.0。
  - 網站標示：賴亮名 / Wikimedia Commons，CC BY-SA 4.0
- **ok**　[美麗島雜誌社高雄服務處原址.JPG](https://commons.wikimedia.org/wiki/File:%E7%BE%8E%E9%BA%97%E5%B3%B6%E9%9B%9C%E8%AA%8C%E7%A4%BE%E9%AB%98%E9%9B%84%E6%9C%8D%E5%8B%99%E8%99%95%E5%8E%9F%E5%9D%80.JPG)
  - 授權：CC BY 3.0　作者/來源：祥龍
  - 依據：自攝，Commons 授權模板 cc-by-3.0（另有 GFDL 舊授權遷移標註）。
  - 網站標示：祥龍 / Wikimedia Commons，CC BY 3.0
- **needs-review**　[美麗島雜誌 Formosa - The Magazine of TAIWAN's Democratic Movement.jpg](https://commons.wikimedia.org/wiki/File:%E7%BE%8E%E9%BA%97%E5%B3%B6%E9%9B%9C%E8%AA%8C_Formosa_-_The_Magazine_of_TAIWAN%27s_Democratic_Movement.jpg)
  - 授權：CC BY 2.0　作者/來源：Christopher Adams, 2011-10-11
  - 依據：拍攝者授權 CC BY 2.0 屬實（有 FlickreviewR），但畫面是 1979 年《美麗島雜誌》封面，封面本身仍可能受著作權保護；Commons 用 De minimis 標示，但封面是主體，理由薄弱。
  - 網站標示：Christopher Adams / Flickr，CC BY 2.0

### d-17 九二一大地震

- **ok**　[921 pic.jpg](https://commons.wikimedia.org/wiki/File:921_pic.jpg)
  - 授權：CC BY 3.0　作者/來源：陳小愛, 2009-09-21
  - 依據：自攝，授權模板 cc-by-3.0，分類 Chichi earthquake。畫面內容未目視確認，上線前請看一眼。
  - 網站標示：陳小愛 / Wikimedia Commons，CC BY 3.0
- **needs-review**　[Guang Fu 921.JPG](https://commons.wikimedia.org/wiki/File:Guang_Fu_921.JPG)
  - 授權：CC BY 2.0　作者/來源：Hsu.shihhung, 2003-05-03
  - 依據：授權模板 cc-by-2.0、自攝。但頁面帶「Images which had their watermark removed」分類，浮水印被移除，需確認攝影者確實同意授權。
  - 網站標示：Hsu.shihhung / Wikimedia Commons，CC BY 2.0
- **ok**　[Destroyed Shihkang Station Platform after 921 Earthquake.jpg](https://commons.wikimedia.org/wiki/File:Destroyed_Shihkang_Station_Platform_after_921_Earthquake.jpg)
  - 授權：CC BY-SA 3.0　作者/來源：SSR2000, 2013-10-10
  - 依據：自攝，授權模板 cc-by-sa-3.0（含 GFDL 遷移標註），內容為 921 斷層錯動後的石岡車站月台，相關。
  - 網站標示：SSR2000 / Wikimedia Commons，CC BY-SA 3.0

### d-18 車籠埔斷層與地震教育園區

- **ok**　[2. 車籠埔斷層保存園區.jpg](https://commons.wikimedia.org/wiki/File:2._%E8%BB%8A%E7%B1%A0%E5%9F%94%E6%96%B7%E5%B1%A4%E4%BF%9D%E5%AD%98%E5%9C%92%E5%8D%80.jpg)
  - 授權：CC BY-SA 3.0　作者/來源：Hugo1986515
  - 依據：自攝，授權模板 cc-by-sa-3.0。
  - 網站標示：Hugo1986515 / Wikimedia Commons，CC BY-SA 3.0

### d-20 莫拉克颱風與八八水災

- **needs-review**　[Remains of Xiaolin 31aug09.jpg](https://commons.wikimedia.org/wiki/File:Remains_of_Xiaolin_31aug09.jpg)
  - 授權：PD-USGov-VOA　作者/來源：VOA Photo/Chen Su, 2009-08-31
  - 依據：模板 PD-USGov-VOA。但 Commons 說明：VOA 轉載 AP、AFP 等圖片並非公有領域，需確認 Chen Su 是 VOA 員工而非特約或通訊社。目前無法由頁面證實。
  - 網站標示：VOA Photo / Chen Su，2009，公有領域（美國政府作品）
- **ok**　[Morakot aug 9 2009.jpg](https://commons.wikimedia.org/wiki/File:Morakot_aug_9_2009.jpg)
  - 授權：PD-USGov-NASA　作者/來源：NASA / MODIS Rapid Response Team, 2009-08-09
  - 依據：NASA 衛星影像，模板 PD-USGov-NASA；原始出處 earthobservatory.nasa.gov 可查。內容是颱風衛星雲圖，不是災情照片。
  - 網站標示：NASA / MODIS Rapid Response Team, NASA GSFC，2009-08-09，公有領域

## 仍缺可用照片的事件

無。每件 major 事件都有 ≥1 張 ok。d-05 原本沒有照片，已補兩張古圖/畫作（熱蘭遮城鳥瞰圖、1810 年荷蘭畫作）。沒有鄭成功本人或 1662 年投降當時的同時代畫作。

弱點：d-12 二二八只有 2 張 ok，且 1 張是軍隊進駐的官方宣傳圖、1 張是報紙頁面，沒有民眾或受難者的影像；d-20 八八水災的 ok 照片只有 NASA 衛星雲圖，沒有災情照片；d-13、d-14 都是現場地點現代照片，不是當年影像。

## 需要使用者決定

**2026-12-11 使用者決定**：1、2、3、5 採用，4（美麗島雜誌封面）不用。第 1 項照選項 B：加內容警告、預設模糊、點一下才顯示。2、3 兩張的授權依 Commons 標示，原始發表出處仍未查到，照片標示寫明這一點。同日重讀 Commons 頁面：四張的授權模板與上面相同；小林村那張原圖只有 195×195 像素。

1. **是否顯示傷亡現場照片**：d-10 `The scene of the Wushe Incident.JPG` 授權可用，但圖說是公學校官舍、數十人死亡、屍體收容直後。我沒打開圖片，也無法判斷血腥程度。選項：A) 不用，只留另兩張；B) 用，並加內容警告、預設模糊、點擊展開。我建議 A，除非你想要「震撼」效果。
2. **d-12 `228 Incident h.jpg`**（公賣局台北分局前群眾）：模板說 PD，但攝影者與首次發表日不明，來源是 2004 年政黨網站。要用的話，需去查原始出版（《台灣新生報》、國史館、228 紀念館檔案）。你要我去查，還是先不用？
3. **d-20 VOA 小林村照片**：模板為美國政府作品，但 VOA 也轉載通訊社照片，Chen Su 是否 VOA 員工無法從頁面證實。這張是少數真正的災情照片。要不要去信 Commons 或查 VOA 原文頁面確認，或改找政府開放資料（如行政院莫拉克重建會）的照片？
4. **d-14 美麗島雜誌封面**：封面可能仍受著作權保護，建議不用，改用另兩張地點照。
5. **d-17 `Guang Fu 921.JPG`**：浮水印被移除，建議不用，d-17 仍有 2 張 ok。
6. **使用畫作的說明**：d-05 的 1810 年畫作是後人想像，網站上要標「後世畫作，非當時紀錄」。
7. **ok 照片仍要做的事**：網站要照 attribution 欄位顯示標示；CC BY / CC BY-SA 照片要附授權連結（CC BY-SA 只約束對圖片本身的改作，不約束整個網站程式碼）；921 pic.jpg 我沒看過畫面，上線前請看一眼。

## 其他注意

- 日本時代老照片（PD-Japan-oldphoto）：模板主張日本 1958 前發表者在日本與美國皆公有。Commons 檔案頁寫的是「Unknown author」，不影響此判斷。
- 這些檔案都在 Commons 上，之後若被刪除或改授權，要重新檢查；`license_checked` 欄位記錄複核日期。
- 未檢查：圖片實際畫面內容（沒下載）；非 major 事件的照片；政府開放資料 / 國家文化記憶庫的額外候選（Commons 已足夠，未擴大搜尋）。
