// 歷史地區劃分資料結構

export interface Source {
  title: string;
  author?: string;
  year?: number;
  url?: string;
  /** 來源強弱：official=政府／官方機構，academic=學術論文或研究機構，reference=百科等輔助來源 */
  strength?: "official" | "academic" | "reference";
}

export type TerritoryType =
  | "colonial"      // 殖民勢力範圍
  | "prefecture"    // 府
  | "county"        // 縣
  | "subprefecture" // 廳
  | "city"          // 省轄市（中華民國）
  | "municipality"  // 直轄市（中華民國）
  | "bureau"        // 管理局、軍管區（中華民國）
  | "district"      // 堡/支廳
  | "indigenous"    // 原住民領域
  | "disputed"      // 爭議地區
  | "uncontrolled"; // 未納入管轄

export interface GeoJSONGeometry {
  type: "Polygon" | "MultiPolygon";
  coordinates: number[][][] | number[][][][];
}

export interface Subdivision {
  id: string;
  name: string;
  center: [number, number];
}

/** 當時的據點／舊地名，會直接標在地圖上 */
export interface HistoricPlace {
  name: string;          // 當時的中文稱呼，例：大員
  name_local?: string;   // 當時的外文稱呼，例：Tayouan
  modern: string;        // 今日位置，例：台南安平
  lat: number;
  lng: number;
  note?: string;
}

export interface Territory {
  id: string;
  era_id: string;
  year_start: number;
  year_end: number;

  // 基本資訊
  name: string;
  name_local?: string;
  name_en: string;
  type: TerritoryType;

  // 統治資訊
  ruler: string;
  ruler_en: string;
  parent?: string;

  // 地理資訊
  geometry: GeoJSONGeometry;
  center: [number, number]; // [lng, lat]
  color: string;

  // 說明
  description: string;
  capital?: string;
  population?: string;

  // 下級行政區
  subdivisions?: Subdivision[];

  // 當時的據點與舊地名
  places?: HistoricPlace[];
  /** 範圍是否為示意（非精確邊界） */
  approximate?: boolean;
  /** 只畫外框、不填色（用於「府」這類包含其他區塊的上級單位，避免與下級疊色） */
  outline_only?: boolean;

  // 相關資料
  events?: string[];
  sources: Source[];
}

// 從 JSON 載入的資料結構
export interface TerritoriesData {
  territories: Territory[];
}

// 輔助函數：根據時代 ID 篩選地區
export function getTerritoriesByEra(territories: Territory[], eraId: string): Territory[] {
  return territories.filter(t => t.era_id === eraId);
}

/**
 * 某時代內、某一年的地區劃分。
 * 有區塊涵蓋該年就只顯示涵蓋的；沒有（例如日治 1895–1919 尚無 1920 年州廳制，或 1683 年清朝剛接手）
 * 就顯示離該年最近的一組，並由說明文字註明年份範圍。
 */
export function getTerritoriesAt(territories: Territory[], eraId: string, year: number): Territory[] {
  const inEra = territories.filter(t => t.era_id === eraId);
  const dist = (t: Territory) => (year < t.year_start ? t.year_start - year : year > t.year_end ? year - t.year_end : 0);
  const min = Math.min(...inEra.map(dist));
  const group = inEra.filter(t => dist(t) === min);
  // 距離相同但較晚才開始的區塊（例如 1926 年才有的澎湖廳）不併入較早的一組
  const start = Math.min(...group.map(t => t.year_start));
  return min === 0 ? group : group.filter(t => t.year_start === start);
}

// 輔助函數：根據年份篩選地區
export function getTerritoriesByYear(territories: Territory[], year: number): Territory[] {
  return territories.filter(t => year >= t.year_start && year <= t.year_end);
}

// 輔助函數：根據 ID 查找地區
export function getTerritoryById(territories: Territory[], id: string): Territory | undefined {
  return territories.find(t => t.id === id);
}

/** 地圖標籤只顯示地名與區塊：拿掉名稱尾端的括號說明（年份、改名、狀態）。完整名稱與年份留在卡片裡 */
export const placeName = (name: string): string => name.replace(/\s*[（(][^）)]*[）)]\s*$/, "");
