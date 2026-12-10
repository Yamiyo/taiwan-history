// 地圖螢幕層的版面演算法（純函式，可在 Node 測試）：
// 1. 事件圖釘太近就合併成數字泡泡；2. 文字標籤依優先順序擺放，撞到介面、圖釘、黏土場景或其他標籤就隱藏。

export type Box = { x0: number; y0: number; x1: number; y1: number };

export const overlaps = (a: Box, b: Box) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
export const grow = (b: Box, p: number): Box => ({ x0: b.x0 - p, y0: b.y0 - p, x1: b.x1 + p, y1: b.y1 + p });
export const centerBox = (x: number, y: number, w: number, h: number): Box => ({ x0: x - w / 2, y0: y - h / 2, x1: x + w / 2, y1: y + h / 2 });

export type PinPt = { id: string; x: number; y: number; major: boolean; /** 選中的事件：永遠單獨顯示，不併入泡泡 */ fixed: boolean };
export type Cluster = { x: number; y: number; ids: string[]; major: boolean };

/**
 * 貪婪聚合：重大事件優先當「種子」，其餘圖釘若離某個種子不到 r 像素就併進去。
 * 只回傳成員 ≥ 2 的泡泡；hidden 是被併入泡泡、不該再單獨畫出的圖釘。泡泡位置取成員平均。
 */
export function clusterPins(pins: PinPt[], r: number): { clusters: Cluster[]; hidden: Set<string> } {
  const order = pins.filter((p) => !p.fixed).sort((a, b) => Number(b.major) - Number(a.major));
  const groups: { sx: number; sy: number; members: PinPt[] }[] = [];
  const r2 = r * r;
  for (const p of order) {
    let best: (typeof groups)[number] | null = null, bd = r2;
    for (const g of groups) {
      const d = (g.sx - p.x) ** 2 + (g.sy - p.y) ** 2;
      if (d < bd) { bd = d; best = g; }
    }
    if (best) best.members.push(p);
    else groups.push({ sx: p.x, sy: p.y, members: [p] });
  }
  const clusters: Cluster[] = [];
  const hidden = new Set<string>();
  for (const g of groups) {
    if (g.members.length < 2) continue;
    const n = g.members.length;
    clusters.push({
      x: g.members.reduce((s, m) => s + m.x, 0) / n,
      y: g.members.reduce((s, m) => s + m.y, 0) / n,
      ids: g.members.map((m) => m.id),
      major: g.members.some((m) => m.major),
    });
    for (const m of g.members) hidden.add(m.id);
  }
  return { clusters, hidden };
}

export type LabelCand = {
  key: string;
  box: Box;
  /** 越小越重要，先擺 */
  prio: number;
  /** 「重」字牌本來就貼在自己的圖釘上，只需要避開介面與其他標籤 */
  ignorePins?: boolean;
};

/**
 * 依優先順序擺放標籤，回傳要顯示的 key。
 * obstacles：介面卡片、數字泡泡、黏土場景（所有標籤都要避開）；pins：單獨顯示的圖釘（ignorePins 的可以壓上去）。
 * view：可見範圍，超出就不顯示。
 */
export function placeLabels(cands: LabelCand[], obstacles: Box[], pins: Box[], view: Box): Set<string> {
  const shown = new Set<string>();
  const placed: Box[] = [];
  const sorted = cands.slice().sort((a, b) => a.prio - b.prio);
  for (const c of sorted) {
    const b = c.box;
    if (b.x0 < view.x0 || b.y0 < view.y0 || b.x1 > view.x1 || b.y1 > view.y1) continue;
    if (obstacles.some((o) => overlaps(b, o))) continue;
    if (!c.ignorePins && pins.some((o) => overlaps(b, o))) continue;
    if (placed.some((o) => overlaps(b, o))) continue;
    placed.push(b);
    shown.add(c.key);
  }
  return shown;
}

/**
 * 選中事件時，讓它落在「可視區」中央，而不是被右側卡片或底部時間軸蓋住。
 * 回傳相對畫面中心的位移（像素）：負值 = 目標應在中心的左方／上方。
 */
export function freeArea(W: number, H: number, occluders: Box[]): Box {
  let x0 = 0, x1 = W, y0 = 0, y1 = H;
  for (const o of occluders) {
    const w = o.x1 - o.x0, h = o.y1 - o.y0;
    if (w <= 0 || h <= 0) continue;
    // 貼右側的高面板（桌機卡片）
    if (o.x0 > W * 0.45 && h > H * 0.35) x1 = Math.min(x1, o.x0);
    // 貼底部的寬面板（時間軸、手機卡片）
    else if (o.y1 > H * 0.5 && o.y0 > H * 0.12 && w > W * 0.5) y1 = Math.min(y1, o.y0);
    // 貼左側的高面板（桌機的族群總覽、圖層）
    else if (o.x1 < W * 0.55 && o.x0 < W * 0.1 && w > W * 0.15 && h > H * 0.35) x0 = Math.max(x0, o.x1);
    // 貼頂部的寬條（頂列）
    else if (o.y1 < H * 0.2 && w > W * 0.3) y0 = Math.max(y0, o.y1);
  }
  if (x1 - x0 < W * 0.3) { x0 = 0; x1 = W; } // 可視區太窄就不偏移
  if (y1 - y0 < H * 0.15) { y0 = 0; y1 = H; }
  return { x0, y0, x1, y1 };
}

export function freeAreaOffset(W: number, H: number, occluders: Box[]): { ox: number; oy: number } {
  const a = freeArea(W, H, occluders);
  return { ox: (a.x0 + a.x1) / 2 - W / 2, oy: (a.y0 + a.y1) / 2 - H / 2 };
}

/**
 * 泡泡事件清單的位置（螢幕座標）：上方放得下就放泡泡上方，否則放下方；左右夾在畫面內（留 m 像素邊）。
 * 回傳清單的中心 x、錨點 y，以及是否在泡泡上方（上方時 y 是清單底邊，下方時是頂邊）。
 */
export function clusterListPos(bx: number, by: number, w: number, h: number, W: number, m = 8): { x: number; y: number; above: boolean } {
  const x = Math.min(Math.max(bx, w / 2 + m), W - w / 2 - m);
  const above = by - 40 - h >= m;
  return { x, y: above ? by - 40 : by + 16, above };
}
