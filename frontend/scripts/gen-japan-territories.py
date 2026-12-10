#!/usr/bin/env python3
"""產生日治時期 1895–1919 的地方行政區劃（era_id = "japan"），寫進 src/data/territories.json。

1920 年以後的五州三廳（8 筆）不動。這支腳本只會刪除並重建 year_end < 1920 的 japan 區塊，所以可以重跑。

沒有找到授權清楚、可公開使用的「日治初期廳／縣邊界」向量資料，所以邊界是近似：
  1. 把本島切成「單位」：每個單位由當時支廳／辨務署的所在地（今日的地名位置）代表，
     用 Voronoi（最近距離）把陸地切成一格一格，同一單位的格子合併。
  2. 每一個時期的縣或廳，是依文獻記載的轄區組成，把若干單位合併。同一年所有單位剛好各屬一個縣或廳，所以不重疊、不留縫。
  3. 標 approximate: true；description 註明是示意範圍。
年份採「年底的制度」（和中華民國時期一樣，用改制那一年當起點）：
  1895 一縣二民政支部一廳；1896 三縣一廳；1897 六縣三廳；1898–1900 三縣三廳；1901–1908 二十廳；1909–1919 十二廳。
  1901 年 5 月到 11 月的「三縣四廳」只存在半年，年底已改為二十廳，所以沒有獨立年份。
  澎湖直接沿用既有 japan-penghu（1926 年起）的示意範圍。
要重新產生：
  python3 -m venv $KIROCREW_SCRATCH/v && $KIROCREW_SCRATCH/v/bin/pip install shapely
  $KIROCREW_SCRATCH/v/bin/python scripts/gen-japan-territories.py
"""
import json, os
from shapely.geometry import Point, Polygon, MultiPoint, shape, mapping
from shapely.ops import voronoi_diagram, unary_union

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "..", "src", "data")
P = os.path.join(DATA, "territories.json")

outline = json.load(open(os.path.join(DATA, "taiwan-outline.json"), encoding="utf-8"))["polygon"]
land = Polygon(outline).buffer(0.10).simplify(0.01)  # 和 gen-roc-territories.py 相同的陸地遮罩

# ---- 單位與代表點（lng, lat）：座標是今日對應地點的位置，只用來切格子 ----
# 單位代號：宜蘭 ILA、坪林尾 PINGLIN、臺北 TPE、基隆 KEL、深坑（含景尾）SK、桃園 TYN、新竹 HSZ、苗栗 MIA、
# 大甲 DAJIA、臺中 TCH、彰化 CHW、南投 NTO、林圯埔 LQP、斗六 DLQ、嘉義 CYI、鹽水港與店仔口 YSG_A、
# 北門嶼麻豆蕭壠六甲 YSG_B、臺南 TNA、鳳山 FS、蕃薯藔 FAN、阿猴 AKO、恆春 HC、臺東 TTT、花蓮港 HUA
SEEDS = {
    "ILA": [(121.754, 24.757), (121.823, 24.859), (121.767, 24.677), (121.658, 24.668), (121.857, 24.595), (121.80, 24.46)],
    "PINGLIN": [(121.71, 24.935)],
    "TPE": [(121.51, 25.04), (121.52, 25.09), (121.58, 25.05), (121.45, 25.04), (121.46, 25.01), (121.44, 25.17)],
    "KEL": [(121.74, 25.13), (121.64, 25.22), (121.66, 25.07), (121.81, 25.11), (121.87, 25.03)],
    "SK": [(121.61, 25.00), (121.54, 24.97)],
    "TYN": [(121.30, 24.99), (121.29, 24.88), (121.37, 24.93), (121.20, 25.06), (121.145, 24.91), (121.18, 24.79), (121.225, 24.965)],
    "HSZ": [(120.97, 24.80), (121.07, 24.83), (121.09, 24.74), (121.06, 24.70), (120.91, 24.69), (121.00, 24.60)],
    "MIA": [(120.82, 24.56), (120.77, 24.41), (120.78, 24.61), (120.68, 24.49), (120.87, 24.42)],
    "DAJIA": [(120.62, 24.35)],
    "TCH": [(120.68, 24.14), (120.83, 24.26), (120.57, 24.27), (120.66, 24.26), (120.72, 24.25)],
    "CHW": [(120.54, 24.08), (120.52, 23.87), (120.43, 24.06), (120.57, 23.96), (120.37, 23.90)],
    "NTO": [(120.69, 23.91), (120.97, 23.97), (120.68, 23.97), (120.78, 23.83)],
    "LQP": [(120.68, 23.76)],
    "DLQ": [(120.54, 23.71), (120.46, 23.80), (120.30, 23.57), (120.39, 23.68), (120.35, 23.76)],
    "CYI": [(120.45, 23.48), (120.25, 23.46), (120.14, 23.46), (120.43, 23.55), (120.52, 23.42), (120.60, 23.42), (120.35, 23.55)],
    "YSG_A": [(120.265, 23.32), (120.31, 23.31), (120.42, 23.35)],
    "YSG_B": [(120.25, 23.18), (120.18, 23.165), (120.12, 23.27), (120.35, 23.23)],
    "TNA": [(120.20, 22.99), (120.16, 23.00), (120.19, 22.94), (120.31, 23.04), (120.33, 22.96), (120.46, 23.12)],
    "FS": [(120.36, 22.63), (120.29, 22.62), (120.30, 22.72), (120.30, 22.79)],
    "FAN": [(120.48, 22.88), (120.54, 22.97), (120.59, 23.08)],
    "AKO": [(120.49, 22.67), (120.50, 22.80), (120.45, 22.47), (120.54, 22.55), (120.59, 22.37), (120.57, 22.61)],
    "HC": [(120.745, 22.00), (120.65, 22.26), (120.84, 22.02)],
    "TTT": [(121.11, 22.76), (121.37, 23.10), (120.90, 22.34), (121.16, 23.05), (121.00, 22.62)],
    "HUA": [(121.60, 23.98), (121.62, 24.12), (121.45, 23.74), (121.31, 23.34)],
}
pts = [(Point(x, y), u) for u, v in SEEDS.items() for x, y in v]
for p, u in pts:
    assert land.contains(p), f"代表點不在陸地上：{u} {p}"
