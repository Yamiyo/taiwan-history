import outline from "../data/taiwan-outline.json" with { type: "json" };
import heightmap from "../data/taiwan-heightmap.json" with { type: "json" };
import islandsRaw from "../data/taiwan-islands.json" with { type: "json" };
import insetHeights from "../data/islands-heightmap.json" with { type: "json" };

export const POLYGON = outline.polygon as [number, number][]; // [lng, lat]，本島
export const HM = heightmap;

type Ring = [number, number][];
type Grid = { width: number; height: number; bbox: Bbox; data: number[] };
type Bbox = { lngMin: number; lngMax: number; latMin: number; latMax: number };
export type IslandId = "taiwan" | "penghu" | "green" | "lanyu" | "xiaoliuqiu" | "guishan" | "kinmen" | "matsu";
const ISLANDS = islandsRaw.islands as unknown as { id: Exclude<IslandId, "taiwan">; name: string; bbox: Bbox; polygons: Ring[] }[];
const RINGS: { id: IslandId; ring: Ring; box: [number, number, number, number] }[] = [
  { id: "taiwan", ring: POLYGON, box: bboxOf(POLYGON) },
  ...ISLANDS.flatMap((i) => i.polygons.map((ring) => ({ id: i.id, ring, box: bboxOf(ring) }))),
];
function bboxOf(r: Ring): [number, number, number, number] {
  const xs = r.map((p) => p[0]), ys = r.map((p) => p[1]);
  return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
}

/** 場景尺度：1 緯度 = SCALE 單位；中心點 */
export const SCALE = 2.2;
export const CENTER = { lat: 23.6, lng: 121.0 };
/** Q 版高度誇張倍率（相對真實比例） */
export const HEIGHT_EXAG = 3;
/** 離島（澎湖、綠島、蘭嶼、小琉球、龜山島、金門、馬祖）相對本島再放大的倍率，否則比例尺下幾乎是平的 */
export const ISLAND_BOOST = 8;
const COS = Math.cos((CENTER.lat * Math.PI) / 180);
const M_TO_UNIT = SCALE / 111_000; // 1 公尺 = 多少場景單位（真實比例）
const toX = (lng: number) => (lng - CENTER.lng) * COS * SCALE;
const toZ = (lat: number) => -(lat - CENTER.lat) * SCALE;

/**
 * 地圖分三塊（patch）：本島＋澎湖＋綠島＋蘭嶼照真實位置；金門、馬祖離福建很近，
 * 以「插圖」方式搬到本島西北方的海面，維持同樣比例尺，避免鏡頭拉遠讓本島變小。
 */
export type Patch = {
  id: "main" | "kinmen" | "matsu"; bbox: Bbox; grid: Grid; polygons: Ring[];
  dx: number; dz: number; w: number; d: number; cx: number; cz: number; sx: number; sy: number; texW: number; label?: string;
};
function makePatch(id: Patch["id"], bbox: Bbox, grid: Grid, polygons: Ring[], target: [number, number] | null, sx: number, texW: number, label?: string): Patch {
  const w = toX(bbox.lngMax) - toX(bbox.lngMin), d = toZ(bbox.latMin) - toZ(bbox.latMax);
  const rx = (toX(bbox.lngMin) + toX(bbox.lngMax)) / 2, rz = (toZ(bbox.latMin) + toZ(bbox.latMax)) / 2;
  const dx = target ? target[0] - rx : 0, dz = target ? target[1] - rz : 0;
  return { id, bbox, grid, polygons, dx, dz, w, d, cx: rx + dx, cz: rz + dz, sx, sy: Math.round((sx * d) / w), texW, label };
}
const isl = (id: string) => ISLANDS.find((i) => i.id === id)!;
const ih = insetHeights as unknown as Record<string, Grid>;
export const PATCHES: Patch[] = [
  makePatch("main", HM.bbox, HM as unknown as Grid, [POLYGON, ...ISLANDS.filter((i) => ["penghu", "green", "lanyu", "xiaoliuqiu", "guishan"].includes(i.id)).flatMap((i) => i.polygons)], null, 192, 512),
  // 金門、馬祖放在真實經緯度（target = null，不再搬到插圖位置）
  makePatch("kinmen", isl("kinmen").bbox, ih.kinmen, isl("kinmen").polygons, null, 96, 512, "金門"),
  makePatch("matsu", isl("matsu").bbox, ih.matsu, isl("matsu").polygons, null, 96, 512, "馬祖"),
];
const inBox = (b: Bbox, lat: number, lng: number) => lng >= b.lngMin && lng <= b.lngMax && lat >= b.latMin && lat <= b.latMax;
/** (lat,lng) 屬於哪一塊地圖：金門、馬祖的範圍優先，其餘為主圖 */
export function patchOf(lat: number, lng: number): Patch {
  return inBox(PATCHES[1].bbox, lat, lng) ? PATCHES[1] : inBox(PATCHES[2].bbox, lat, lng) ? PATCHES[2] : PATCHES[0];
}

