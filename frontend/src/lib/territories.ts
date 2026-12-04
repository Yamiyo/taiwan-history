// 歷史地區劃分資料結構

export interface Source {
  title: string;
  author?: string;
  year?: number;
  url?: string;
}

export type TerritoryType =
  | "colonial"      // 殖民勢力範圍
  | "prefecture"    // 府
  | "county"        // 縣
  | "subprefecture" // 廳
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

// 輔助函數：根據年份篩選地區
export function getTerritoriesByYear(territories: Territory[], year: number): Territory[] {
  return territories.filter(t => year >= t.year_start && year <= t.year_end);
}

// 輔助函數：根據 ID 查找地區
export function getTerritoryById(territories: Territory[], id: string): Territory | undefined {
  return territories.find(t => t.id === id);
}