cells = voronoi_diagram(MultiPoint([p for p, _ in pts]), envelope=land.envelope.buffer(0.5))
unit = {}
for c in cells.geoms:
    for p, u in pts:
        if c.contains(p):
            unit.setdefault(u, []).append(c.intersection(land)); break
unit = {u: unary_union(v) for u, v in unit.items()}
assert set(unit) == set(SEEDS)

# ---- 澎湖：沿用既有 japan-penghu 的示意範圍 ----
db = json.load(open(P, encoding="utf-8"))
penghu = next(t for t in db["territories"] if t["id"] == "japan-penghu")
PEN = shape(penghu["geometry"])
PEN_CENTER = penghu["center"]

# ---- 來源（都是讀過內容的頁面）----
S_WIKI = {"title": "臺灣日治時期行政區劃（維基百科）", "url": "https://zh.wikipedia.org/wiki/%E8%87%BA%E7%81%A3%E6%97%A5%E6%B2%BB%E6%99%82%E6%9C%9F%E8%A1%8C%E6%94%BF%E5%8D%80%E5%8A%83", "strength": "reference"}
S_1901 = {"title": "台湾総督府地方官官制（明治34年勅令第202号）：公文類聚第二十五編卷四目錄（日本國立公文書館，亞洲歷史資料中心）", "url": "https://www.jacar.archives.go.jp/das/meta-en/A15113380100", "strength": "official"}
S_1909 = {"title": "台湾総督府地方官官制中ヲ改正ス（明治42年勅令第282号，理由書）（日本國立公文書館）", "url": "https://www.digital.archives.go.jp/item/en/1677641", "strength": "official"}
RULER = ("台灣總督府", "Government-General of Taiwan")
APPROX = "範圍為示意：依支廳（或辨務署）所在地的最近距離切分後合併，不是精確邊界，圖上也不區分平地與山區。"

# ---- 各時期：名稱、英文名、類型、組成單位、說明、來源 ----
def seg(name, en, typ, units, desc, src, local=None):
    return dict(name=name, en=en, type=typ, units=units, desc=desc, src=src, local=local)

