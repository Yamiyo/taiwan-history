// 產生 src/data/taiwan-islands.json（離島海岸多邊形）與 islands-heightmap.json（金門、馬祖高程）
// 用法：node scripts/build-islands.mjs   （需網路；無外部相依）。來源見 src/data/SOURCES.md
import zlib from "node:zlib";
import fs from "node:fs";

const OUT = new URL("../src/data/", import.meta.url);
const LAND = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_land.geojson";
const land = await (await fetch(LAND)).json();
const GROUPS = [
  { id: "penghu", name: "澎湖", name_en: "Penghu", box: [119.3, 119.8, 23.1, 23.8] },
  { id: "green", name: "綠島", name_en: "Green Island", box: [121.4, 121.6, 22.5, 22.8] },
  { id: "lanyu", name: "蘭嶼", name_en: "Orchid Island", box: [121.4, 121.7, 21.9, 22.2] },
  { id: "kinmen", name: "金門", name_en: "Kinmen", box: [118.2, 118.5, 24.35, 24.52] },
  { id: "matsu", name: "馬祖", name_en: "Matsu", box: [119.85, 120.6, 26.0, 26.42] },
];
function dp(pts, tol) {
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
const rings = [];
for (const f of land.features) {
  const g = f.geometry, ps = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
  for (const p of ps) rings.push(p[0]);
}
const islands = GROUPS.map((G) => {
  const polygons = rings.filter((r) => {
    const cx = r.reduce((s, p) => s + p[0], 0) / r.length, cy = r.reduce((s, p) => s + p[1], 0) / r.length;
    return cx > G.box[0] && cx < G.box[1] && cy > G.box[2] && cy < G.box[3];
  }).map((r) => dp(r.slice(0, -1), 0.0005).map(([x, y]) => [+x.toFixed(4), +y.toFixed(4)]));
  const xs = polygons.flat().map((p) => p[0]), ys = polygons.flat().map((p) => p[1]);
  const bbox = { lngMin: +(Math.min(...xs) - 0.03).toFixed(3), lngMax: +(Math.max(...xs) + 0.03).toFixed(3), latMin: +(Math.min(...ys) - 0.03).toFixed(3), latMax: +(Math.max(...ys) + 0.03).toFixed(3) };
  console.log(G.id, polygons.length, "polygons", polygons.reduce((s, p) => s + p.length, 0), "pts", JSON.stringify(bbox));
  return { id: G.id, name: G.name, name_en: G.name_en, bbox, polygons };
});
fs.writeFileSync(new URL("taiwan-islands.json", OUT), JSON.stringify({ coordinates: "[lng, lat]", islands }));

// ---------- 金門、馬祖高程：AWS Terrain Tiles (Terrarium) z=12 ----------
const Z = 12, n = 2 ** Z;
const tx = (lng) => ((lng + 180) / 360) * n;
const ty = (lat) => { const r = (lat * Math.PI) / 180; return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n; };
function decodePng(buf) {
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
const inside = (poly, lng, lat) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > lat) !== (yj > lat) && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) c = !c; } return c; };
const result = {};
for (const isl of islands.filter((i) => i.id === "kinmen" || i.id === "matsu")) {
  const B = isl.bbox, W = Math.round((B.lngMax - B.lngMin) / 0.004), H = Math.round((B.latMax - B.latMin) / 0.004);
  const tiles = {};
  const x0 = Math.floor(tx(B.lngMin)), x1 = Math.floor(tx(B.lngMax)), y0 = Math.floor(ty(B.latMax)), y1 = Math.floor(ty(B.latMin));
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
    const r = await fetch(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${x}/${y}.png`);
    if (!r.ok) throw new Error(`tile ${x},${y}: ${r.status}`);
    tiles[`${x},${y}`] = decodePng(Buffer.from(await r.arrayBuffer()));
  }
  const elev = (px, py) => {
    const t = tiles[`${Math.floor(px / 256)},${Math.floor(py / 256)}`];
    if (!t) return 0;
    const o = (((Math.floor(py) % 256) * 256) + (Math.floor(px) % 256)) * t.bpp;
    return t.data[o] * 256 + t.data[o + 1] + t.data[o + 2] / 256 - 32768;
  };
  const data = [];
  for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) {
    const lngA = B.lngMin + (c / W) * (B.lngMax - B.lngMin), lngB = B.lngMin + ((c + 1) / W) * (B.lngMax - B.lngMin);
    const latA = B.latMax - (r / H) * (B.latMax - B.latMin), latB = B.latMax - ((r + 1) / H) * (B.latMax - B.latMin);
    let m = 0;
    for (let py = Math.floor(ty(latA) * 256); py <= Math.floor(ty(latB) * 256); py++)
      for (let px = Math.floor(tx(lngA) * 256); px <= Math.floor(tx(lngB) * 256); px++) m = Math.max(m, elev(px, py));
    const lc = (lngA + lngB) / 2, la = (latA + latB) / 2;
    data.push(isl.polygons.some((p) => inside(p, lc, la)) ? Math.round(Math.max(0, m)) : 0);
  }
  result[isl.id] = { width: W, height: H, bbox: B, unit: "m", data };
  console.log(isl.id, W, "x", H, "max", Math.max(...data));
}
fs.writeFileSync(new URL("islands-heightmap.json", OUT), JSON.stringify(result));
