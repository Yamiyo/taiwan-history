// 產生 src/data/taiwan-islands.json（離島海岸多邊形）與 islands-heightmap.json（金門、馬祖高程）
// 用法：node scripts/build-islands.mjs   （需網路；無外部相依）。來源見 src/data/SOURCES.md
// 注意：完整重跑會覆蓋 taiwan-islands.json，小琉球、龜山島要再跑一次 node scripts/build-islands.mjs --small 補回
import zlib from "node:zlib";
import fs from "node:fs";

const OUT = new URL("../src/data/", import.meta.url);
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

// ---------- 小琉球、龜山島：Natural Earth 10m 沒有，改用 Terrarium 高程切出海岸線（門檻見 LAND_M）----------
// 用法：node scripts/build-islands.mjs --small   （只補這兩座，其他島的資料不動）
const SMALL = [
  { id: "xiaoliuqiu", name: "小琉球", name_en: "Xiaoliuqiu", box: [120.34, 120.39, 22.31, 22.38] },
  { id: "guishan", name: "龜山島", name_en: "Guishan Island", box: [121.89, 121.97, 24.83, 24.88] },
];
/** 高程 > LAND_M 的像素當陸地，marching squares 取邊的中點成封閉環（[lng, lat]） */
function contourRings(grid, W, H, at) {
  const land = (x, y) => (x >= 0 && y >= 0 && x < W && y < H && grid[y * W + x] > LAND_M ? 1 : 0);
  const segs = new Map(); // 起點 key -> 終點 key（方向固定：陸地在左手邊）
  const pt = new Map();
  const P = (x, y) => { const k = `${x},${y}`; pt.set(k, [x, y]); return k; };
  for (let y = -1; y < H; y++) for (let x = -1; x < W; x++) {
    const a = land(x, y), b = land(x + 1, y), c = land(x + 1, y + 1), d = land(x, y + 1);
    const code = a | (b << 1) | (c << 2) | (d << 3);
    if (code === 0 || code === 15) continue;
    const T = P(x + 0.5, y), R = P(x + 1, y + 0.5), B = P(x + 0.5, y + 1), L = P(x, y + 0.5);
    const add = (u, v) => segs.set(u, [...(segs.get(u) ?? []), v]);
    const table = { 1: [[L, T]], 2: [[T, R]], 3: [[L, R]], 4: [[R, B]], 5: [[L, T], [R, B]], 6: [[T, B]], 7: [[L, B]], 8: [[B, L]], 9: [[B, T]], 10: [[T, R], [B, L]], 11: [[B, R]], 12: [[R, L]], 13: [[R, T]], 14: [[T, L]] };
    for (const [u, v] of table[code]) add(u, v);
  }
  const rings = [];
  for (const [start] of segs) {
    while (segs.get(start)?.length) {
      const ring = [start]; let cur = start;
      for (;;) {
        const nx = segs.get(cur)?.pop();
        if (!nx) break;
        if (nx === start) break;
        ring.push(nx); cur = nx;
      }
      rings.push(ring.map((k) => at(...pt.get(k))));
    }
  }
  return rings;
}
// shortcut: 門檻 0 m 時海岸被淺灘與像素混合撐胖（小琉球 9.4 km²，條目所載約 6.8 km²），取 5 m 後約 6.7 km²；是人工挑的單一門檻，之後有更精細的海岸資料再換
const LAND_M = 5;
const areaOf = (r) => Math.abs(r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2);
if (process.argv.includes("--small")) {
  const Z2 = 13, n2 = 2 ** Z2;
  const tx2 = (lng) => ((lng + 180) / 360) * n2;
  const ty2 = (lat) => { const r = (lat * Math.PI) / 180; return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n2; };
  const un = (px) => (px / n2) * 360 - 180;
  const unlat = (py) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * py) / n2))) * 180) / Math.PI;
  const file = new URL("taiwan-islands.json", OUT);
  const doc = JSON.parse(fs.readFileSync(file, "utf8"));
  for (const G of SMALL) {
    const px0 = Math.floor(tx2(G.box[0]) * 256), px1 = Math.ceil(tx2(G.box[1]) * 256), py0 = Math.floor(ty2(G.box[3]) * 256), py1 = Math.ceil(ty2(G.box[2]) * 256);
    const W = px1 - px0, H = py1 - py0, grid = new Float32Array(W * H), tiles = {};
    for (let x = Math.floor(px0 / 256); x <= Math.floor((px1 - 1) / 256); x++) for (let y = Math.floor(py0 / 256); y <= Math.floor((py1 - 1) / 256); y++) {
      const r = await fetch(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z2}/${x}/${y}.png`);
      if (!r.ok) throw new Error(`tile ${x},${y}: ${r.status}`);
      tiles[`${x},${y}`] = decodePng(Buffer.from(await r.arrayBuffer()));
    }
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const X = px0 + i, Y = py0 + j, t = tiles[`${Math.floor(X / 256)},${Math.floor(Y / 256)}`], o = ((Y % 256) * 256 + (X % 256)) * t.bpp;
      grid[j * W + i] = t.data[o] * 256 + t.data[o + 1] + t.data[o + 2] / 256 - 32768;
    }
    // 像素中心 = 格點 (i+0.5)；marching squares 的座標以格點中心為 0
    const at = (x, y) => [un((px0 + x + 0.5) / 256), unlat((py0 + y + 0.5) / 256)];
    const raw0 = contourRings(grid, W, H, at); const rings = raw0.filter((r) => areaOf(r) > 2e-5).map((r) => dp(r, 0.0004).map(([x, y]) => [+x.toFixed(4), +y.toFixed(4)])).filter((r) => r.length >= 4);
    const xs = rings.flat().map((p) => p[0]), ys = rings.flat().map((p) => p[1]);
    const bbox = { lngMin: +(Math.min(...xs) - 0.03).toFixed(3), lngMax: +(Math.max(...xs) + 0.03).toFixed(3), latMin: +(Math.min(...ys) - 0.03).toFixed(3), latMax: +(Math.max(...ys) + 0.03).toFixed(3) };
    const next = { id: G.id, name: G.name, name_en: G.name_en, bbox, polygons: rings };
    const k = doc.islands.findIndex((i) => i.id === G.id);
    if (k >= 0) doc.islands[k] = next; else doc.islands.push(next);
    console.log(G.id, rings.length, "polygons", rings.reduce((s, r) => s + r.length, 0), "pts", "max elev", grid.reduce((a, b) => Math.max(a, b), -1e9), JSON.stringify(bbox));
  }
  fs.writeFileSync(file, JSON.stringify(doc));
  process.exit(0);
}

const LAND = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_land.geojson";
const land = await (await fetch(LAND)).json();
const GROUPS = [
  { id: "penghu", name: "澎湖", name_en: "Penghu", box: [119.3, 119.8, 23.1, 23.8] },
  { id: "green", name: "綠島", name_en: "Green Island", box: [121.4, 121.6, 22.5, 22.8] },
  { id: "lanyu", name: "蘭嶼", name_en: "Orchid Island", box: [121.4, 121.7, 21.9, 22.2] },
  { id: "kinmen", name: "金門", name_en: "Kinmen", box: [118.2, 118.5, 24.35, 24.52] },
  { id: "matsu", name: "馬祖", name_en: "Matsu", box: [119.85, 120.6, 26.0, 26.42] },
];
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
