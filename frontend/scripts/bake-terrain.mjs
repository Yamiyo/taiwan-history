// 預先烘焙地形：public/terrain/map.png（水彩貼圖，海岸外透明）與 heights.bin（Int16 公尺，供地形幾何）
// 執行：node scripts/bake-terrain.mjs（Node >= 22.18）。海岸墨線仍由前端以 Path2D 疊畫。
import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import * as THREE from "three";
import { CENTER, HM, SCALE, elevationAt, insideTaiwan } from "../src/lib/geo.ts";

const B = HM.bbox, COS = Math.cos((CENTER.lat * Math.PI) / 180);
const PLANE_W = (B.lngMax - B.lngMin) * COS * SCALE, PLANE_D = (B.latMax - B.latMin) * SCALE;
// 與 Taiwan.tsx 原本相同：THREE.Color 內插後把數值直接當 0~255 寫入貼圖
const PALETTE = [[0, "#dfe3b0"], [150, "#cdd6a0"], [700, "#a9bd8c"], [1500, "#a3a583"], [2300, "#b5a283"], [3000, "#cbbfae"], [3500, "#ece6da"], [3952, "#fbf8f1"]];
function ramp(m) {
  let i = 0;
  while (i < PALETTE.length - 2 && m > PALETTE[i + 1][0]) i++;
  const t = Math.min(1, Math.max(0, (m - PALETTE[i][0]) / (PALETTE[i + 1][0] - PALETTE[i][0])));
  const a = new THREE.Color(PALETTE[i][1]), b = new THREE.Color(PALETTE[i + 1][1]);
  return [a.r + (b.r - a.r) * t, a.g + (b.g - a.g) * t, a.b + (b.b - a.b) * t];
}
const LUT = new Float32Array(3 * 4001);
for (let m = 0; m <= 4000; m++) LUT.set(ramp(m), m * 3);

const TW = 512, TH = Math.round((TW * PLANE_D) / PLANE_W);
const lng = (px) => B.lngMin + (px / TW) * (B.lngMax - B.lngMin);
const lat = (py) => B.latMax - (py / TH) * (B.latMax - B.latMin);
const cache = new Float32Array(TW * TH);
for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) cache[y * TW + x] = elevationAt(lat(y + 0.5), lng(x + 0.5));
const g = (x, y) => cache[Math.min(TH - 1, Math.max(0, y)) * TW + Math.min(TW - 1, Math.max(0, x))];
const GN = 40, grid = new Float32Array((GN + 1) * (GN + 1));
let seed = 7;
for (let i = 0; i < grid.length; i++) { seed = (seed * 16807) % 2147483647; grid[i] = seed / 2147483647; }
const wash = (x, y) => {
  const fx = (x / TW) * GN, fy = (y / TH) * GN, ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy;
  const v = (a, b) => grid[(iy + b) * (GN + 1) + ix + a];
  return (v(0, 0) * (1 - tx) + v(1, 0) * tx) * (1 - ty) + (v(0, 1) * (1 - tx) + v(1, 1) * tx) * ty;
};
const stride = TW * 4 + 1;
const raw = Buffer.alloc(stride * TH);
for (let y = 0; y < TH; y++) {
  for (let x = 0; x < TW; x++) {
    const m = g(x, y);
    let shade = 1 + Math.max(-0.14, Math.min(0.14, (g(x - 2, y - 2) - g(x + 2, y + 2)) / 2200));
    shade *= 0.94 + wash(x, y) * 0.12 + (((x * 73856093) ^ (y * 19349663)) & 255) / 255 * 0.05 - 0.025;
    if (Math.floor(m / 500) !== Math.floor(g(x + 1, y + 1) / 500) && m > 0) shade *= 0.9;
    const li = Math.min(4000, Math.max(0, Math.round(m))) * 3;
    const o = y * stride + 1 + x * 4;
    for (let k = 0; k < 3; k++) raw[o + k] = Math.min(255, LUT[li + k] * 255 * shade);
    raw[o + 3] = insideTaiwan(lat(y + 0.5), lng(x + 0.5)) ? 255 : 0;
  }
}
const crcT = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc = (b) => { let c = -1; for (const v of b) c = crcT[(c ^ v) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(TW, 0); ihdr.writeUInt32BE(TH, 4); ihdr[8] = 8; ihdr[9] = 6;
mkdirSync("public/terrain", { recursive: true });
writeFileSync("public/terrain/map.png", Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]));

// 地形高度格點（與前端 PlaneGeometry 192 x SY 分段一致；頂點由左上逐列往下）
const SX = 192, SY = Math.round((SX * PLANE_D) / PLANE_W);
const H = new Int16Array((SX + 1) * (SY + 1));
for (let j = 0; j <= SY; j++) for (let i = 0; i <= SX; i++) {
  H[j * (SX + 1) + i] = Math.round(elevationAt(B.latMax - (j / SY) * (B.latMax - B.latMin), B.lngMin + (i / SX) * (B.lngMax - B.lngMin)));
}
writeFileSync("public/terrain/heights.bin", Buffer.from(H.buffer));
console.log("baked", TW, TH, SX, SY);
