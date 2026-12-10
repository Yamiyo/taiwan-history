#!/usr/bin/env python3
"""產生中華民國時期（era_id = "roc"）的行政區劃，寫進 src/data/territories.json。

做法：把本島切成最小的「原子」（城市用圓、其他縣用多個代表點的 Voronoi 分區），
每一階段的縣市範圍 = 若干原子的聯集，所以同一年的各區一定不重疊、不留縫。
範圍是示意（approximate），不是精確邊界。要重新產生：
  python3 -m venv $TMPDIR/v && $TMPDIR/v/bin/pip install shapely
  $TMPDIR/v/bin/python scripts/gen-roc-territories.py
年份與數字依據：臺灣行政區劃（維基百科，引國史館臺灣文獻館與內政部沿革）：
  1945 八縣九市；1949 草山管理局；1950 重劃為 16 縣 5 市 1 管理局；1967 臺北市升格、1968 併入六鄉鎮；
  1979 高雄市升格並納入小港；1982 新竹、嘉義升格省轄市；2010 五都；2014 桃園市（6 直轄市、13 縣、3 市）。
"""
import json, os
from shapely.geometry import Point, Polygon, MultiPoint, box
from shapely.ops import voronoi_diagram, unary_union

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "..", "src", "data")
END = 2030

outline = json.load(open(os.path.join(DATA, "taiwan-outline.json"), encoding="utf-8"))["polygon"]
islands = {i["id"]: i["bbox"] for i in json.load(open(os.path.join(DATA, "taiwan-islands.json"), encoding="utf-8"))["islands"]}
land = Polygon(outline).buffer(0.10).simplify(0.01)

# ---- 城市圓盤（lng, lat, 半徑°）----
DISC = {
    "KEL": (121.74, 25.13, 0.055), "TPE": (121.545, 25.035, 0.055), "HSZ": (120.97, 24.80, 0.05),
    "TC": (120.675, 24.15, 0.07), "CHS": (120.54, 24.08, 0.035), "CYS": (120.45, 23.48, 0.04),
    "TN": (120.20, 23.00, 0.06), "KH": (120.29, 22.65, 0.065), "PTS": (120.49, 22.67, 0.035),
}
disc = {k: Point(x, y).buffer(r, quad_segs=8) for k, (x, y, r) in DISC.items()}
disc["XS"] = Point(120.93, 24.775).buffer(0.085, quad_segs=8).difference(disc["HSZ"])      # 香山（1982 劃入新竹市）
disc["XG"] = Point(120.34, 22.55).buffer(0.05, quad_segs=8).difference(disc["KH"])         # 小港（1979 劃入高雄市）
discs_all = unary_union(list(disc.values()))

