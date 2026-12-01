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

// 高度(m) -> 水彩色階（低飽和）：平原淡黃綠 -> 山色 -> 高山白。墨色由 shader 以 uInk 從同一張貼圖褪出，不再重建貼圖
const PALETTE: [number, string][] = [[0, "#dfe3b0"], [150, "#cdd6a0"], [700, "#a9bd8c"], [1500, "#a3a583"], [2300, "#b5a283"], [3000, "#cbbfae"], [3500, "#ece6da"], [3952, "#fbf8f1"]];
const LUT = new Float32Array(3 * 4001);
{
  for (let m = 0; m <= 4000; m++) LUT.set(ramp(m), m * 3);
}
function ramp(m: number): [number, number, number] {
  const s = PALETTE;
  let i = 0;
  while (i < s.length - 2 && m > s[i + 1][0]) i++;
  const t = Math.min(1, Math.max(0, (m - s[i][0]) / (s[i + 1][0] - s[i][0])));
  const a = new THREE.Color(s[i][1]), b = new THREE.Color(s[i + 1][1]);
  return [a.r + (b.r - a.r) * t, a.g + (b.g - a.g) * t, a.b + (b.b - a.b) * t];
}

/** 水彩古地圖風貼圖：高度配色 + 簡易山影 + 海岸墨線，海岸以多邊形裁切成透明 */
/** 讓出主執行緒，避免單一長任務（Lighthouse TBT） */
const tick = () => new Promise<void>((r) => setTimeout(r, 0));
async function makeTexture() {
  const TW = 512, TH = Math.round((TW * PLANE_D) / PLANE_W);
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
    if (performance.now() - t0 > 8) { await tick(); t0 = performance.now(); }
  }
  const g = (x: number, y: number) => cache[Math.min(TH - 1, Math.max(0, y)) * TW + Math.min(TW - 1, Math.max(0, x))];
  const L = LUT;
  // 水彩暈染：低頻噪點（粗格子雙線性內插），加上逐像素紙纖維顆粒
  const GN = 40, grid = new Float32Array((GN + 1) * (GN + 1));
  let seed = 7;
  for (let i = 0; i < grid.length; i++) { seed = (seed * 16807) % 2147483647; grid[i] = seed / 2147483647; }
  const wash = (x: number, y: number) => {
    const fx = (x / TW) * GN, fy = (y / TH) * GN, ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy;
    const v = (a: number, b: number) => grid[(iy + b) * (GN + 1) + ix + a];
    return (v(0, 0) * (1 - tx) + v(1, 0) * tx) * (1 - ty) + (v(0, 1) * (1 - tx) + v(1, 1) * tx) * ty;
  };
  for (let y = 0; y < TH; y++) {
   if (performance.now() - t0 > 8) { await tick(); t0 = performance.now(); }
   for (let x = 0; x < TW; x++) {
    const m = g(x, y);
    let shade = 1 + Math.max(-0.14, Math.min(0.14, (g(x - 2, y - 2) - g(x + 2, y + 2)) / 2200)); // 西北光源
    shade *= 0.94 + wash(x, y) * 0.12 + (((x * 73856093) ^ (y * 19349663)) & 255) / 255 * 0.05 - 0.025; // 暈染 + 紙纖維
    if (Math.floor(m / 500) !== Math.floor(g(x + 1, y + 1) / 500) && m > 0) shade *= 0.9; // 手繪等高線筆觸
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
  // 手繪海岸墨線：外圈淡水彩暈 + 主線 + 略偏移的虛線副線
  ctx.lineJoin = "round"; ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(120,150,150,0.28)"; ctx.lineWidth = 10; ctx.stroke(path);
  ctx.strokeStyle = "#4a3422"; ctx.lineWidth = 2.6; ctx.stroke(path);
  ctx.save(); ctx.translate(1.5, -1.2); ctx.setLineDash([46, 7, 14, 9]); ctx.strokeStyle = "rgba(74,52,34,0.55)"; ctx.lineWidth = 1.2; ctx.stroke(path); ctx.restore();
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

const INK_SECS = 1; // 色彩褪成墨色約 1 秒
const WARM = new THREE.Color("#f2a56b"), WARM_POLE = new THREE.Color("#8a5a35"), SEAL = new THREE.Color("#b23a48");
const GREY = new THREE.Color("#8b857b");
const SLAB_N = new THREE.Color("#c9ab7a"), SLAB_S = new THREE.Color("#3a342c");
const SEA_N = new THREE.Color("#bfd8d2"), SEA_S = new THREE.Color("#2b2620");
const smooth = (t: number) => t * t * (3 - 2 * t);

/** 島 + 海 + 標點 + 小船。ink（0 水彩 ~ 1 水墨）由 useFrame 依模式在約 1 秒內推進，島貼圖以 shader 褪色 */
function Island({ mode, selectedId, onSelect }: { mode: Mode; selectedId: string; onSelect: (id: string) => void }) {
  const [map, setMap] = useState<THREE.CanvasTexture | null>(null);
  const ink = useRef(mode === "solemn" ? 1 : 0);
  const reduce = useRef(false);
  const uni = useRef({ uInk: { value: ink.current } });
  const slabMat = useRef<THREE.MeshStandardMaterial>(null);
  const seaMat = useRef<THREE.MeshStandardMaterial>(null);
  useEffect(() => { reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches; }, []);
  useEffect(() => {
    let live = true;
    makeTexture().then((t) => live && setMap(t));
    return () => { live = false; };
  }, []);
  const onBeforeCompile = (sh: { uniforms: Record<string, unknown>; fragmentShader: string }) => {
    sh.uniforms.uInk = uni.current.uInk;
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uInk;")
      .replace("#include <map_fragment>", `#include <map_fragment>
        float l = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
        float k = 0.1 + 0.55 * smoothstep(0.1, 0.78, l);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(k) * vec3(1.0, 0.96, 0.9), uInk);`);
  };
  useFrame((_, dt) => {
    const goal = mode === "solemn" ? 1 : 0;
    if (reduce.current) ink.current = goal;
    else ink.current += Math.sign(goal - ink.current) * Math.min(Math.abs(goal - ink.current), dt / INK_SECS);
    const k = smooth(ink.current);
    uni.current.uInk.value = k;
    slabMat.current?.color.copy(SLAB_N).lerp(SLAB_S, k);
    seaMat.current?.color.copy(SEA_N).lerp(SEA_S, k);
  });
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
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[PLANE_CX, -0.1, PLANE_CZ]}>
        <circleGeometry args={[9, 48]} />
        <meshStandardMaterial ref={seaMat} color={SEA_N} transparent opacity={0.55} roughness={1} />
      </mesh>
      <mesh geometry={terrain} rotation={[-Math.PI / 2, 0, 0]} position={[PLANE_CX, 0, PLANE_CZ]}>
        <meshStandardMaterial map={map ?? undefined} visible={!!map} transparent alphaTest={0.5} roughness={1} onBeforeCompile={onBeforeCompile} customProgramCacheKey={() => "ink"} />
      </mesh>
      <mesh geometry={slab} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial ref={slabMat} color={SLAB_N} roughness={1} />
      </mesh>
      {events.map((e) => {
        const [x, y, z] = latLngToScene(e.lat, e.lng);
        return <Marker key={e.id} pos={[x, y, z]} major={e.severity === "major"} ink={ink} reduce={reduce} on={e.id === selectedId} label={e.title} onClick={() => onSelect(e.id)} />;
      })}
      <Boat x={-3.6} z={1.2} phase={0} reduce={reduce} ink={ink} />
      <Boat x={3.4} z={-1.6} phase={2} reduce={reduce} ink={ink} />
    </group>
  );
}

