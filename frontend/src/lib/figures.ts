// Q 版公仔角色的說明資料（名稱、時代、服裝重點）。造型本身在 components/Figure.tsx。
// 服裝是依常見圖像與文獻描述簡化的示意，不是精確考證；原住民族服飾各族、各部落差異很大，這裡只取阿美族豐年祭的代表元素。

export type FigureId =
  | "koxinga" | "zheng-soldier"
  | "dutch-soldier" | "dutch-merchant"
  | "spanish-soldier" | "spanish-friar"
  | "portuguese-sailor"
  | "amis-man" | "amis-woman"
  | "qing-soldier" | "qing-official"
  | "jp-conductor"
  | "roc-worker" | "roc-student";

export type FigureMeta = {
  id: FigureId;
  name: string;
  era: string;          // 顯示用的時代名稱
  era_id: string;       // timeline.ts 的頂層時代 id
  scene?: string;       // 出現在哪個黏土場景（dioramas.ts 的 id）
  outfit: string[];     // 造型重點
  note: string;         // 一句話說明
  unverified?: boolean; // 服飾細節尚未查證
};

export const FIGURES: FigureMeta[] = [
  {
    id: "portuguese-sailor", name: "葡萄牙水手", era: "16 世紀", era_id: "prehistory", scene: "portuguese-ship",
    outfit: ["紅色便帽", "寬鬆襯衫與及膝褲", "手持星盤（航海觀測天體的儀器）"],
    note: "相傳葡萄牙船員稱台灣為 Ilha Formosa。當時還沒有望遠鏡（17 世紀初才發明），航海靠星盤與羅盤。",
  },
  {
    id: "amis-man", name: "阿美族青年", era: "傳統服飾", era_id: "prehistory", scene: "amis-village",
    outfit: ["紅色為主的上衣（近代豐年祭常見；傳統以黑色為主）", "情人袋（alofo）斜背在身側", "白色羽毛頭飾（文獻有羽毛帽，白色查無依據）"],
    note: "以豐年祭的盛裝為參考，簡化示意。2026-12 查證：情人袋與羽毛帽有文獻支持（國立自然科學博物館、原住民族委員會族群介紹）；紅色上衣是近代豐年祭常見的配色，傳統以黑色為主（臺北時報 2015）；「白色」羽毛查無依據。各部落、年齡階級的服飾不同，所以仍標示待查證。",
    unverified: true,
  },
  {
    id: "amis-woman", name: "阿美族女性", era: "傳統服飾", era_id: "prehistory", scene: "amis-village",
    outfit: ["紅色上衣（年輕女性盛裝以紅色為主，年長者以黑色為主）", "黑色裙與白色綁腿（裙多為黑布白邊；綁腿黑底纏白布條）", "綴有彩色絨球的頭飾（文獻為珠飾帽、羽毛帽或花冠，絨球查無依據）"],
    note: "以豐年祭的盛裝為參考，簡化示意。2026-12 查證：紅色上衣、黑色裙、白色綁腿有文獻支持（國立自然科學博物館〈阿美族〉）；頭飾上的彩色絨球查無依據（文獻記載的是珠飾帽、羽毛帽，另有鮮花花冠），所以仍標示待查證。細節因部落而異。",
    unverified: true,
  },
  {
    id: "dutch-soldier", name: "荷蘭東印度公司士兵", era: "荷西時期", era_id: "dutch-spanish", scene: "zeelandia",
    outfit: ["插羽毛的寬簷帽", "白色皺領（拉夫領）", "橘色肩帶", "火繩槍"],
    note: "17 世紀荷蘭的典型裝扮。橘色象徵領導荷蘭獨立的奧蘭治家族。",
  },
  {
    id: "dutch-merchant", name: "荷蘭商務員", era: "荷西時期", era_id: "dutch-spanish", scene: "zeelandia",
    outfit: ["黑色外衣", "白色皺領", "帳簿"],
    note: "東印度公司在大員負責鹿皮、砂糖與絲綢貿易的職員。",
  },
  {
    id: "spanish-soldier", name: "西班牙士兵", era: "荷西時期", era_id: "dutch-spanish", scene: "san-salvador",
    outfit: ["莫里恩盔（兩端翹起的頭盔）", "金屬胸甲", "長戟"],
    note: "從馬尼拉北上、駐守雞籠聖薩爾瓦多城的士兵。",
  },
  {
    id: "spanish-friar", name: "道明會修士", era: "荷西時期", era_id: "dutch-spanish", scene: "san-salvador",
    outfit: ["白色會衣", "黑色斗篷", "木十字架"],
    note: "西班牙時期在北台灣傳教的多為道明會修士，常見的打扮是白衣加黑斗篷。",
  },
  {
    id: "koxinga", name: "鄭成功", era: "鄭氏時期", era_id: "zheng", scene: "koxinga-fleet",
    outfit: ["明式將領頭盔（頂端紅纓）", "紅色戰袍與金色甲片", "披風", "手指前方指揮艦隊"],
    note: "1661 年率軍從金門出發攻台。盔甲是依明代將領圖像簡化的示意。",
  },
  {
    id: "zheng-soldier", name: "鄭軍士兵", era: "鄭氏時期", era_id: "zheng", scene: "koxinga-fleet",
    outfit: ["鐵盔", "鐵甲背心", "藤牌（盾牌）與長槍"],
    note: "鄭軍以披重甲的「鐵人」與持藤牌的步兵聞名。",
  },
  {
    id: "qing-soldier", name: "清軍兵勇", era: "清治時期", era_id: "qing", scene: "eternal-castle",
    outfit: ["涼帽（夏天的錐形官帽）", "辮子", "胸前「勇」字圓補"],
    note: "清代地方招募的「勇營」士兵，制服胸前常有「兵」或「勇」字。",
  },
  {
    id: "qing-official", name: "清朝官員", era: "清治時期", era_id: "qing", scene: "eternal-castle",
    outfit: ["官帽與頂戴、花翎", "胸前方形補子", "朝珠"],
    note: "代表牡丹社事件後來台督辦海防的官員（不是特定人物的肖像）。",
  },
  {
    id: "jp-conductor", name: "日治時期鐵道員", era: "日治時期", era_id: "japan", scene: "railway",
    outfit: ["立領制服與金色鈕扣", "大盤帽", "信號燈"],
    note: "1908 年縱貫鐵路全線通車，鐵道員是當時最摩登的職業之一。",
  },
  {
    id: "roc-worker", name: "十大建設工人", era: "中華民國時期（1970 年代）", era_id: "roc", scene: "freeway",
    outfit: ["黃色安全帽", "藍色工作服", "脖子上的毛巾", "捲起的藍圖"],
    note: "1970 年代十大建設時期的工程人員。",
  },
  {
    id: "roc-student", name: "1970 年代學生", era: "中華民國時期（1970 年代）", era_id: "roc", scene: "freeway",
    outfit: ["卡其色制服", "大盤帽", "斜背書包"],
    note: "當時高中男生常見的卡其制服與大盤帽。",
  },
];

export const figureMeta = (id: FigureId) => FIGURES.find((f) => f.id === id);
