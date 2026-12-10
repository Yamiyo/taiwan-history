// 黏土場景：放在地圖上的立體小模型，只在對應時代出現。
// 有 event_id 的場景，點下去會打開該事件；沒有的（部落、億載金城）打開場景本身的說明。
// 屠殺、災難類事件（二二八、霧社、地震等）刻意不做成可愛的黏土人。

export type DioramaKind = "portuguese-ship" | "zeelandia" | "san-salvador" | "koxinga-fleet" | "amis-village" | "eternal-castle" | "railway" | "freeway";

export type Diorama = {
  id: DioramaKind;
  name: string;
  year_label: string;
  eras: string[];          // 出現在哪些時代（timeline.ts 的 era id）
  lat: number;
  lng: number;
  rot?: number;            // 繞 y 軸旋轉（弧度）
  event_id?: string;       // 點擊時打開的事件
  group_id?: string;       // 點擊時打開的族群
  hides_marker?: boolean;  // 場景與事件同址時，隱藏原本的事件標記
  description: string;
};

export const DIORAMAS: Diorama[] = [
  {
    id: "portuguese-ship", name: "葡萄牙船隊", year_label: "16 世紀中葉", eras: ["prehistory"],
    lat: 23.25, lng: 119.95, rot: -0.5, event_id: "n-02",
    description: "16 世紀葡萄牙商船往來麻六甲、澳門與日本，航線經過台灣海峽。相傳船員遠望台灣，稱它為 Ilha Formosa（美麗之島）；最早的年份與所指的島嶼，學界仍有不同說法。",
  },
  {
    id: "amis-village", name: "阿美族部落", year_label: "數百年來至今", eras: ["prehistory"],
    lat: 23.35, lng: 121.36, group_id: "amis",
    description: "花東縱谷與海岸平原上的阿美族部落。每年夏天的豐年祭（Ilisin），族人依年齡階級圍成圓圈牽手歌舞，感謝祖靈與豐收。",
  },
  {
    id: "zeelandia", name: "熱蘭遮城", year_label: "1624 年起建", eras: ["dutch-spanish", "zheng"],
    lat: 23.0011, lng: 120.1645, rot: 0.2, event_id: "d-03", hides_marker: true,
    description: "荷蘭東印度公司在大員（今台南安平）以磚石興建的方形城堡，四角有稜堡，是荷蘭在台灣的統治中心。1661 年起被鄭成功的軍隊圍城，1662 年荷蘭人投降。",
  },
  {
    id: "san-salvador", name: "聖薩爾瓦多城", year_label: "1626 年起建", eras: ["dutch-spanish"],
    lat: 25.1462, lng: 121.7497, rot: -0.3, event_id: "d-04", hides_marker: true,
    description: "西班牙人在雞籠的社寮島（今基隆和平島）興建的城堡，是西班牙在北台灣的據點。1642 年被荷蘭人攻下。",
  },
  {
    id: "koxinga-fleet", name: "鄭成功的艦隊", year_label: "1661 年", eras: ["zheng"],
    lat: 23.08, lng: 119.98, event_id: "d-05",
    description: "1661 年鄭成功率軍從金門料羅灣出發，經澎湖，趁潮水由鹿耳門進入台江內海登陸，圍攻熱蘭遮城。選到這個事件時，艦隊會從金門重新航行一次。",
  },
  {
    id: "eternal-castle", name: "億載金城", year_label: "1876 年完工", eras: ["qing"],
    lat: 22.988, lng: 120.162, rot: 0.15, event_id: "r3-18", hides_marker: true,
    description: "牡丹社事件後，清廷派沈葆楨來台加強海防，在安平興建西式砲台，四周有護城河，安置英國製阿姆斯壯砲，1876 年完工。今為國定古蹟。",
  },
  {
    id: "railway", name: "縱貫鐵路的蒸汽火車", year_label: "1908 年", eras: ["japan"],
    lat: 24.137, lng: 120.6868, rot: 1.2, event_id: "d-09", hides_marker: true,
    description: "1908 年基隆到打狗（高雄）的縱貫鐵路全線通車，通車典禮在台中公園舉行。南北往來從過去的好幾天大幅縮短。",
  },
  {
    id: "freeway", name: "十大建設：中山高速公路", year_label: "1974–1979", eras: ["roc"],
    lat: 24.98, lng: 121.28, rot: -0.35, event_id: "r3-39",
    description: "1970 年代政府推動十大建設，中山高速公路 1978 年全線通車，是台灣第一條高速公路。場景裡的工人與穿卡其制服的學生，代表那個年代的生活樣貌。",
  },
];

/** 鄭成功艦隊的航線：金門料羅灣 → 澎湖 → 鹿耳門（[lat, lng]） */
// 終點停在鹿耳門外海（往西退一點），避免與同時代的熱蘭遮城模型重疊
export const KOXINGA_ROUTE: [number, number][] = [[24.40, 118.42], [24.05, 118.95], [23.56, 119.52], [23.25, 119.86], [23.08, 119.98]];

export const dioramasInEra = (eraId: string) => DIORAMAS.filter((d) => d.eras.includes(eraId));
export const dioramaOfEvent = (eventId: string) => DIORAMAS.find((d) => d.event_id === eventId);