PERIODS = []
PERIODS.append(dict(key="1895", s=1895, e=1895, segs=[
    seg("臺北縣", "Taipei Prefecture", "county", ["TPE", "KEL", "SK", "PINGLIN", "TYN", "HSZ", "ILA"],
        "1895 年 6 月 9 日日軍先在臺北設縣運作。8 月 25 日改行軍政後，臺北縣保留，下設基隆、宜蘭、淡水、新竹四個支廳，另有縣直轄的臺北市等出張所。",
        [S_WIKI], "Taihoku-ken"),
    seg("臺灣民政支部", "Taiwan Civil Administration Branch", "subprefecture", ["MIA", "DAJIA", "TCH", "CHW", "NTO", "LQP", "DLQ"],
        "1895 年 8 月 25 日，臺灣縣裁撤，改設臺灣民政支部，下設苗栗、鹿港（原彰化）、雲林、埔里社等出張所。當時全臺尚未平定，抗日勢力仍在，所以暫停民政、改行軍政。",
        [S_WIKI]),
    seg("臺南民政支部", "Tainan Civil Administration Branch", "subprefecture", ["CYI", "YSG_A", "YSG_B", "TNA", "FAN", "FS", "AKO", "HC", "TTT", "HUA"],
        "1895 年 8 月 25 日，臺南縣裁撤，改設臺南民政支部，下設嘉義（11 月 13 日改隸）、鳳山、恆春、臺東等出張所。臺東名義上管清代臺東直隸州的地方，但因為還在鎮壓，實際上沒有成立。",
        [S_WIKI]),
    seg("澎湖島廳", "Penghu Island Prefecture", "subprefecture", ["PEN"],
        "1895 年 3 月日軍占領後設立澎湖列島行政廳。",
        [S_WIKI]),
]))
PERIODS.append(dict(key="1896", s=1896, e=1896, segs=[
    seg("臺北縣", "Taipei Prefecture", "county", ["TPE", "KEL", "SK", "PINGLIN", "TYN", "HSZ", "ILA"],
        "1896 年 4 月 1 日恢復民政，回到三縣一廳。臺北縣下設基隆、宜蘭、淡水、新竹四個支廳。",
        [S_WIKI]),
    seg("臺中縣", "Taichung Prefecture", "county", ["MIA", "DAJIA", "TCH", "CHW", "NTO", "LQP", "DLQ"],
        "1896 年 4 月 1 日由臺灣縣改名而成，「臺中」這個地名從此誕生。初設苗栗、鹿港、埔里社、雲林四個支廳，9 月鹿港支廳改為彰化支廳。",
        [S_WIKI]),
    seg("臺南縣", "Tainan Prefecture", "county", ["CYI", "YSG_A", "YSG_B", "TNA", "FAN", "FS", "AKO", "HC", "TTT", "HUA"],
        "1896 年 4 月 1 日恢復民政，下設嘉義、鳳山、恆春、臺東四個支廳，臺東（含花蓮一帶）名義上屬臺南縣。",
        [S_WIKI]),
    seg("澎湖島廳", "Penghu Island Prefecture", "subprefecture", ["PEN"], "1896 年的澎湖島廳，與縣並列為一級單位。", [S_WIKI]),
]))
PERIODS.append(dict(key="1897", s=1897, e=1897, segs=[
    seg("臺北縣", "Taipei Prefecture", "county", ["TPE", "KEL", "SK", "PINGLIN", "TYN"],
        "1897 年 6 月起改為六縣三廳，並廢支廳改設辨務署。臺北縣含基隆、臺北、士林、景尾、滬尾、三角湧、桃仔園、中壢等十三個辨務署。",
        [S_WIKI]),
    seg("新竹縣", "Hsinchu Prefecture", "county", ["HSZ", "MIA", "DAJIA"],
        "1897 年新設，由舊臺北縣新竹支廳與舊臺中縣苗栗支廳合成，下設新竹、新埔、頭分、苗栗、苑里、大甲等七個辨務署。",
        [S_WIKI]),
    seg("臺中縣", "Taichung Prefecture", "county", ["TCH", "CHW", "NTO"],
        "1897 年起轄臺中、葫蘆墩、牛罵頭、彰化、鹿港、南投、埔里社、集集等十五個辨務署。",
        [S_WIKI]),
    seg("嘉義縣", "Chiayi Prefecture", "county", ["DLQ", "LQP", "CYI", "YSG_A", "YSG_B"],
        "1897 年新設，由舊臺南縣嘉義支廳與舊臺中縣雲林支廳合成，下設嘉義、鹽水港、蕭壠、斗六、北港、林圯埔等十四個辨務署。麻豆在當年的辨務署清單裡找不到，圖上暫歸蕭壠一帶、也就是嘉義縣。",
        [S_WIKI]),
    seg("臺南縣", "Tainan Prefecture", "county", ["TNA", "FAN"],
        "1897 年起範圍縮小，只轄臺南、關帝廟、灣裡、大目降、噍吧哖、蕃薯藔六個辨務署。",
        [S_WIKI]),
    seg("鳳山縣", "Fengshan Prefecture", "county", ["FS", "AKO", "HC"],
        "1897 年新設，由舊臺南縣鳳山、恆春支廳合成，下設鳳山、打狗、阿公店、阿猴、阿里港、恆春等十一個辨務署。",
        [S_WIKI]),
    seg("宜蘭廳", "Yilan Prefecture", "subprefecture", ["ILA"],
        "1897 年由舊臺北縣宜蘭支廳獨立成廳，下設頭圍、宜蘭、羅東、利澤簡四個辨務署。",
        [S_WIKI]),
    seg("臺東廳", "Taitung Prefecture", "subprefecture", ["TTT", "HUA"],
        "1897 年由舊臺南縣臺東支廳獨立成廳，下設卑南、水尾、奇萊（今花蓮一帶）三個辨務署。",
        [S_WIKI]),
    seg("澎湖廳", "Penghu Prefecture", "subprefecture", ["PEN"], "1897 年的官制清單稱為澎湖廳，下設媽宮、隘門、小池角、大赤崁、網垵五個辨務署。", [S_WIKI]),
]))
PERIODS.append(dict(key="1898", s=1898, e=1900, segs=[
    seg("臺北縣", "Taipei Prefecture", "county", ["TPE", "KEL", "SK", "PINGLIN", "TYN", "HSZ"],
        "1898 年 6 月 20 日起縣數從六縣縮減為三縣三廳。臺北縣含舊臺北縣全部與舊新竹縣的新埔、新竹、樹杞林、頭份四個辨務署。",
        [S_WIKI]),
    seg("臺中縣", "Taichung Prefecture", "county", ["MIA", "DAJIA", "TCH", "CHW", "NTO", "LQP", "DLQ"],
        "1898 年起含舊臺中縣全部、舊新竹縣的苗栗、苑里、大甲，以及舊嘉義縣的斗六、北港、西螺、土庫、林杞埔等辨務署。",
        [S_WIKI]),
    seg("臺南縣", "Tainan Prefecture", "county", ["CYI", "YSG_A", "YSG_B", "TNA", "FAN", "FS", "AKO", "HC"],
        "1898 年起含舊臺南縣、舊鳳山縣全部與舊嘉義縣的嘉義、打貓、鹽水港、六甲、蕭壠等辨務署，範圍涵蓋南部。1901 年 5 月恆春才獨立為廳。",
        [S_WIKI]),
    seg("宜蘭廳", "Yilan Prefecture", "subprefecture", ["ILA"], "1898 年起仍為廳，下設宜蘭、羅東兩個辨務署。", [S_WIKI]),
    seg("臺東廳", "Taitung Prefecture", "subprefecture", ["TTT", "HUA"],
        "臺東廳的辨務署業務併回廳內辦理；1898 年 8 月設花蓮港出張所，1900 年 5 月再設卑南、成廣澳、璞石閣出張所。", [S_WIKI]),
    seg("澎湖廳", "Penghu Prefecture", "subprefecture", ["PEN"], "1898 年起澎湖廳的辨務署業務併回廳內辦理，另設隘門等出張所。", [S_WIKI]),
]))
J20 = {  # 二十廳（1901 年 11 月起）：廳名 -> (英文, 單位, 說明)
    "宜蘭廳": ("Yilan", ["ILA"], "下設頭圍、羅東、叭哩沙三個支廳。"),
    "臺北廳": ("Taihoku", ["TPE"], "下設士林、錫口、新庄、枋橋、滬尾、小基隆六個支廳。"),
    "基隆廳": ("Keelung", ["KEL"], "下設金包里、水返腳、瑞芳、頂雙溪四個支廳。"),
    "深坑廳": ("Shenkeng", ["SK", "PINGLIN"], "下設景尾（後改設新店）、坪林尾兩個支廳。"),
    "桃仔園廳（後改桃園廳）": ("Taoyuan", ["TYN"], "下設大嵙崁、三角湧、大坵園、楊梅壢、咸菜硼、中壢六個支廳。"),
    "新竹廳": ("Hsinchu", ["HSZ"], "下設新埔、樹杞林、北埔、頭份、南庄五個支廳。"),
    "苗栗廳": ("Miaoli", ["MIA", "DAJIA"], "下設大湖、三叉河、後龍、通霄、大甲五個支廳。"),
    "臺中廳": ("Taichung", ["TCH"], "下設東勢角、塗葛堀、牛罵頭、社口、葫蘆墩五個支廳。"),
    "彰化廳": ("Changhua", ["CHW"], "初設北斗、鹿港、溪湖、員林、二林、蕃挖、田中央七個支廳，後減為四個。"),
    "南投廳": ("Nantou", ["NTO"], "下設埔里社、草鞋墩、集集三個支廳。"),
    "斗六廳": ("Douliu", ["DLQ", "LQP"], "下設林圯埔、土庫、西螺、北港、下湖口、崙背六個支廳。"),
    "嘉義廳": ("Chiayi", ["CYI"], "下設樸仔腳、東石港、新港（後改設竹頭崎）、打貓、中埔、後大埔六個支廳。"),
    "鹽水港廳": ("Yanshuigang", ["YSG_A", "YSG_B"], "下設店仔口、前大埔、北門嶼、麻豆、六甲、蕭壠、新營庄（後改設布袋嘴）七個支廳。"),
    "臺南廳": ("Tainan", ["TNA"], "下設安平、車路墘（後廢止）、大目降、灣裡、關帝廟、噍吧哖等支廳。"),
    "蕃薯藔廳": ("Fanshuliao", ["FAN"], "只設一個支廳（初設山杉林，後改阿里關）。"),
    "鳳山廳": ("Fengshan", ["FS"], "下設打狗、楠仔坑（後改楠梓坑）、阿公店三個支廳。"),
    "阿猴廳（後改阿緱廳）": ("Akō", ["AKO"], "下設阿里港、內埔、萬丹、東港、潮州庄、枋藔等支廳。"),
    "恆春廳": ("Kōshun", ["HC"], "1901 年 5 月從臺南縣獨立，下設枋山、蚊蟀兩個支廳。"),
    "臺東廳": ("Taitō", ["TTT", "HUA"], "下設花蓮港、璞石閣、成廣澳、巴塱衛四個支廳（花蓮一帶當時仍屬臺東廳）。"),
}
PERIODS.append(dict(key="1901", s=1901, e=1908, segs=[
    seg(n, f"{v[0]} Prefecture", "subprefecture", v[1],
        "1901 年 11 月，原本的三縣三廳（5 月起為三縣四廳）改為「總督府—廳」二級制的二十廳，廢縣與辨務署。" + v[2],
        [S_WIKI, S_1901]) for n, v in J20.items()
] + [seg("澎湖廳", "Penghu Prefecture", "subprefecture", ["PEN"],
         "1901 年 11 月起為二十廳之一，下設大赤崁、小池角、網垵三個支廳。", [S_WIKI, S_1901])]))