function sample(grid: Grid, lat: number, lng: number): number {
  const { width: w, height: h, bbox: b, data } = grid;
  const fx = ((lng - b.lngMin) / (b.lngMax - b.lngMin)) * w - 0.5;
  const fy = ((b.latMax - lat) / (b.latMax - b.latMin)) * h - 0.5;
  if (fx < -0.5 || fy < -0.5 || fx > w - 0.5 || fy > h - 0.5) return 0;
  const x0 = Math.max(0, Math.min(w - 2, Math.floor(fx))), y0 = Math.max(0, Math.min(h - 2, Math.floor(fy)));
  const tx = Math.min(1, Math.max(0, fx - x0)), ty = Math.min(1, Math.max(0, fy - y0));
  const g = (x: number, y: number) => data[y * w + x];
  return (g(x0, y0) * (1 - tx) + g(x0 + 1, y0) * tx) * (1 - ty) + (g(x0, y0 + 1) * (1 - tx) + g(x0 + 1, y0 + 1) * tx) * ty;
}

function inRing(ring: Ring, lat: number, lng: number): boolean {
  let c = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if (yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

/** 點落在哪個島的海岸多邊形內；都不在則 null */
export function islandAt(lat: number, lng: number): IslandId | null {
  for (const r of RINGS) if (lng >= r.box[0] && lng <= r.box[1] && lat >= r.box[2] && lat <= r.box[3] && inRing(r.ring, lat, lng)) return r.id;
  return null;
}
/** 點是否在本島海岸多邊形內（ray casting） */
export const insideTaiwan = (lat: number, lng: number) => inRing(POLYGON, lat, lng);
/** 點是否在某一塊地圖的陸地內（本島或離島） */
export const insidePatchLand = (p: Patch, lat: number, lng: number) => p.polygons.some((r) => inRing(r, lat, lng));

/**
 * 平滑高程（公尺）：以 Catmull-Rom 雙三次內插取樣，給黏土地形頂點用。
 * 雙線性在格點邊界會折角，等高層輪廓看起來一格一格；雙三次讓輪廓成為連續曲線。
 * 量測與檢查（例如玉山高度）仍用 rawElevationOf。
 */
export function smoothElevationOf(p: Patch, lat: number, lng: number): number {
  const { width: w, height: h, bbox: b, data } = p.grid;
  const fx = ((lng - b.lngMin) / (b.lngMax - b.lngMin)) * w - 0.5;
  const fy = ((b.latMax - lat) / (b.latMax - b.latMin)) * h - 0.5;
  if (fx < -0.5 || fy < -0.5 || fx > w - 0.5 || fy > h - 0.5) return 0;
  const x1 = Math.floor(fx), y1 = Math.floor(fy), tx = fx - x1, ty = fy - y1;
  const g = (x: number, y: number) => data[Math.min(h - 1, Math.max(0, y)) * w + Math.min(w - 1, Math.max(0, x))];
  const cr = (a: number, b0: number, c: number, d: number, t: number) => b0 + 0.5 * t * (c - a + t * (2 * a - 5 * b0 + 4 * c - d + t * (3 * (b0 - c) + d - a)));
  const row = (y: number) => cr(g(x1 - 1, y), g(x1, y), g(x1 + 1, y), g(x1 + 2, y), tx);
  return cr(row(y1 - 1), row(y1), row(y1 + 1), row(y1 + 2), ty);
}

/** 本島格點的真實高程（公尺），雙線性內插；範圍外為 0 */
export const elevationAt = (lat: number, lng: number) => sample(HM as unknown as Grid, lat, lng);

/** 某一塊地圖格點的真實高程（公尺） */
export const rawElevationOf = (p: Patch, lat: number, lng: number) => sample(p.grid, lat, lng);

/** 顯示用高程（公尺）：離島乘上 ISLAND_BOOST，並至少 10 m，確保低平島嶼也有立體感 */
export function displayElevationAt(lat: number, lng: number): number {
  const p = patchOf(lat, lng), raw = sample(p.grid, lat, lng), id = islandAt(lat, lng);
  return id && id !== "taiwan" ? Math.max(raw, 10) * ISLAND_BOOST : raw;
}

/** 高程（公尺）-> 場景 y（連續高度；烘焙腳本沿用） */
export const heightToScene = (m: number) => m * M_TO_UNIT * HEIGHT_EXAG;

/**
 * 紙雕等高層：每層的起始高程（公尺）。地形量化成固定厚度的紙片，
 * 離島與本島用同一套分層，不再額外放大（澎湖幾乎是平的，這是真實的）。
 */
export const BANDS = [0, 100, 300, 600, 1000, 1500, 2000, 2500, 3000, 3500];
/** 陸地最底層的高度，與每層紙片厚度（場景單位） */
export const LAND_Y = 0.02;
export const BAND_STEP = 0.024;
export function bandOf(m: number): number {
  let b = 0;
  for (let i = 1; i < BANDS.length; i++) if (m >= BANDS[i]) b = i;
  return b;
}
export const bandToScene = (b: number) => LAND_Y + b * BAND_STEP;

/**
 * 等高層邊緣的圓角：每層高程區間最後 EDGE 比例的那一段，會用 smoothstep 平滑爬升到下一層。
 * 層與層之間變成柔和的斜坡；頂點高度不再只有離散的幾個值，層的邊界會落在格點之間，
 * 所以俯視時的輪廓是平順的曲線，而不是沿著格點走的鋸齒台階。
 */
export const BAND_EDGE = 0.3;
/** 高程 -> 所在層 b 與往下一層的過渡量 t（0 = 本層平台，1 = 已到下一層） */
export function bandBlend(m: number): { b: number; t: number } {
  if (!(m > 0)) return { b: 0, t: 0 };
  const b = bandOf(m);
  if (b >= BANDS.length - 1) return { b, t: 0 };
  const f = (m - BANDS[b]) / (BANDS[b + 1] - BANDS[b]);
  const u = Math.min(1, Math.max(0, (f - (1 - BAND_EDGE)) / BAND_EDGE));
  return { b, t: u * u * (3 - 2 * u) };
}
/** 真實高程（公尺）-> 黏土層的場景 y（含圓角過渡） */
export const terrainY = (m: number) => {
  const { b, t } = bandBlend(m);
  return bandToScene(b) + t * BAND_STEP;
};

/** 離島資料 */
export const OUTLYING = ISLANDS;

/** 場景座標（未含高度）：x 向東、z 向南 */
export const sceneXZ = (lat: number, lng: number): [number, number] => [toX(lng), toZ(lat)];

/** 經緯度 -> 場景座標 [x, y, z]：x 向東、z 向南（北在畫面上方）、y 為紙雕層頂面高度 */
export function latLngToScene(lat: number, lng: number, lift = 0): [number, number, number] {
  const p = patchOf(lat, lng);
  // 與地形頂點用同一個平滑高程，標點才會剛好貼在黏土層上
  return [toX(lng) + p.dx, terrainY(smoothElevationOf(p, lat, lng)) + lift, toZ(lat) + p.dz];
}
