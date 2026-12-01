"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { EVENTS as events } from "@/lib/events";
import { CENTER, HM, POLYGON, SCALE, elevationAt, heightToScene, latLngToScene } from "@/lib/geo";

type Mode = "normal" | "solemn";
const COS = Math.cos((CENTER.lat * Math.PI) / 180);
const B = HM.bbox;
const toX = (lng: number) => (lng - CENTER.lng) * COS * SCALE;
const toZ = (lat: number) => -(lat - CENTER.lat) * SCALE;
const PLANE_W = toX(B.lngMax) - toX(B.lngMin);
const PLANE_D = toZ(B.latMin) - toZ(B.latMax);
const PLANE_CX = (toX(B.lngMin) + toX(B.lngMax)) / 2;
const PLANE_CZ = (toZ(B.latMin) + toZ(B.latMax)) / 2;

// 高度(m) -> 顏色：平原黃綠 -> 山色 -> 高山白；嚴肅模式為墨色灰階
const PALETTE: Record<Mode, [number, string][]> = {
  normal: [[0, "#d3de92"], [150, "#b2cb6e"], [700, "#83a95d"], [1500, "#8d8a55"], [2300, "#9c8466"], [3000, "#b9ab9a"], [3500, "#e4dfd6"], [3952, "#ffffff"]],
  solemn: [[0, "#4b453d"], [700, "#5e574d"], [1500, "#766e62"], [2500, "#958c7d"], [3500, "#bdb4a4"], [3952, "#d9d2c4"]],
};
// 每像素建 THREE.Color 很慢（約百萬次）：改為每 1 公尺一格的查表，只算一次
const LUT: Partial<Record<Mode, Float32Array>> = {};
function lut(mode: Mode) {
  let t = LUT[mode];
  if (!t) {
    t = new Float32Array(3 * 4001);
    for (let m = 0; m <= 4000; m++) t.set(ramp(mode, m), m * 3);
    LUT[mode] = t;
  }
  return t;
}
function ramp(mode: Mode, m: number): [number, number, number] {
  const s = PALETTE[mode];
  let i = 0;
  while (i < s.length - 2 && m > s[i + 1][0]) i++;
  const t = Math.min(1, Math.max(0, (m - s[i][0]) / (s[i + 1][0] - s[i][0])));
  const a = new THREE.Color(s[i][1]), b = new THREE.Color(s[i + 1][1]);
  return [a.r + (b.r - a.r) * t, a.g + (b.g - a.g) * t, a.b + (b.b - a.b) * t];
}

function cssVar(name: string, fallback: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

/** 水彩古地圖風貼圖：高度配色 + 簡易山影 + 海岸墨線，海岸以多邊形裁切成透明 */
/** 讓出主執行緒，避免單一長任務（Lighthouse TBT） */
const tick = () => new Promise<void>((r) => setTimeout(r, 0));
async function makeTexture(mode: Mode) {
  const TW = 768, TH = Math.round((TW * PLANE_D) / PLANE_W);
  const cv = document.createElement("canvas");
  cv.width = TW; cv.height = TH;
  const ctx = cv.getContext("2d")!;
  const img = ctx.createImageData(TW, TH);
  const lng = (px: number) => B.lngMin + (px / TW) * (B.lngMax - B.lngMin);
  const lat = (py: number) => B.latMax - (py / TH) * (B.latMax - B.latMin);
  const cache = new Float32Array(TW * TH);
  let t0 = performance.now();
  for (let y = 0; y < TH; y++) {
    for (let x = 0; x < TW; x++) cache[y * TW + x] = elevationAt(lat(y + 0.5), lng(x + 0.5));
    if (performance.now() - t0 > 20) { await tick(); t0 = performance.now(); }
  }
  const g = (x: number, y: number) => cache[Math.min(TH - 1, Math.max(0, y)) * TW + Math.min(TW - 1, Math.max(0, x))];
  const L = lut(mode);
  for (let y = 0; y < TH; y++) {
   if (performance.now() - t0 > 20) { await tick(); t0 = performance.now(); }
   for (let x = 0; x < TW; x++) {
    const m = g(x, y);
    const shade = 1 + Math.max(-0.35, Math.min(0.35, (g(x - 2, y - 2) - g(x + 2, y + 2)) / 900)); // 西北光源
    const li = Math.min(4000, Math.max(0, Math.round(m))) * 3;
    const r = L[li], gg = L[li + 1], b = L[li + 2];
    const o = (y * TW + x) * 4;
    img.data[o] = Math.min(255, r * 255 * shade); img.data[o + 1] = Math.min(255, gg * 255 * shade); img.data[o + 2] = Math.min(255, b * 255 * shade); img.data[o + 3] = 255;
   }
  }
  ctx.putImageData(img, 0, 0);
  const path = new Path2D();
  POLYGON.forEach(([ln, la], i) => {
    const px = ((ln - B.lngMin) / (B.lngMax - B.lngMin)) * TW, py = ((B.latMax - la) / (B.latMax - B.latMin)) * TH;
    i ? path.lineTo(px, py) : path.moveTo(px, py);
  });
  path.closePath();
  ctx.globalCompositeOperation = "destination-in";
  ctx.fill(path);
  ctx.globalCompositeOperation = "source-over";
  ctx.strokeStyle = cssVar("--line", "#3E2C1C");
  ctx.lineWidth = 3; ctx.lineJoin = "round";
  ctx.stroke(path);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function Island({ mode, selectedId, onSelect }: { mode: Mode; selectedId: string; onSelect: (id: string) => void }) {
  const [map, setMap] = useState<THREE.CanvasTexture | null>(null);
  useEffect(() => {
    let live = true;
    makeTexture(mode).then((t) => live && setMap(t));
    return () => { live = false; };
  }, [mode]);
  const terrain = useMemo(() => {
    const SX = 192, SY = Math.round((SX * PLANE_D) / PLANE_W);
    const geo = new THREE.PlaneGeometry(PLANE_W, PLANE_D, SX, SY);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const lng = B.lngMin + ((p.getX(i) + PLANE_W / 2) / PLANE_W) * (B.lngMax - B.lngMin);
      const lat = B.latMin + ((p.getY(i) + PLANE_D / 2) / PLANE_D) * (B.latMax - B.latMin);
      p.setZ(i, heightToScene(elevationAt(lat, lng)));
    }
    geo.computeVertexNormals();
    return geo;
  }, []);
  const slab = useMemo(() => {
    const shape = new THREE.Shape(POLYGON.map(([ln, la]) => new THREE.Vector2(toX(ln), -toZ(la))));
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.18, bevelEnabled: false });
    geo.translate(0, 0, -0.19);
    return geo;
  }, []);
  return (
    <group>
      <mesh geometry={terrain} rotation={[-Math.PI / 2, 0, 0]} position={[PLANE_CX, 0, PLANE_CZ]}>
        <meshStandardMaterial map={map ?? undefined} visible={!!map} transparent alphaTest={0.5} roughness={1} />
      </mesh>
      <mesh geometry={slab} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color={mode === "normal" ? "#b89868" : "#2a241e"} roughness={1} />
      </mesh>
      {events.map((e) => {
        const [x, y, z] = latLngToScene(e.lat, e.lng);
        const c = e.severity === "major" ? cssVar("--seal", "#B23A48") : cssVar("--orange", "#F08A5D");
        return (
          <Marker key={e.id} pos={[x, y, z]} color={c} on={e.id === selectedId} label={e.title} onClick={() => onSelect(e.id)} />
        );
      })}
    </group>
  );
}

