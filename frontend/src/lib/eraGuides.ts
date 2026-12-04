import raw from "../data/era-guides.json" with { type: "json" };

export type EraGuide = {
  era_id: string;
  one_line: string;
  start: string;           // 這個時代怎麼開始
  built: string[];         // 建設與新事物
  lost: string[];          // 被破壞或失去的
  positive: string[];      // 常見的正面評價
  negative: string[];      // 常見的負面評價、代價與爭議
  qa: { q: string; a: string }[];
  end: string;             // 怎麼結束
};

export const ERA_GUIDES = (raw as unknown as { guides: EraGuide[] }).guides;
export const guideOf = (eraId: string) => ERA_GUIDES.find((g) => g.era_id === eraId);