# ---- 其餘縣的 Voronoi 代表點 ----
SEEDS = {
    "NTP": [(121.43, 25.02), (121.75, 24.95), (121.60, 24.90), (121.63, 25.22), (121.44, 25.17), (121.50, 24.88)],
    "NEIHU": [(121.59, 25.07), (121.60, 25.03), (121.575, 24.99)],       # 內湖、南港、景美、木柵
    "SHILIN": [(121.52, 25.13), (121.55, 25.17)],                         # 士林、北投
    "ILA": [(121.72, 24.72), (121.84, 24.60), (121.55, 24.60)],
    "TYN": [(121.31, 24.99), (121.20, 24.93), (121.36, 24.85), (121.38, 24.72)],
    "HSZC": [(121.02, 24.87), (121.15, 24.78), (121.30, 24.62), (121.12, 24.70)],
    "MIA": [(120.82, 24.57), (120.70, 24.47), (120.95, 24.50), (120.85, 24.40)],
    "TCC": [(120.72, 24.25), (120.62, 24.33), (120.83, 24.25), (121.20, 24.28), (120.70, 24.05), (120.60, 24.20)],
    "CHC": [(120.40, 24.05), (120.50, 23.95), (120.45, 23.85), (120.30, 23.92), (120.55, 24.13)],
    "NAN": [(120.68, 23.91), (120.95, 23.96), (121.05, 23.70), (120.85, 23.78), (121.15, 24.05)],
    "YUN": [(120.53, 23.71), (120.35, 23.62), (120.40, 23.78), (120.22, 23.60)],
    "CYC": [(120.25, 23.45), (120.18, 23.36), (120.45, 23.58), (120.65, 23.45), (120.85, 23.50), (120.55, 23.33)],
    "TNC": [(120.30, 23.30), (120.18, 23.18), (120.30, 23.05), (120.50, 23.20), (120.40, 23.02), (120.10, 23.12)],
    "KHC": [(120.40, 22.66), (120.30, 22.80), (120.45, 22.88), (120.60, 22.95), (120.72, 23.15), (120.42, 22.52)],
    "PTC": [(120.52, 22.78), (120.65, 22.72), (120.55, 22.55), (120.62, 22.40), (120.72, 22.10), (120.80, 22.00), (120.45, 22.47)],
    "TTT": [(121.15, 22.76), (121.40, 23.20), (121.25, 23.12), (121.10, 23.0), (120.95, 22.45), (120.88, 22.30)],
    "HUA": [(121.45, 23.65), (121.30, 23.42), (121.62, 23.95), (121.55, 24.15), (121.30, 23.95)],
}
seed_pts = [(Point(x, y), a) for a, pts in SEEDS.items() for x, y in pts]
cells = voronoi_diagram(MultiPoint([p for p, _ in seed_pts]), envelope=land.envelope.buffer(0.5))
atom = {}
for c in cells.geoms:
    for p, a in seed_pts:
        if c.contains(p):
            atom.setdefault(a, []).append(c.intersection(land).difference(discs_all))
            break
atom = {a: unary_union(v) for a, v in atom.items()}
for k in ["KEL", "TPE", "HSZ", "TC", "CHS", "CYS", "TN", "KH", "PTS", "XS", "XG"]:
    atom[k] = disc[k].intersection(land)
pad = lambda b, d=0.04: box(b["lngMin"] - d, b["latMin"] - d, b["lngMax"] + d, b["latMax"] + d)
# 小琉球屬屏東縣（1945–1949 年屬高雄縣，隨 PTC 原子）、龜山島屬宜蘭縣（1945–1949 年屬臺北縣，隨 ILA 原子）；用 taiwan-islands.json 的海岸線，略加外擴以免取樣點落在海岸線上
isle = lambda i: unary_union([Polygon(r).buffer(0) for r in next(x for x in json.load(open(os.path.join(DATA, "taiwan-islands.json"), encoding="utf-8"))["islands"] if x["id"] == i)["polygons"]]).buffer(0.003)
atom["PTC"] = unary_union([atom["PTC"], isle("xiaoliuqiu")])
atom["ILA"] = unary_union([atom["ILA"], isle("guishan")])
atom["PEN"], atom["KIN"], atom["LIE"] = pad(islands["penghu"]), pad(islands["kinmen"]), pad(islands["matsu"])
atom["TTT"] = unary_union([atom["TTT"], pad(islands["green"]), pad(islands["lanyu"])])  # 綠島、蘭嶼屬臺東縣
# CYC 的原子名稱在資料裡也代表「嘉義縣」本體；以下 CYCx / TNCx 等同 CYC / TNC，保留給閱讀
for a, b in [("CYCx", "CYC"), ("TNCx", "TNC"), ("KHCx", "KHC")]:
    atom[a] = atom[b]

