import raw from "@/data/events.json";

export type EventPhoto = {
  url: string; file_page: string; attribution: string; license: string; license_url: string; imagined?: boolean;
};
export type HistoryEvent = {
  id: string; era: string; year: number; year_label: string; title: string; title_en: string;
  summary: string; summary_en: string; aka: string[]; location: string; reflection?: string;
  lat: number; lng: number; island?: string; severity: "normal" | "major";
  sources: { title: string; url: string }[]; photos: EventPhoto[];
};

/** 依年份排序，供時間軸與上一個／下一個切換使用 */
export const EVENTS: HistoryEvent[] = (raw as HistoryEvent[]).slice().sort((a, b) => a.year - b.year);
