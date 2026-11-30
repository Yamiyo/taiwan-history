import raw from "@/data/events.json";

export type HistoryEvent = {
  id: string; era: string; year: number; title: string; summary: string;
  lat: number; lng: number; severity: "normal" | "major"; placeholder?: boolean;
  sources: { title: string; url: string }[]; photos: { url: string; credit: string; license: string }[];
};

/** 依年份排序，供時間軸與上一個／下一個切換使用 */
export const EVENTS: HistoryEvent[] = (raw as HistoryEvent[]).slice().sort((a, b) => a.year - b.year);