# ---- 各縣市沿革（lineage -> 區段）----
APPROX = "範圍為示意，不是精確邊界。"
S_WIKI = {"title": "臺灣行政區劃（維基百科，引國史館臺灣文獻館與內政部沿革）", "url": "https://zh.wikipedia.org/wiki/%E8%87%BA%E7%81%A3%E8%A1%8C%E6%94%BF%E5%8D%80%E5%8A%83", "strength": "reference"}
def W(t, u): return {"title": t, "url": "https://zh.wikipedia.org/wiki/" + u, "strength": "reference"}
RULER_46 = ("臺灣省行政長官公署（1947 年起為臺灣省政府）", "Taiwan Provincial Administrative Executive Office (Taiwan Provincial Government from 1947)")
RULER_PROV = ("臺灣省政府", "Taiwan Provincial Government")
RULER_FJ = ("福建省政府（中華民國）", "Fujian Provincial Government (Republic of China)")

def seg(s, e, name, en, typ, atoms, desc, capital, ruler=RULER_PROV, src=None, color_key=None):
    return dict(s=s, e=e, name=name, en=en, type=typ, atoms=atoms, desc=desc, capital=capital, ruler=ruler, src=src or [])

L = {}
L["tpc"] = [
    seg(1945, 1948, "臺北縣", "Taipei County", "county", ["NTP", "ILA", "SHILIN", "NEIHU"], "1945 年接收後，日治臺北州（臺北市、基隆市除外）改制為臺北縣，範圍涵蓋今日的新北市、宜蘭縣與士林、北投等地，是八縣之一；宜蘭市為縣轄市。", "板橋", RULER_46),
    seg(1949, 1949, "臺北縣", "Taipei County", "county", ["NTP", "ILA", "NEIHU"], "1949 年，臺北縣的北投鎮、士林鎮劃出，成立直屬臺灣省的草山管理局，臺北縣範圍縮小。", "板橋"),
    seg(1950, 1967, "臺北縣", "Taipei County", "county", ["NTP", "NEIHU"], "1950 年行政區重劃，宜蘭縣另立，臺北縣縮為今日新北市加上內湖、南港、景美、木柵等地。縣治在板橋。", "板橋"),
    seg(1968, 2009, "臺北縣", "Taipei County", "county", ["NTP"], "1968 年內湖、南港、景美、木柵等鄉鎮劃入臺北市後，臺北縣縮為今日新北市的範圍。2007 年起準用部分直轄市規定。", "板橋"),
    seg(2010, END, "新北市", "New Taipei City", "municipality", ["NTP"], "2010 年 12 月 25 日由臺北縣升格為直轄市，改名新北市（「新的臺北市」之意），成為五都之一，是人口最多的直轄市。", "板橋", ("新北市政府（行政院直轄）", "New Taipei City Government")),
]
L["tpe"] = [
    seg(1945, 1966, "臺北市", "Taipei City", "city", ["TPE"], "1945 年接收時是臺灣省九個省轄市之一；1950 年重劃後為 5 個省轄市之一，也是省政府所在地。範圍只有舊市區。", "臺北", RULER_46),
    seg(1967, 1967, "臺北市（直轄市）", "Taipei City (Special Municipality)", "municipality", ["TPE"], "1967 年 7 月 1 日升格為直轄市（當時稱院轄市），脫離臺灣省，直屬行政院。1968 年才擴大範圍。", "臺北", ("臺北市政府（行政院直轄）", "Taipei City Government")),
    seg(1968, END, "臺北市", "Taipei City", "municipality", ["TPE", "NEIHU", "SHILIN"], "1968 年，原臺北縣的內湖、南港、景美、木柵，與陽明山管理局的北投、士林併入，範圍擴大成今日的臺北市。2010 年與新北市等四市並列為五都（2014 年起六都）。", "臺北", ("臺北市政府（行政院直轄）", "Taipei City Government")),
]
L["yms"] = [
    seg(1949, 1949, "草山管理局", "Caoshan Administration Bureau", "bureau", ["SHILIN"], "1949 年，臺北縣北投鎮、士林鎮劃出成立草山管理局，直屬臺灣省，作為臺北市周邊的特別管理區。", "草山"),
    seg(1950, 1967, "陽明山管理局", "Yangmingshan Administration Bureau", "bureau", ["SHILIN"], "1950 年 4 月草山管理局改名陽明山管理局（草山也改稱陽明山）。1968 年北投、士林併入臺北市，管理局於 1974 年撤銷。", "陽明山"),
]
L["kel"] = [seg(1945, END, "基隆市", "Keelung City", "city", ["KEL"], "1945 年起一直是省轄市（日治時期的基隆市延續），名稱沒有改變。是臺灣北部的主要港口。", "基隆")]
L["ila"] = [seg(1950, END, "宜蘭縣", "Yilan County", "county", ["ILA"], "1945–1949 年屬臺北縣，1950 年行政區重劃時獨立設縣，縣治宜蘭市。", "宜蘭")]
L["tyn"] = [
    seg(1950, 2013, "桃園縣", "Taoyuan County", "county", ["TYN"], "1945–1949 年屬新竹縣，1950 年行政區重劃時獨立設縣，縣治桃園。2011 年起準用部分直轄市規定。", "桃園"),
    seg(2014, END, "桃園市", "Taoyuan City", "municipality", ["TYN"], "2014 年 12 月 25 日由桃園縣升格為直轄市，改名桃園市，行政區劃變為六都、13 縣、3 市。", "桃園", ("桃園市政府（行政院直轄）", "Taoyuan City Government")),
]
L["hszc"] = [
    seg(1945, 1949, "新竹縣", "Hsinchu County", "county", ["HSZC", "XS", "TYN", "MIA"], "1945 年接收後，日治新竹州（新竹市除外）改制為新竹縣，範圍包含今日的桃園與苗栗。", "新竹", RULER_46),
    seg(1950, 1981, "新竹縣", "Hsinchu County", "county", ["HSZC", "XS", "HSZ"], "1950 年重劃，桃園、苗栗另立縣；新竹市降為縣轄市，併入新竹縣（縣治在新竹市）。", "新竹"),
    seg(1982, END, "新竹縣", "Hsinchu County", "county", ["HSZC"], "1982 年新竹市升格為省轄市並納入香山，新竹縣縣治遷到竹北（原在新竹市）。", "竹北"),
]
L["hsz"] = [
    seg(1945, 1949, "新竹市", "Hsinchu City", "city", ["HSZ"], "1945 年是九個省轄市之一；1950 年重劃時降為新竹縣的縣轄市。", "新竹", RULER_46),
    seg(1982, END, "新竹市", "Hsinchu City", "city", ["HSZ", "XS"], "1982 年 7 月由縣轄市升格為省轄市，同時把新竹縣的香山鄉劃入，改成香山區。", "新竹"),
]
L["mia"] = [seg(1950, END, "苗栗縣", "Miaoli County", "county", ["MIA"], "1945–1949 年屬新竹縣，1950 年重劃時獨立設縣，縣治苗栗。", "苗栗")]
L["tcc"] = [
    seg(1945, 1949, "臺中縣", "Taichung County", "county", ["TCC", "CHC", "NAN"], "1945 年由日治臺中州（臺中市、彰化市除外）改制，範圍包含今日的彰化縣與南投縣。", "臺中", RULER_46),
    seg(1950, 2009, "臺中縣", "Taichung County", "county", ["TCC"], "1950 年重劃，彰化縣、南投縣另立，臺中縣縮為今日臺中市外圍。縣治原在臺中市，後遷豐原。", "豐原"),
]
L["tc"] = [
    seg(1945, 2009, "臺中市", "Taichung City", "city", ["TC"], "1945 年起是省轄市，範圍只有舊市區，與環繞的臺中縣分治。", "臺中"),
    seg(2010, END, "臺中市", "Taichung City", "municipality", ["TC", "TCC"], "2010 年 12 月 25 日，省轄的臺中縣與臺中市合併升格為直轄市，仍叫臺中市，面積大增。", "臺中", ("臺中市政府（行政院直轄）", "Taichung City Government")),
]
L["chc"] = [seg(1950, END, "彰化縣", "Changhua County", "county", ["CHC", "CHS"], "1945–1949 年屬臺中縣（彰化市為省轄市），1950 年重劃時獨立設縣，彰化市成為縣轄市。", "彰化")]
L["chs"] = [seg(1945, 1949, "彰化市", "Changhua City", "city", ["CHS"], "1945 年是九個省轄市之一；1950 年重劃時降為彰化縣的縣轄市。", "彰化", RULER_46)]
L["nan"] = [seg(1950, END, "南投縣", "Nantou County", "county", ["NAN"], "1945–1949 年屬臺中縣，1950 年重劃時獨立設縣。1956 年臺灣省政府疏遷到南投縣中興新村。", "南投")]
L["yun"] = [seg(1950, END, "雲林縣", "Yunlin County", "county", ["YUN"], "1945–1949 年屬臺南縣，1950 年重劃時獨立設縣，縣治斗六。", "斗六")]
L["cyc"] = [
    seg(1950, 1981, "嘉義縣", "Chiayi County", "county", ["CYC", "CYS"], "1945–1949 年屬臺南縣，1950 年重劃時獨立設縣；嘉義市降為縣轄市，縣治在嘉義市。", "嘉義"),
    seg(1982, END, "嘉義縣", "Chiayi County", "county", ["CYC"], "1982 年嘉義市升格為省轄市後，嘉義縣範圍縮小，縣治在嘉義市以外另設（後遷太保）。", "太保"),
]
L["cys"] = [
    seg(1945, 1949, "嘉義市", "Chiayi City", "city", ["CYS"], "1945 年是九個省轄市之一；1950 年重劃時降為嘉義縣的縣轄市。", "嘉義", RULER_46),
    seg(1982, END, "嘉義市", "Chiayi City", "city", ["CYS"], "1982 年 7 月由縣轄市升格為省轄市，與嘉義縣分治。", "嘉義"),
]
L["tnc"] = [
    seg(1945, 1949, "臺南縣", "Tainan County", "county", ["TNC", "CYC", "YUN"], "1945 年由日治臺南州（臺南市、嘉義市除外）改制，範圍包含今日的雲林縣與嘉義縣。", "新營", RULER_46),
    seg(1950, 2009, "臺南縣", "Tainan County", "county", ["TNC"], "1950 年重劃，雲林縣、嘉義縣另立，臺南縣縮為今日臺南市外圍。縣治新營。", "新營"),
]
L["tn"] = [
    seg(1945, 2009, "臺南市", "Tainan City", "city", ["TN"], "1945 年起是省轄市，範圍只有舊市區。臺南是清領前期的府城，是臺灣歷史最久的城市。", "臺南"),
    seg(2010, END, "臺南市", "Tainan City", "municipality", ["TN", "TNC"], "2010 年 12 月 25 日，省轄的臺南縣與臺南市合併升格為直轄市，仍叫臺南市。", "臺南", ("臺南市政府（行政院直轄）", "Tainan City Government")),
]
L["khc"] = [
    seg(1945, 1949, "高雄縣", "Kaohsiung County", "county", ["KHC", "PTC", "XG"], "1945 年由日治高雄州（高雄市、屏東市除外）改制，範圍包含今日的屏東縣（屏東市為省轄市）。", "鳳山", RULER_46),
    seg(1950, 1978, "高雄縣", "Kaohsiung County", "county", ["KHC", "XG"], "1950 年重劃，屏東縣另立，高雄縣縮小，縣治鳳山。", "鳳山"),
    seg(1979, 2009, "高雄縣", "Kaohsiung County", "county", ["KHC"], "1979 年小港鄉劃歸高雄市，高雄縣範圍再縮小。縣治鳳山。", "鳳山"),
]
L["kh"] = [
    seg(1945, 1978, "高雄市", "Kaohsiung City", "city", ["KH"], "1945 年起是省轄市（日治高雄市延續），範圍為舊市區。", "高雄"),
    seg(1979, 2009, "高雄市", "Kaohsiung City", "municipality", ["KH", "XG"], "1979 年 7 月 1 日升格為直轄市，並納入高雄縣小港鄉。", "高雄", ("高雄市政府（行政院直轄）", "Kaohsiung City Government")),
    seg(2010, END, "高雄市", "Kaohsiung City", "municipality", ["KH", "XG", "KHC"], "2010 年 12 月 25 日，省轄的高雄縣併入直轄的高雄市，仍叫高雄市，成為面積最大的都會之一。鳳山從縣治變成高雄市鳳山區。", "高雄", ("高雄市政府（行政院直轄）", "Kaohsiung City Government")),
]
L["ptc"] = [seg(1950, END, "屏東縣", "Pingtung County", "county", ["PTC", "PTS"], "1945–1949 年屬高雄縣（屏東市為省轄市），1950 年重劃時獨立設縣，屏東市成為縣轄市，縣治屏東。", "屏東")]
L["pts"] = [seg(1945, 1949, "屏東市", "Pingtung City", "city", ["PTS"], "1945 年是九個省轄市之一；1950 年重劃時降為屏東縣的縣轄市。", "屏東", RULER_46)]
L["ttt"] = [seg(1945, END, "臺東縣", "Taitung County", "county", ["TTT"], "1945 年由日治臺東廳改制為縣，名稱延續至今，轄區含綠島、蘭嶼。", "臺東", RULER_46)]
L["hua"] = [seg(1945, END, "花蓮縣", "Hualien County", "county", ["HUA"], "1945 年由日治花蓮港廳改制為花蓮縣（舊稱花蓮港），花蓮市為縣轄市。", "花蓮", RULER_46)]
L["pen"] = [seg(1945, END, "澎湖縣", "Penghu County", "county", ["PEN"], "1945 年由日治澎湖廳改制為澎湖縣，縣治馬公。範圍只畫示意方框，澎湖列島由眾多島嶼組成。", "馬公", RULER_46)]
L["kin"] = [
    seg(1945, 1948, "金門縣", "Kinmen County", "county", ["KIN"], "金門縣於 1915 年設縣，屬福建省。1945 年日本投降後中華民國收復，當時屬福建省，不在臺灣省八縣九市之內。", "金城", RULER_FJ, [W("金門縣（維基百科）", "%E9%87%91%E9%96%80%E7%B8%A3")]),
    seg(1949, 1952, "金門軍管區", "Kinmen Military Administration Zone", "bureau", ["KIN"], "1949 年古寧頭戰役後，金門縣政府建制撤銷，改為軍管區行政公署，由軍方管理。", "金城", ("金門防衛部（軍管）", "Kinmen Defense Command"), [W("金門縣（維基百科）", "%E9%87%91%E9%96%80%E7%B8%A3")]),
    seg(1953, END, "金門縣", "Kinmen County", "county", ["KIN"], "1953 年結束軍管，恢復金門縣政府，仍屬福建省；1992 年前實施戰地政務，由軍方主導地方行政，1992 年金馬解嚴。", "金城", RULER_FJ, [W("金門縣（維基百科）", "%E9%87%91%E9%96%80%E7%B8%A3")]),
]
L["lie"] = [
    seg(1949, 1952, "馬祖列島（軍管）", "Matsu Islands (military administration)", "bureau", ["LIE"], "1949 年中華民國政府撤退後，仍控制馬祖列島，由軍方管理。", "南竿", ("馬祖防衛部（軍管）", "Matsu Defense Command"), [W("連江縣（中華民國）（維基百科）", "%E9%80%A3%E6%B1%9F%E7%B8%A3_(%E4%B8%AD%E8%8F%AF%E6%B0%91%E5%9C%8B)")]),
    seg(1953, END, "連江縣", "Lienchiang County (Matsu)", "county", ["LIE"], "1953 年 8 月在馬祖列島復設連江縣政府（原連江縣大部分在中國大陸），屬福建省，與金門同樣實施戰地政務，1992 年金馬解嚴。", "南竿", RULER_FJ, [W("連江縣（中華民國）（維基百科）", "%E9%80%A3%E6%B1%9F%E7%B8%A3_(%E4%B8%AD%E8%8F%AF%E6%B0%91%E5%9C%8B)")]),
]

