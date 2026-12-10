// 把勢力範圍、族群分布、舊地名直接畫進地形貼圖（CanvasTexture）。
// 貼圖會與紙雕層的頂點顏色相乘：白色 = 不改變，有顏色 = 疊印上去；海岸外 alpha = 0 會被 alphaTest 裁掉。
import type { GeoJSONGeometry, Territory } from "./territories";
import type { IndigenousGroup } from "./indigenous";

type Bbox = { lngMin: number; lngMax: number; latMin: number; latMax: number };
export type Ring = number[][]; // [[lng, lat], ...]

/** Polygon 與 MultiPolygon 統一成「多邊形陣列，每個多邊形是 [外環, 洞...]」 */
export function polygonsOf(g: GeoJSONGeometry): Ring[][] {
  return g.type === "Polygon" ? [g.coordinates as number[][][]] : (g.coordinates as number[][][][]);
}

function inRing(ring: Ring, lng: number, lat: number): boolean {
  let c = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if (yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

/** 點是否落在幾何範圍內（外環內、且不在洞內） */
export function inGeometry(g: GeoJSONGeometry, lng: number, lat: number): boolean {
  return polygonsOf(g).some(([outer, ...holes]) => inRing(outer, lng, lat) && !holes.some((h) => inRing(h, lng, lat)));
}

/** 最大外環的頂點平均，當作標籤位置 */
export function labelPoint(g: GeoJSONGeometry): [number, number] {
  let best: Ring = [];
  for (const [outer] of polygonsOf(g)) if (outer.length > best.length) best = outer;
  const pts = best.length > 1 && best[0][0] === best[best.length - 1][0] && best[0][1] === best[best.length - 1][1] ? best.slice(0, -1) : best;
  const n = pts.length || 1;
  return [pts.reduce((s, p) => s + p[0], 0) / n, pts.reduce((s, p) => s + p[1], 0) / n];
}

export type OverlayInput = {
  coast: Ring[];                 // 本島與近海離島的海岸線（決定陸地範圍）
  territories: Territory[];
  groups: IndigenousGroup[];
  selectedTerritoryId: string | null;
  selectedGroupId: string | null;
  opacity: number;               // 0~1，圖例上的「疊印濃度」
};


function hexA(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

/** 斜線網紋：用於「未受殖民政權控制」這類沒有單一統治者的範圍 */
function hatch(ctx: CanvasRenderingContext2D, color: string, f: number) {
  const s = Math.max(8, Math.round(14 * f));
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const x = c.getContext("2d", { willReadFrequently: true })!; // CPU 畫布：小貼圖走 GPU 光柵，上傳到 WebGL 時主執行緒要同步等 GPU
  x.strokeStyle = color; x.lineWidth = Math.max(1, 1.6 * f);
  x.beginPath(); x.moveTo(0, s); x.lineTo(s, 0); x.moveTo(-s / 2, s / 2); x.lineTo(s / 2, -s / 2); x.moveTo(s / 2, s * 1.5); x.lineTo(s * 1.5, s / 2); x.stroke();
  return ctx.createPattern(c, "repeat")!;
}

/** f：線寬、字級倍率。本島貼圖為 1；離島貼圖像素密度較高，傳入「本島每單位像素 / 離島每單位像素」的反比，讓線寬在畫面上看起來一致 */
export function paintOverlay(canvas: HTMLCanvasElement, B: Bbox, input: OverlayInput, f = canvas.width / 1536) {
  const W = canvas.width, H = canvas.height;
  // willReadFrequently：用 CPU 繪製。這張貼圖只是靜態色塊，走 GPU 光柵會讓主執行緒在上傳貼圖時同步等 GPU（軟體渲染的環境下特別久）
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  const px = (lng: number) => ((lng - B.lngMin) / (B.lngMax - B.lngMin)) * W;
  const py = (lat: number) => ((B.latMax - lat) / (B.latMax - B.latMin)) * H;
  const path = (rings: Ring[]) => {
    const p = new Path2D();
    for (const r of rings) {
      r.forEach(([lng, lat], i) => (i ? p.lineTo(px(lng), py(lat)) : p.moveTo(px(lng), py(lat))));
      p.closePath();
    }
    return p;
  };
  const geomPath = (g: GeoJSONGeometry) => path(polygonsOf(g).flat());

  ctx.clearRect(0, 0, W, H);
  const coast = path(input.coast);
  ctx.fillStyle = "#ffffff";
  ctx.fill(coast, "evenodd");

  ctx.save();
  ctx.clip(coast, "evenodd");

  // 族群分布：模糊色暈，刻意不畫硬邊界（傳統領域本來就沒有單一精確界線）
  for (const g of input.groups) {
    const on = g.id === input.selectedGroupId;
    ctx.filter = `blur(${Math.round(14 * f)}px)`;
    ctx.fillStyle = hexA(g.territory_color, (on ? 0.75 : 0.45) * input.opacity);
    ctx.fill(geomPath(g.traditional_territory), "evenodd");
    ctx.filter = "none";
    if (on) {
      // 選中的族群：再畫一圈虛線與淡淡的底色，從族群總覽點進來時一眼看得到領域範圍（仍是大致分布，不是精確界線）
      const p = geomPath(g.traditional_territory);
      ctx.fillStyle = hexA(g.territory_color, 0.55 * input.opacity);
      ctx.fill(p, "evenodd");
      ctx.strokeStyle = hexA(g.territory_color, 0.95);
      ctx.lineWidth = 8 * f;
      ctx.setLineDash([22 * f, 12 * f]);
      ctx.stroke(p);
      ctx.setLineDash([]);
    }
  }

  // 勢力範圍：疊印色塊 + 邊界線；沒有單一統治者的範圍用斜線網紋
  for (const t of input.territories) {
    const on = t.id === input.selectedTerritoryId;
    const p = geomPath(t.geometry);
    if (t.type === "uncontrolled") {
      ctx.globalAlpha = (on ? 0.8 : 0.5) * input.opacity;
      ctx.fillStyle = hatch(ctx, t.color, f);
      ctx.fill(p, "evenodd");
      ctx.globalAlpha = 1;
    } else {
      if (!t.outline_only) {
        ctx.fillStyle = hexA(t.color, (on ? 0.55 : 0.35) * input.opacity);
        ctx.fill(p, "evenodd");
      }
      ctx.strokeStyle = hexA(t.color, Math.min(1, 0.95 * input.opacity + 0.2));
      ctx.lineWidth = (on ? 5 : 3) * f;
      ctx.setLineDash(t.approximate ? [12 * f, 6 * f] : []);
      ctx.stroke(p);
      ctx.setLineDash([]);
    }
  }
  ctx.restore();

  // 海岸墨線
  ctx.lineJoin = "round"; ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(36,50,60,0.4)"; // 黏土風：海岸只留一圈淡淡的壓痕
  ctx.lineWidth = 2 * f;
  ctx.stroke(coast);
  // 文字（勢力、族群名稱、舊地名）不畫在貼圖上：貼圖覆蓋在等高台階上，字會跟著扭曲。
  // 改由 Taiwan.tsx 的 MapLabels 以浮在地形上方的標籤呈現。
}