/** Q版小旗子（平常，暖色）或紅印章（major）。進入嚴肅模式、色彩褪過半時，印章從上方「蓋」下 */
function Marker({ pos, major, on, ink, reduce, label, onClick }: { pos: [number, number, number]; major: boolean; on: boolean; ink: React.RefObject<number>; reduce: React.RefObject<boolean>; label: string; onClick: () => void }) {
  const g = useRef<THREE.Group>(null);
  const stamp = useRef<THREE.Group>(null);
  const flagMat = useRef<THREE.MeshStandardMaterial>(null);
  const prev = useRef(ink.current);
  const t = useRef(1); // 蓋章進度 0~1，1 = 已蓋好
  const goal = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock }, dt) => {
    if (!g.current) return;
    const s = on ? 1.7 + Math.sin(clock.elapsedTime * 4) * 0.08 * (reduce.current ? 0 : 1) : 1;
    goal.set(s, s, s);
    g.current.scale.lerp(goal, 0.2);
    flagMat.current?.color.copy(WARM).lerp(GREY, smooth(ink.current));
    if (major && stamp.current) {
      if (prev.current < 0.45 && ink.current >= 0.45 && !reduce.current) t.current = 0;
      prev.current = ink.current;
      t.current = reduce.current ? 1 : Math.min(1, t.current + dt / 0.35);
      const e = t.current * t.current;
      stamp.current.position.y = (1 - e) * 1.1;
      const sq = 1 - Math.sin(t.current * Math.PI) * 0.12 * (t.current > 0.8 ? 1 : 0); // 落地瞬間微壓扁
      stamp.current.scale.set(1 / sq, sq, 1 / sq);
    }
  });
  return (
    <group position={pos} onClick={(ev) => { ev.stopPropagation(); onClick(); }} onPointerOver={() => (document.body.style.cursor = "pointer")} onPointerOut={() => (document.body.style.cursor = "")}>
      <group ref={g} name={label}>
        {major ? (
          <group ref={stamp}>
            <mesh position={[0, 0.1, 0]}><boxGeometry args={[0.26, 0.2, 0.26]} /><meshStandardMaterial color={SEAL} /></mesh>
            <mesh position={[0, 0.27, 0]}><cylinderGeometry args={[0.05, 0.07, 0.16, 10]} /><meshStandardMaterial color={SEAL} /></mesh>
            <mesh position={[0, 0.38, 0]}><sphereGeometry args={[0.09, 12, 10]} /><meshStandardMaterial color={SEAL} /></mesh>
            <mesh position={[0, 0.1, 0.135]}><boxGeometry args={[0.1, 0.1, 0.01]} /><meshStandardMaterial color="#f3e3cf" /></mesh>
          </group>
        ) : (
          <>
            <mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.015, 0.015, 0.4, 6]} /><meshStandardMaterial color={WARM_POLE} /></mesh>
            <mesh position={[0, 0.42, 0]}><sphereGeometry args={[0.04, 10, 8]} /><meshStandardMaterial color={WARM_POLE} /></mesh>
            <mesh position={[0.1, 0.32, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[1, 1, 0.3]}><coneGeometry args={[0.1, 0.2, 3]} /><meshStandardMaterial ref={flagMat} color={WARM} emissive={on ? WARM : "#000"} emissiveIntensity={on ? 0.35 : 0} /></mesh>
            <mesh position={[0.02, 0.32, 0]} scale={[1, 1, 0.3]}><sphereGeometry args={[0.06, 12, 10]} /><meshStandardMaterial color={WARM} /></mesh>
          </>
        )}
      </group>
    </group>
  );
}