# ---- 配色：相鄰的縣市顏色不同（貪婪著色）----
PALETTE = ["#c9785d", "#5e8fa8", "#8a9a5b", "#b08bb5", "#d1a24a", "#5fa08e", "#a67c6d", "#7c8fc4", "#c06f8a"]
lin_atoms = {k: unary_union([atom[a] for s in v for a in s["atoms"]]) for k, v in L.items()}
color = {}
for k in L:
    used = {color[j] for j in color if lin_atoms[k].buffer(0.003).intersects(lin_atoms[j])}
    color[k] = next(c for c in PALETTE if c not in used)

def rnd(g):
    def r(c): return [round(c[0], 4), round(c[1], 4)]
    polys = [g] if g.geom_type == "Polygon" else list(g.geoms)
    out = []
    for p in polys:
        if p.area < 2e-5: continue
        out.append([[r(c) for c in p.exterior.coords]] + [[r(c) for c in h.coords] for h in p.interiors if Polygon(h).area > 2e-5])
    return {"type": "Polygon", "coordinates": out[0]} if len(out) == 1 else {"type": "MultiPolygon", "coordinates": out}

# 離島的範圍是方框，標籤點改放在縣治（要落在陸地上）
CENTER = {"pen": [119.566, 23.566], "kin": [118.317, 24.433], "lie": [119.95, 26.16]}
def center(g):
    p = max((g.geoms if g.geom_type == "MultiPolygon" else [g]), key=lambda q: q.area).representative_point()
    return [round(p.x, 3), round(p.y, 3)]