J12 = {  # 十二廳（1909 年 10 月起）
    "宜蘭廳": ("Yilan", ["ILA", "PINGLIN"], "由原宜蘭廳與深坑廳的坪林尾支廳合成。"),
    "臺北廳": ("Taihoku", ["TPE", "KEL", "SK"], "由原臺北廳、基隆廳與深坑廳的一部分合併。"),
    "桃園廳": ("Taoyuan", ["TYN"], "範圍不變。"),
    "新竹廳": ("Hsinchu", ["HSZ", "MIA"], "由原新竹廳與苗栗廳的一部分合併。"),
    "臺中廳": ("Taichung", ["TCH", "CHW", "DAJIA"], "由原臺中廳、彰化廳與苗栗廳的大甲一帶合併。"),
    "南投廳": ("Nantou", ["NTO", "LQP"], "原南投廳，加上原斗六廳的林圯埔支廳。"),
    "嘉義廳": ("Chiayi", ["DLQ", "CYI", "YSG_A"], "由原斗六廳、嘉義廳與鹽水港廳的一部分（鹽水港、店仔口）合併。"),
    "臺南廳": ("Tainan", ["TNA", "FS", "YSG_B"], "由原臺南廳、鳳山廳與鹽水港廳的另一部分（北門嶼、麻豆、蕭壠、六甲）合併。"),
    "阿緱廳": ("Akō", ["AKO", "FAN", "HC"], "由原阿猴廳（已改稱阿緱廳）、蕃薯藔廳與恆春廳合併。"),
    "臺東廳": ("Taitō", ["TTT"], "原臺東廳拆出花蓮港廳後，剩下南部一帶。"),
    "花蓮港廳": ("Karenkō", ["HUA"], "1909 年新設，從臺東廳拆出，含原花蓮港、璞石閣支廳一帶。"),
}
PERIODS.append(dict(key="1909", s=1909, e=1919, segs=[
    seg(n, f"{v[0]} Prefecture", "subprefecture", v[1],
        "1909 年 10 月 25 日，二十廳裁併為十二廳，裁撤九廳、新設花蓮港廳。" + v[2],
        [S_WIKI, S_1909]) for n, v in J12.items()
] + [seg("澎湖廳", "Penghu Prefecture", "subprefecture", ["PEN"],
         "1909 年起仍為獨立的廳，範圍不變。1920 年改制為五州二廳時，澎湖暫入高雄州，1926 年恢復廳制。", [S_WIKI, S_1909])]))