/** 裝飾用的Q版小船，微弱上下漂浮；prefers-reduced-motion 時靜止 */
function Boat({ x, z, phase, reduce, ink }: { x: number; z: number; phase: number; reduce: React.RefObject<boolean>; ink: React.RefObject<number> }) {
  const g = useRef<THREE.Group>(null);
  const sail = useRef<THREE.MeshStandardMaterial>(null);
  const hull = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(({ clock }) => {
    if (!g.current) return;
    const t = reduce.current ? 0 : clock.elapsedTime + phase;
    g.current.position.y = -0.02 + Math.sin(t * 1.2) * 0.03;
    g.current.rotation.z = Math.sin(t * 0.9) * 0.05;
    sail.current?.color.set("#fff4e0").lerp(GREY, smooth(ink.current) * 0.8);
    hull.current?.color.set("#b5774a").lerp(GREY, smooth(ink.current));
  });
  return (
    <group position={[x, 0, z]} rotation={[0, x < 0 ? 0.5 : -0.6, 0]}>
      <group ref={g}>
        <mesh scale={[1.5, 0.55, 0.8]}><sphereGeometry args={[0.2, 14, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} /><meshStandardMaterial ref={hull} color="#b5774a" /></mesh>
        <mesh position={[0, -0.005, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.5, 0.8, 1]}><circleGeometry args={[0.2, 14]} /><meshStandardMaterial color="#8a5a35" /></mesh>
        <mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.012, 0.012, 0.6, 6]} /><meshStandardMaterial color="#6b4a2e" /></mesh>
        <mesh position={[0.1, 0.34, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[1, 1, 0.2]}><coneGeometry args={[0.2, 0.34, 3]} /><meshStandardMaterial ref={sail} color="#fff4e0" /></mesh>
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
      <ambientLight intensity={1.15} />
      <directionalLight position={[-3, 6, 3]} intensity={0.8} />
      <Island mode={mode} selectedId={selectedId} onSelect={onSelect} />
      <CameraRig selectedId={selectedId} controls={controls} />
      <OrbitControls ref={controls} makeDefault enablePan={false} minDistance={5} maxDistance={16} />
    </Canvas>
  );
}