WIKI_PAGE = {"tpc": ("新北市", "%E6%96%B0%E5%8C%97%E5%B8%82"), "tpe": ("臺北市", "%E8%87%BA%E5%8C%97%E5%B8%82"), "tyn": ("桃園市", "%E6%A1%83%E5%9C%92%E5%B8%82"), "tc": ("臺中市", "%E8%87%BA%E4%B8%AD%E5%B8%82"), "tn": ("臺南市", "%E8%87%BA%E5%8D%97%E5%B8%82"), "kh": ("高雄市", "%E9%AB%98%E9%9B%84%E5%B8%82")}
out = []
for k, segs in L.items():
    for s in segs:
        g = unary_union([atom[a] for a in s["atoms"]])
        sources = [S_WIKI] + s["src"]
        if k in WIKI_PAGE and s["s"] >= 1967:
            sources.append(W(WIKI_PAGE[k][0] + "（維基百科）", WIKI_PAGE[k][1]))
        out.append({
            "id": f"roc-{k}-{s['s']}", "era_id": "roc", "year_start": s["s"], "year_end": s["e"],
            "name": s["name"], "name_en": s["en"], "type": s["type"], "ruler": s["ruler"][0], "ruler_en": s["ruler"][1],
            "approximate": True, "geometry": rnd(g), "center": CENTER.get(k) or center(g), "color": color[k],
            "description": s["desc"] + APPROX, "events": [], "sources": sources, "capital": s["capital"],
        })

p = os.path.join(DATA, "territories.json")
d = json.load(open(p, encoding="utf-8"))
d["territories"] = [t for t in d["territories"] if t["era_id"] != "roc"] + out
open(p, "w", encoding="utf-8").write(json.dumps(d, ensure_ascii=False, indent=2) + "\n")
print(len(out), "筆；", len(json.dumps(out, ensure_ascii=False)) // 1024, "KB")