# ---- 組合、著色、輸出 ----
PALETTE = ["#c9785d", "#5e8fa8", "#8a9a5b", "#b08bb5", "#d1a24a", "#5fa08e", "#a67c6d", "#7c8fc4", "#c06f8a", "#9aa05a"]
def rnd(g):
    def r(c): return [round(c[0], 4), round(c[1], 4)]
    polys = [g] if g.geom_type == "Polygon" else list(g.geoms)
    out = []
    for p in polys:
        if p.area < 2e-5: continue
        out.append([[r(c) for c in p.simplify(0.003).exterior.coords]] + [[r(c) for c in h.coords] for h in p.interiors if Polygon(h).area > 2e-5])
    return {"type": "Polygon", "coordinates": out[0]} if len(out) == 1 else {"type": "MultiPolygon", "coordinates": out}
REAL = Polygon(outline).buffer(-0.01)  # 標籤點要落在真正的陸地上，不能落在遮罩多畫的海邊
def center(g):
    g = g.intersection(REAL) if g.intersection(REAL).area > 0 else g
    return [round(v, 3) for v in max((g.geoms if g.geom_type == "MultiPolygon" else [g]), key=lambda q: q.area).representative_point().coords[0]]

def build():
    out, geoms_by_period = [], {}
    for per in PERIODS:
        used = []
        gs = []
        for s in per["segs"]:
            g = PEN if s["units"] == ["PEN"] else unary_union([unit[u] for u in s["units"]])
            gs.append(g)
            used += [u for u in s["units"] if u != "PEN"]
        assert sorted(used) == sorted(SEEDS), f"{per['key']}：單位沒有剛好各用一次 {set(SEEDS) ^ set(used)}"
        col = []
        for i, g in enumerate(gs):
            near = {col[j] for j in range(i) if gs[j].buffer(0.003).intersects(g)}
            col.append(next(c for c in PALETTE if c not in near))
        geoms_by_period[per["key"]] = list(zip(per["segs"], gs))
        for i, (s, g) in enumerate(zip(per["segs"], gs)):
            slug = s["name"].split("（")[0]
            out.append({
                "id": f"japan-{per['key']}-{i + 1:02d}", "era_id": "japan", "year_start": per["s"], "year_end": per["e"],
                "name": s["name"], "name_en": s["en"], "type": s["type"], "ruler": RULER[0], "ruler_en": RULER[1],
                "approximate": True, "geometry": rnd(g), "center": PEN_CENTER if s["units"] == ["PEN"] else center(g),
                "color": col[i], "description": s["desc"] + APPROX, "events": [], "sources": s["src"],
                **({"name_local": s["local"]} if s["local"] else {}),
            })
    return out

if __name__ == "__main__":
    new = build()
    db["territories"] = [t for t in db["territories"] if not (t["era_id"] == "japan" and t["year_end"] < 1920)] + new
    open(P, "w", encoding="utf-8").write(json.dumps(db, ensure_ascii=False, indent=2) + "\n")
    print(len(new), "筆；", len(json.dumps(new, ensure_ascii=False)) // 1024, "KB")
    for per in PERIODS: print(per["key"], per["s"], per["e"], len(per["segs"]))
