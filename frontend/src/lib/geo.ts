import outline from "../data/taiwan-outline.json" with { type: "json" };
import heightmap from "../data/taiwan-heightmap.json" with { type: "json" };

export const POLYGON = outline.polygon as [number, number][]; // [lng, lat]
export const HM = heightmap;

/** 場景尺度：1 緯度 = SCALE 單位；中心點 */
export const SCALE = 2.2;
export const CENTER = { lat: 23.6, lng: 121.0 };
/** Q 版高度誇張倍率（相對真實比例） */
export const HEIGHT_EXAG = 3;
const COS = Math.cos((CENTER.lat * Math.PI) / 180);
const M_TO_UNIT = SCALE / 111_000; // 1 公尺 = 多少場景單位（真實比例）

/** 取得 (lat,lng) 的高程（公尺），雙線性內插；範圍外為 0 */
export function elevationAt(lat: number, lng: number): number {
  const { width: w, height: h, bbox: b, data } = HM;
  const fx = ((lng - b.lngMin) / (b.lngMax - b.lngMin)) * w - 0.5;
  const fy = ((b.latMax - lat) / (b.latMax - b.latMin)) * h - 0.5;
  if (fx < -0.5 || fy < -0.5 || fx > w - 0.5 || fy > h - 0.5) return 0;
  const x0 = Math.max(0, Math.min(w - 2, Math.floor(fx))), y0 = Math.max(0, Math.min(h - 2, Math.floor(fy)));
  const tx = Math.min(1, Math.max(0, fx - x0)), ty = Math.min(1, Math.max(0, fy - y0));
  const g = (x: number, y: number) => data[y * w + x];
  return (g(x0, y0) * (1 - tx) + g(x0 + 1, y0) * tx) * (1 - ty) + (g(x0, y0 + 1) * (1 - tx) + g(x0 + 1, y0 + 1) * tx) * ty;
}

/** 高程（公尺）-> 場景 y */
export const heightToScene = (m: number) => m * M_TO_UNIT * HEIGHT_EXAG;

/** 經緯度 -> 場景座標 [x, y, z]：x 向東、z 向南（北在畫面上方）、y 為地表高度 */
export function latLngToScene(lat: number, lng: number, lift = 0): [number, number, number] {
  return [(lng - CENTER.lng) * COS * SCALE, heightToScene(elevationAt(lat, lng)) + lift, -(lat - CENTER.lat) * SCALE];
}

/** 點是否在本島海岸多邊形內（ray casting） */
export function insideTaiwan(lat: number, lng: number): boolean {
  let c = false;
  for (let i = 0, j = POLYGON.length - 1; i < POLYGON.length; j = i++) {
    const [xi, yi] = POLYGON[i], [xj, yj] = POLYGON[j];
    if (yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
