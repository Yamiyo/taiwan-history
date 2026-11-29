// 產生 src/data/taiwan-outline.json 與 taiwan-heightmap.json（見 src/data/SOURCES.md）
// 用法：node scripts/build-data.mjs   （需網路；無外部相依）
import zlib from "node:zlib";
import fs from "node:fs";

const OUT = new URL("../src/data/", import.meta.url);
const BBOX = { lngMin: 119.9, lngMax: 122.1, latMin: 21.8, latMax: 25.4 };
const W = 128, H = 192, Z = 11;

// ---------- 海岸線：Natural Earth 10m 國界（公有領域） ----------
const NE = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries.geojson";
const ne = await (await fetch(NE)).json();
const twn = ne.features.find((f) => f.properties.ADM0_A3 === "TWN" || f.properties.ISO_A3 === "TWN" || f.properties.NAME === "Taiwan");
const polys = twn.geometry.type === "Polygon" ? [twn.geometry.coordinates] : twn.geometry.coordinates;
const area = (r) => Math.abs(r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2);
const main = polys.map((p) => p[0]).sort((a, b) => area(b) - area(a))[0];

function dp(pts, tol) { // Douglas-Peucker
  if (pts.length < 3) return pts;
  const [a, b] = [pts[0], pts.at(-1)];
  let dm = 0, im = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i], dx = b[0] - a[0], dy = b[1] - a[1];
    const d = Math.abs(dy * (x - a[0]) - dx * (y - a[1])) / (Math.hypot(dx, dy) || 1e-9);
    if (d > dm) { dm = d; im = i; }
  }
  if (dm <= tol) return [a, b];
  return [...dp(pts.slice(0, im + 1), tol).slice(0, -1), ...dp(pts.slice(im), tol)];
}
const ring = main.slice(0, -1);
const simp = dp(ring, 0.0015).map(([x, y]) => [+x.toFixed(4), +y.toFixed(4)]);
fs.writeFileSync(new URL("taiwan-outline.json", OUT), JSON.stringify({ coordinates: "[lng, lat]", polygon: simp }));
console.log("outline points", main.length, "->", simp.length);

// ---------- 高程：AWS Terrain Tiles (Terrarium) ----------
const n = 2 ** Z;
const tx = (lng) => ((lng + 180) / 360) * n;
const ty = (lat) => { const r = (lat * Math.PI) / 180; return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n; };
const x0 = Math.floor(tx(BBOX.lngMin)), x1 = Math.floor(tx(BBOX.lngMax));
const y0 = Math.floor(ty(BBOX.latMax)), y1 = Math.floor(ty(BBOX.latMin));

function decodePng(buf) { // 8-bit RGB/RGBA、非交錯
  let p = 8, w, h, ct; const idat = [];
  while (p < buf.length) {
    const len = buf.readUInt32BE(p), type = buf.toString("ascii", p + 4, p + 8), d = buf.subarray(p + 8, p + 8 + len);
    if (type === "IHDR") { w = d.readUInt32BE(0); h = d.readUInt32BE(4); ct = d[9]; }
    if (type === "IDAT") idat.push(d);
    p += 12 + len;
  }
  const bpp = ct === 6 ? 4 : 3, raw = zlib.inflateSync(Buffer.concat(idat)), st = w * bpp;
  const out = Buffer.alloc(h * st);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (st + 1)];
    for (let i = 0; i < st; i++) {
      const v = raw[y * (st + 1) + 1 + i];
      const a = i >= bpp ? out[y * st + i - bpp] : 0, b = y ? out[(y - 1) * st + i] : 0, c = i >= bpp && y ? out[(y - 1) * st + i - bpp] : 0;
      const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c);
      const pr = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      out[y * st + i] = (v + [0, a, b, (a + b) >> 1, pr][f]) & 255;
    }
  }
  return { w, h, bpp, data: out };
}

const tiles = {};
const jobs = [];
for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) jobs.push([x, y]);
for (let i = 0; i < jobs.length; i += 8) {
  await Promise.all(jobs.slice(i, i + 8).map(async ([x, y]) => {
    const r = await fetch(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${x}/${y}.png`);
    if (!r.ok) throw new Error(`tile ${x},${y}: ${r.status}`);
    tiles[`${x},${y}`] = decodePng(Buffer.from(await r.arrayBuffer()));
  }));
}
function elev(px, py) { // px,py 為全域像素座標
  const t = tiles[`${Math.floor(px / 256)},${Math.floor(py / 256)}`];
  if (!t) return 0;
  const o = (((Math.floor(py) % 256) * 256) + (Math.floor(px) % 256)) * t.bpp;
  return t.data[o] * 256 + t.data[o + 1] + t.data[o + 2] / 256 - 32768;
}
const inside = (lng, lat) => { let c = false; for (let i = 0, j = simp.length - 1; i < simp.length; j = i++) { const [xi, yi] = simp[i], [xj, yj] = simp[j]; if ((yi > lat) !== (yj > lat) && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) c = !c; } return c; };

// 每格取範圍內最大值（保留山峰），海面與負值設 0
const data = [];
for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) {
  const lngA = BBOX.lngMin + (c / W) * (BBOX.lngMax - BBOX.lngMin), lngB = BBOX.lngMin + ((c + 1) / W) * (BBOX.lngMax - BBOX.lngMin);
  const latA = BBOX.latMax - (r / H) * (BBOX.latMax - BBOX.latMin), latB = BBOX.latMax - ((r + 1) / H) * (BBOX.latMax - BBOX.latMin);
  let m = 0;
  for (let py = Math.floor(ty(latA) * 256); py <= Math.floor(ty(latB) * 256); py++)
    for (let px = Math.floor(tx(lngA) * 256); px <= Math.floor(tx(lngB) * 256); px++) m = Math.max(m, elev(px, py));
  const lc = (lngA + lngB) / 2, la = (latA + latB) / 2;
  data.push(inside(lc, la) || m > 30 ? Math.round(Math.max(0, m)) : 0);
}
fs.writeFileSync(new URL("taiwan-heightmap.json", OUT), JSON.stringify({ width: W, height: H, bbox: BBOX, unit: "m", order: "row-major, 北->南, 西->東, 每格取最大值", data }));
console.log("heightmap max", Math.max(...data));
