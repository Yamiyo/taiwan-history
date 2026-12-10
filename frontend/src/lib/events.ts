import raw from "@/data/events.json";
// 第三輪補充事件（政治、戰爭、文化建設）。獨立成檔：events.json 會由 scripts/build-events-live.mjs 從 draft 重新產生
import round3 from "@/data/events.round3.json";

export type EventPhoto = {
  url: string; file_page: string; attribution: string; license: string; license_url: string; imagined?: boolean;
  /** 傷亡現場等較沉重的照片：預設模糊，點一下才顯示；warning 是模糊時顯示的說明 */
  sensitive?: boolean; warning?: string;
};
export type HistoryEvent = {
  id: string; era: string; /** 子時期（中華民國時期才有） */ sub_era?: string; year: number; year_label: string; title: string; title_en: string;
  summary: string; summary_en: string; aka: string[]; location: string; reflection?: string;
  lat: number; lng: number; island?: string; severity: "normal" | "major";
  /** 分類：政治、戰爭與衝突、文化、建設、經濟、社會、原住民族（第三輪起才有） */
  category?: string;
  sources: { title: string; url: string }[]; photos: EventPhoto[];
};

/** 依年份排序，供時間軸與上一個／下一個切換使用（同年份依原本順序） */
export const EVENTS: HistoryEvent[] = [...(raw as HistoryEvent[]), ...(round3 as HistoryEvent[])].sort((a, b) => a.year - b.year);
