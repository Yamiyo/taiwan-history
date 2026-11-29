// node --experimental-strip-types scripts/verify-geo.mjs
import { POLYGON, insideTaiwan, elevationAt, latLngToScene } from "../src/lib/geo.ts";
import events from "../src/data/events.json" with { type: "json" };

let fail = 0;
const check = (name, ok, extra = "") => { console.log(ok ? "PASS" : "FAIL", name, extra); if (!ok) fail++; };
const IN = { 台北: [25.04, 121.56], 高雄: [22.63, 120.3], 花蓮: [23.99, 121.6], 台東: [22.76, 121.14], 玉山頂: [23.47, 120.96] };
const OUT = { 澳門: [22.2, 113.55], 福建沿岸: [24.5, 118.1], 菲律賓北部: [18.2, 121.0] };
for (const [k, [a, b]] of Object.entries(IN)) check(`在島內 ${k}`, insideTaiwan(a, b));
for (const [k, [a, b]] of Object.entries(OUT)) check(`在島外 ${k}`, !insideTaiwan(a, b));
const lats = POLYGON.map((p) => p[1]), lngs = POLYGON.map((p) => p[0]);
const bb = [Math.min(...lats), Math.max(...lats), Math.min(...lngs), Math.max(...lngs)];
console.log("bbox lat", bb[0], bb[1], "lng", bb[2], bb[3]);
check("bbox", bb[0] > 21.8 && bb[0] < 22.1 && bb[1] > 25.1 && bb[1] < 25.4 && bb[2] > 119.9 && bb[2] < 120.2 && bb[3] > 121.8 && bb[3] < 122.1);
let best = 0;
for (let la = 23.44; la < 23.5; la += 0.001) for (let ln = 120.93; ln < 121.0; ln += 0.001) best = Math.max(best, elevationAt(la, ln));
console.log("玉山附近最高高程", best.toFixed(0), "m");
check("玉山 ~3952m (±3%)", Math.abs(best - 3952) / 3952 < 0.03);
for (const e of events) check(`事件落在島內 ${e.id}`, insideTaiwan(e.lat, e.lng), JSON.stringify(latLngToScene(e.lat, e.lng)));
process.exit(fail ? 1 : 0);
