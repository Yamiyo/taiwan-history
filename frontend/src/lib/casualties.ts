import raw from "../data/casualties.json" with { type: "json" };

export type CasualtyStat = { label: string; value: string; checked: boolean };
export type CasualtyRow = { who: string; stats: CasualtyStat[] };
/** conflict：戰爭與衝突；persecution：政治迫害；disaster：天災 */
export type Casualties = { kind: "conflict" | "persecution" | "disaster"; rows: CasualtyRow[]; note?: string };

const DATA = (raw as unknown as { events: Record<string, Casualties> }).events;

export const casualtiesOf = (eventId: string): Casualties | undefined => DATA[eventId];

export const CASUALTY_TITLE: Record<Casualties["kind"], string> = {
  conflict: "死傷",
  persecution: "受難人數",
  disaster: "災情",
};