function Marker({ pos, color, on, label, onClick }: { pos: [number, number, number]; color: string; on: boolean; label: string; onClick: () => void }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!g.current) return;
    const s = on ? 1.7 + Math.sin(clock.elapsedTime * 4) * 0.08 : 1;
    g.current.scale.lerp(new THREE.Vector3(s, s, s), 0.2);
  });
  return (
    <group position={pos} onClick={(ev) => { ev.stopPropagation(); onClick(); }} onPointerOver={() => (document.body.style.cursor = "pointer")} onPointerOut={() => (document.body.style.cursor = "")}>
      <group ref={g} name={label}>
        <mesh position={[0, 0.32, 0]}><sphereGeometry args={[0.13, 16, 12]} /><meshStandardMaterial color={color} emissive={on ? color : "#000"} emissiveIntensity={on ? 0.6 : 0} /></mesh>
        <mesh position={[0, 0.13, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.08, 0.26, 12]} /><meshStandardMaterial color={color} /></mesh>
      </group>
    </group>
  );
}

/** 選中事件時，把 OrbitControls 的 target 與相機位置平滑移到標點；到位後交還使用者操作 */
function CameraRig({ selectedId, controls }: { selectedId: string; controls: React.RefObject<OrbitControlsImpl | null> }) {
  const goal = useRef<{ t: THREE.Vector3; p: THREE.Vector3 } | null>(null);
  const reduce = useRef(false);
  useEffect(() => { reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches; }, []);
  useEffect(() => {
    const e = events.find((x) => x.id === selectedId), c = controls.current;
    if (!e || !c) return;
    const t = new THREE.Vector3(...latLngToScene(e.lat, e.lng, 0.2));
    const p = t.clone().add(new THREE.Vector3(0, 4.2, 3.6));
    if (reduce.current) { c.target.copy(t); c.object.position.copy(p); c.update(); return; }
    goal.current = { t, p };
  }, [selectedId, controls]);
  useFrame(() => {
    const c = controls.current, g = goal.current;
    if (!c || !g) return;
    c.target.lerp(g.t, 0.08);
    c.object.position.lerp(g.p, 0.08);
    c.update();
    if (c.target.distanceTo(g.t) < 0.01 && c.object.position.distanceTo(g.p) < 0.02) goal.current = null;
  });
  return null;
}

// 之後可換成 Blender 匯出的 glTF（public/models/）；目前由真實海岸線與高程資料生成
export default function Taiwan({ selectedId, onSelect }: { selectedId: string; onSelect: (id: string) => void }) {
  const controls = useRef<OrbitControlsImpl>(null);
  const [mode, setMode] = useState<Mode>("normal");
  useEffect(() => {
    const read = () => setMode(document.documentElement.dataset.mode === "solemn" ? "solemn" : "normal");
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-mode"] });
    return () => mo.disconnect();
  }, []);
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 10, 6.5], fov: 45 }}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[-3, 6, 3]} intensity={1.1} />
      <Island mode={mode} selectedId={selectedId} onSelect={onSelect} />
      <CameraRig selectedId={selectedId} controls={controls} />
      <OrbitControls ref={controls} makeDefault enablePan={false} minDistance={5} maxDistance={16} />
    </Canvas>
  );
}
