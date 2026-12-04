// 台灣原住民族群與部落資料結構

import type { Source, GeoJSONGeometry } from "./territories";

export type GroupCategory = "recognized" | "pingpu" | "subgroup";
export type LanguageStatus = "spoken" | "endangered" | "reviving" | "extinct";

export interface IndigenousGroup {
  id: string;
  name: string;
  name_native: string;
  name_en: string;

  // 分類
  category: GroupCategory;
  recognized_year?: number;
  parent_group?: string;
  subgroups?: string[];

  // 語言
  language_family: string;
  language_status: LanguageStatus;
  dialects?: string[];

  // 傳統領域
  traditional_territory: GeoJSONGeometry;
  territory_color: string;

  // 人口
  population_historic?: string;
  population_current?: number;

  // 文化特徵
  culture: {
    social_structure: string;
    subsistence: string[];
    notable_customs: string[];
    housing?: string;
    clothing?: string;
    language_note?: string;
    spiritual_belief?: string;
  };

  // 說明
  description: string;
  description_en: string;
  migration_history?: string;

  // 名人
  notable_figures?: string[];

  // 相關資料
  events: string[];
  tribes: string[];
  sources: Source[];
}

export interface MigrationPoint { name: string; lat: number; lng: number }

/** 一段遷徙：可直接連成路線（from → to）。approximate=true 表示年代或起訖點只是約略 */
export interface Migration {
  period: string;          // 顯示用的年代文字，例：「1823 年起」
  year_start: number | null;
  year_end: number | null;
  approximate: boolean;
  from: MigrationPoint;
  to: MigrationPoint;
  reason: string;
  source: Source;
}

export interface Tribe {
  id: string;
  group_id: string; // 所屬族群

  // 名稱
  name: string;
  name_native: string;
  name_historic?: string[];
  name_en: string;

  // 位置
  location: {
    lat: number;
    lng: number;
  };
  region: string;
  modern_location?: string;
  /** 座標精確度說明（多數是現今對應地名的中心點，不是舊社的精確位址） */
  location_note?: string;

  // 時間
  year_established?: number;
  year_relocated?: number;
  still_exists: boolean;

  // 說明
  description: string;
  migration_history?: string;
  /** 結構化的遷徙路線 */
  migrations?: Migration[];

  // 人口
  population_historic?: string;
  population_current?: string;

  // 文化遺址
  cultural_sites?: string[];

  // 重要習俗
  notable_practices?: string[];

  // 重要事件（結構化）
  notable_events?: Array<{
    year: number;
    event: string;
    description: string;
  }>;

  // 相關資料
  events: string[];
  related_tribes: string[];
  sources: Source[];
}

// 從 JSON 載入的資料結構
export interface IndigenousGroupsData {
  groups: IndigenousGroup[];
}

export interface TribesData {
  tribes: Tribe[];
}

// 輔助函數：根據族群 ID 獲取所有部落
export function getTribesByGroup(tribes: Tribe[], groupId: string): Tribe[] {
  return tribes.filter(t => t.group_id === groupId);
}

// 輔助函數：根據 ID 查找族群
export function getGroupById(groups: IndigenousGroup[], id: string): IndigenousGroup | undefined {
  return groups.find(g => g.id === id);
}

// 輔助函數：根據 ID 查找部落
export function getTribeById(tribes: Tribe[], id: string): Tribe | undefined {
  return tribes.find(t => t.id === id);
}

// 輔助函數：獲取仍存在的部落
export function getExistingTribes(tribes: Tribe[]): Tribe[] {
  return tribes.filter(t => t.still_exists);
}

// 輔助函數：按類別分組族群
export function groupByCategory(groups: IndigenousGroup[]): Record<GroupCategory, IndigenousGroup[]> {
  return {
    recognized: groups.filter(g => g.category === "recognized"),
    pingpu: groups.filter(g => g.category === "pingpu"),
    subgroup: groups.filter(g => g.category === "subgroup")
  };
}
