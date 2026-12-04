"use client";
import { Component, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { EVENTS as events } from "@/lib/events";
import type { PlaceEntry } from "@/lib/names";
import { CENTER, PATCHES, SCALE, heightToScene, islandAt, latLngToScene, type Patch } from "@/lib/geo";

type Mode = "normal" | "solemn";
const COS = Math.cos((CENTER.lat * Math.PI) / 180);
const toX = (lng: number) => (lng - CENTER.lng) * COS * SCALE;
const toZ = (lat: number) => -(lat - CENTER.lat) * SCALE;
const MAIN = PATCHES[0];
const SUFFIX = { main: "", kinmen: "-kinmen", matsu: "-matsu" } as const;

/** 水彩古地圖貼圖：高度配色、山影、紙纖維已於建置時烘成 public/terrain/map.png（scripts/bake-terrain.mjs）；此處只載入並疊畫海岸墨線 */
async function makeTexture(P: Patch) {
  const img = new Image();
  img.src = `/terrain/map${SUFFIX[P.id]}.png`;
  await img.decode();
  const TW = img.naturalWidth, TH = img.naturalHeight, B = P.bbox;
  const cv = document.createElement("canvas");
  cv.width = TW; cv.height = TH;
  const ctx = cv.getContext("2d")!;
  ctx.drawImage(img, 0, 0);
  const path = new Path2D();
  for (const poly of P.polygons) {
    poly.forEach(([ln, la], i) => {
      const px = ((ln - B.lngMin) / (B.lngMax - B.lngMin)) * TW, py = ((B.latMax - la) / (B.latMax - B.latMin)) * TH;
      i ? path.lineTo(px, py) : path.moveTo(px, py);
    });
    path.closePath();
  }
  // 手繪海岸墨線：外圈淡水彩暈 + 主線 + 略偏移的虛線副線
  const f = TW / 512; // 小張貼圖的線寬等比縮放，離島不會被墨線吃掉
  ctx.lineJoin = "round"; ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(120,150,150,0.28)"; ctx.lineWidth = 10 * f; ctx.stroke(path);
  ctx.strokeStyle = "#4a3422"; ctx.lineWidth = 2.6 * f; ctx.stroke(path);
  ctx.save(); ctx.translate(1.5 * f, -1.2 * f); ctx.setLineDash([46 * f, 7 * f, 14 * f, 9 * f]); ctx.strokeStyle = "rgba(74,52,34,0.55)"; ctx.lineWidth = 1.2 * f; ctx.stroke(path); ctx.restore();
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function labelTexture(text: string) {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 64;
  const x = c.getContext("2d")!;
  x.fillStyle = "#ffffff"; x.font = "bold 30px serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, 128, 34);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

const INK_SECS = 1; // 色彩褪成墨色約 1 秒
const WARM = new THREE.Color("#f2a56b"), WARM_POLE = new THREE.Color("#8a5a35"), SEAL = new THREE.Color("#b23a48");
const GREY = new THREE.Color("#8b857b"), LABEL_S = new THREE.Color("#d8cfc0");
const SLAB_N = new THREE.Color("#c9ab7a"), SLAB_S = new THREE.Color("#3a342c");
const SEA_N = new THREE.Color("#bfd8d2"), SEA_S = new THREE.Color("#2b2620");
const smooth = (t: number) => t * t * (3 - 2 * t);
/** 旗子與小船共用材質：每幀只由 Island 更新一次，隨 ink 由原色褪成墨灰（紅印章不在此列） */
const INK_MATS = ([["pole", WARM_POLE, WARM_POLE], ["flag", WARM, WARM], ["hull", "#b5774a", "#b5774a"], ["deck", "#8a5a35", "#8a5a35"], ["mast", "#6b4a2e", "#6b4a2e"], ["sail", "#fff4e0", "#fff4e0"]] as const).map(([k, c]) => [k, new THREE.MeshStandardMaterial({ color: c }), new THREE.Color(c)] as const);
const M = Object.fromEntries(INK_MATS.map(([k, m]) => [k, m])) as Record<"pole" | "flag" | "hull" | "deck" | "mast" | "sail", THREE.MeshStandardMaterial>;
const SEAL_TEX = (() => {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const x = c.getContext("2d")!;
  x.fillStyle = "#b23a48"; x.fillRect(0, 0, 64, 64);
  x.strokeStyle = "#f3e3cf"; x.lineWidth = 4; x.strokeRect(5, 5, 54, 54);
  x.fillStyle = "#f3e3cf"; x.font = "bold 38px serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("印", 32, 35); // 系統內建字型，若缺字則退為方框紋
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();

/** 島 + 海 + 標點 + 小船。ink（0 水彩 ~ 1 水墨）由 useFrame 依模式在約 1 秒內推進，島貼圖以 shader 褪色 */
function Island({ mode, selectedId, eraName, showEvents, places, placeId, onPlace, onSelect, onReady }: { mode: Mode; selectedId: string; eraName: string | null; showEvents: boolean; places: PlaceEntry[]; placeId: string | null; onPlace: (id: string) => void; onSelect: (id: string) => void; onReady: () => void }) {
  const ink = useRef(mode === "solemn" ? 1 : 0);
  const reduce = useRef(false);
  const uni = useRef({ uInk: { value: ink.current } });
  const seaMat = useRef<THREE.MeshStandardMaterial>(null);
  useEffect(() => { reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches; }, []);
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
    const k = smooth(ink.current), k_ = k;
    uni.current.uInk.value = k;
    for (const [, m, base] of INK_MATS) m.color.copy(base).lerp(GREY, k_);
    seaMat.current?.color.copy(SEA_N).lerp(SEA_S, k);
  });
  const [pins, setPins] = useState(false); // 標點在第一幀畫完後的下一個任務才建立，把初始化拆成較短的任務
  useEffect(() => { let id = 0; const r = requestAnimationFrame(() => { id = window.setTimeout(() => setPins(true), 0); }); return () => { cancelAnimationFrame(r); clearTimeout(id); }; }, []);
  const [mainOk, setMainOk] = useState(false);
  useEffect(() => { if (mainOk && pins) onReady(); }, [mainOk, pins, onReady]);
  const [late, setLate] = useState(false); // 小船延後到地形就緒後的閒置時間再建
  useEffect(() => {
    if (!mainOk) return;
    const w = window as unknown as { requestIdleCallback?: (f: () => void, o?: object) => number };
    const id = w.requestIdleCallback ? w.requestIdleCallback(() => setLate(true), { timeout: 1500 }) : window.setTimeout(() => setLate(true), 300);
    return () => { if (w.requestIdleCallback) (window as unknown as { cancelIdleCallback: (n: number) => void }).cancelIdleCallback(id); else clearTimeout(id); };
  }, [mainOk]);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[MAIN.cx, -0.1, MAIN.cz]}>
        <circleGeometry args={[9, 48]} />
        <meshStandardMaterial ref={seaMat} color={SEA_N} transparent opacity={0.55} roughness={1} />
      </mesh>
      {PATCHES.map((P) => <PatchMesh key={P.id} P={P} uni={uni} onBeforeCompile={onBeforeCompile} ink={ink} onReady={P.id === "main" ? () => setMainOk(true) : undefined} />)}
      {pins && showEvents && events.filter((e) => eraName === null || e.era === eraName).map((e) => { // 非所選時代的標點不建立，因此不可點
        const [x, y, z] = latLngToScene(e.lat, e.lng);
        return <Marker key={e.id} pos={[x, y, z]} major={e.severity === "major"} ink={ink} reduce={reduce} on={e.id === selectedId} label={e.title} base={islandAt(e.lat, e.lng) === "taiwan" ? 1 : 0.4} onClick={() => onSelect(e.id)} />;
      })}
      {places.map((p) => {
        const [x, y, z] = latLngToScene(p.lat, p.lng);
        return <PlaceMarker key={p.id} pos={[x, y, z]} on={p.id === placeId} name={p.old_name} onClick={() => onPlace(p.id)} />;
      })}
      {late && <Boat x={-3.6} z={1.2} phase={0} reduce={reduce} />}
      {late && <Boat x={3.4} z={-1.6} phase={2} reduce={reduce} />}
    </group>
  );
}

/** 一塊地圖（本島＋近離島，或金門／馬祖插圖）：地形、水彩貼圖、底座；插圖另有框線與名牌 */
function PatchMesh({ P, uni, onBeforeCompile, ink, onReady }: { P: Patch; uni: React.RefObject<{ uInk: { value: number } }>; onBeforeCompile: (sh: { uniforms: Record<string, unknown>; fragmentShader: string }) => void; ink: React.RefObject<number>; onReady?: () => void }) {
  void uni;
  const [map, setMap] = useState<THREE.CanvasTexture | null>(null);
  const [heights, setHeights] = useState<Int16Array | null>(null);
  const slabMat = useRef<THREE.MeshStandardMaterial>(null);
  const frameMat = useRef<THREE.MeshBasicMaterial>(null);
  const labelMat = useRef<THREE.MeshBasicMaterial>(null);
  useEffect(() => {
    let live = true;
    makeTexture(P).then((t) => live && setMap(t));
    fetch(`/terrain/heights${SUFFIX[P.id]}.bin`).then((r) => r.arrayBuffer()).then((buf) => live && setHeights(new Int16Array(buf)));
    return () => { live = false; };
  }, [P]);
  const terrain = useMemo(() => {
    if (!heights) return null;
    const geo = new THREE.PlaneGeometry(P.w, P.d, P.sx, P.sy);
    const p = geo.attributes.position; // 高度由建置時烘好的格點讀入，不再逐頂點算雙線性內插
    for (let i = 0; i < p.count; i++) p.setZ(i, heightToScene(heights[i]));
    geo.computeVertexNormals();
    return geo;
  }, [heights, P]);
  useEffect(() => { if (map && terrain) onReady?.(); }, [map, terrain, onReady]);
  const slab = useMemo(() => {
    const geos = P.polygons.map((poly) => {
      const shape = new THREE.Shape(poly.map(([ln, la]) => new THREE.Vector2(toX(ln) + P.dx, -(toZ(la) + P.dz))));
      const g = new THREE.ExtrudeGeometry(shape, { depth: 0.18, bevelEnabled: false });
      g.translate(0, 0, -0.19);
      return g;
    });
    return mergeGeometries(geos)!;
  }, [P]);
  const label = useMemo(() => (P.label && typeof document !== "undefined" ? labelTexture(P.label) : null), [P]);
  const frame = useMemo(() => new THREE.EdgesGeometry(new THREE.PlaneGeometry(P.w + 0.16, P.d + 0.16)), [P]);
  useFrame(() => {
    const k = smooth(ink.current);
    slabMat.current?.color.copy(SLAB_N).lerp(SLAB_S, k);
    frameMat.current?.color.set("#6b4a2e").lerp(GREY, k);
    labelMat.current?.color.set("#4a3422").lerp(LABEL_S, k);
  });
  return (
    <group>
      {terrain && <mesh geometry={terrain} rotation={[-Math.PI / 2, 0, 0]} position={[P.cx, 0, P.cz]}>
        <meshStandardMaterial map={map ?? undefined} visible={!!map} transparent alphaTest={0.5} roughness={1} onBeforeCompile={onBeforeCompile} customProgramCacheKey={() => "ink"} />
      </mesh>}
      <mesh geometry={slab} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial ref={slabMat} color={SLAB_N} roughness={1} />
      </mesh>
      {P.id !== "main" && (
        <group position={[P.cx, -0.06, P.cz]} rotation={[-Math.PI / 2, 0, 0]}>
          <mesh><planeGeometry args={[P.w + 0.16, P.d + 0.16]} /><meshBasicMaterial color="#f3e7c8" transparent opacity={0.35} depthWrite={false} /></mesh>
          <lineSegments geometry={frame}><lineBasicMaterial ref={frameMat as unknown as React.RefObject<THREE.LineBasicMaterial>} color="#6b4a2e" /></lineSegments>
          {label && <mesh position={[0, -(P.d / 2 + 0.2), 0.01]}><planeGeometry args={[0.9, 0.225]} /><meshBasicMaterial ref={labelMat} map={label} color="#4a3422" transparent depthWrite={false} /></mesh>}
        </group>
      )}
    </group>
  );
}

/** 地名標點：藍綠色小路牌（與事件的旗子、印章區隔）；選中時放大並顯示舊名 */
function PlaceMarker({ pos, on, name, onClick }: { pos: [number, number, number]; on: boolean; name: string; onClick: () => void }) {
  const g = useRef<THREE.Group>(null);
  const tex = useMemo(() => (on && typeof document !== "undefined" ? labelTexture(name) : null), [on, name]);
  useFrame(() => { g.current?.scale.setScalar(THREE.MathUtils.lerp(g.current.scale.x, on ? 1.6 : 1, 0.2)); });
  return (
    <group position={pos} onClick={(ev) => { ev.stopPropagation(); onClick(); }} onPointerOver={() => (document.body.style.cursor = "pointer")} onPointerOut={() => (document.body.style.cursor = "")}>
      <group ref={g}>
        <mesh position={[0, 0.14, 0]}><cylinderGeometry args={[0.012, 0.012, 0.28, 6]} /><meshStandardMaterial color="#6b4a2e" /></mesh>
        <mesh position={[0, 0.3, 0]}><boxGeometry args={[0.22, 0.12, 0.03]} /><meshStandardMaterial color={on ? "#2f8f83" : "#3ba99c"} emissive={on ? "#3ba99c" : "#000"} emissiveIntensity={on ? 0.4 : 0} /></mesh>
        {tex && <sprite position={[0, 0.62, 0]} scale={[0.9, 0.225, 1]}><spriteMaterial map={tex} color="#4a3422" transparent depthTest={false} /></sprite>}
      </group>
    </group>
  );
}

/** Q版小旗子（平常，暖色）或紅印章（major）。進入嚴肅模式、色彩褪過半時，印章從上方「蓋」下 */
function Marker({ pos, major, on, ink, reduce, label, base = 1, onClick }: { pos: [number, number, number]; base?: number; major: boolean; on: boolean; ink: React.RefObject<number>; reduce: React.RefObject<boolean>; label: string; onClick: () => void }) {
  const g = useRef<THREE.Group>(null);
  const stamp = useRef<THREE.Group>(null);
  const flagMat = useRef<THREE.MeshStandardMaterial>(null);
  const prev = useRef(ink.current);
  const t = useRef(1); // 蓋章進度 0~1，1 = 已蓋好
  const goal = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock }, dt) => {
    if (!g.current) return;
    const s = base * (on ? 1.7 + Math.sin(clock.elapsedTime * 4) * 0.08 * (reduce.current ? 0 : 1) : 1);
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
            <mesh position={[0, 0.1, 0.135]}><boxGeometry args={[0.2, 0.2, 0.01]} /><meshStandardMaterial map={SEAL_TEX} color="#ffffff" /></mesh>
          </group>
        ) : (
          <>
            <mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.015, 0.015, 0.4, 6]} /><primitive object={M.pole} attach="material" /></mesh>
            <mesh position={[0, 0.42, 0]}><sphereGeometry args={[0.04, 10, 8]} /><primitive object={M.pole} attach="material" /></mesh>
            <mesh position={[0.1, 0.32, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[1, 1, 0.3]}><coneGeometry args={[0.1, 0.2, 3]} /><meshStandardMaterial ref={flagMat} color={WARM} emissive={on ? WARM : "#000"} emissiveIntensity={on ? 0.35 : 0} /></mesh>
            <mesh position={[0.02, 0.32, 0]} scale={[1, 1, 0.3]}><sphereGeometry args={[0.06, 12, 10]} /><primitive object={M.flag} attach="material" /></mesh>
          </>
        )}
      </group>
    </group>
  );
}

/** 裝飾用的Q版小船，微弱上下漂浮；prefers-reduced-motion 時靜止 */
function Boat({ x, z, phase, reduce }: { x: number; z: number; phase: number; reduce: React.RefObject<boolean> }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!g.current) return;
    const t = reduce.current ? 0 : clock.elapsedTime + phase;
    g.current.position.y = -0.02 + Math.sin(t * 1.2) * 0.03;
    g.current.rotation.z = Math.sin(t * 0.9) * 0.05;
  });
  return (
    <group position={[x, 0, z]} rotation={[0, x < 0 ? 0.5 : -0.6, 0]}>
      <group ref={g}>
        <mesh scale={[1.5, 0.55, 0.8]}><sphereGeometry args={[0.2, 14, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} /><primitive object={M.hull} attach="material" /></mesh>
        <mesh position={[0, -0.005, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.5, 0.8, 1]}><circleGeometry args={[0.2, 14]} /><primitive object={M.deck} attach="material" /></mesh>
        <mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.012, 0.012, 0.6, 6]} /><primitive object={M.mast} attach="material" /></mesh>
        <mesh position={[0.1, 0.34, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[1, 1, 0.2]}><coneGeometry args={[0.2, 0.34, 3]} /><primitive object={M.sail} attach="material" /></mesh>
      </group>
    </group>
  );
}

export type Focus = { key: string; lat: number; lng: number };
/** 選中事件或地名時，把 OrbitControls 的 target 與相機位置平滑移到標點；到位後交還使用者操作 */
function CameraRig({ focus, controls }: { focus: Focus | null; controls: React.RefObject<OrbitControlsImpl | null> }) {
  const goal = useRef<{ t: THREE.Vector3; p: THREE.Vector3 } | null>(null);
  const reduce = useRef(false);
  useEffect(() => { reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches; }, []);
  useEffect(() => {
    const c = controls.current;
    if (!focus || !c) return;
    const t = new THREE.Vector3(...latLngToScene(focus.lat, focus.lng, 0.2));
    const isle = islandAt(focus.lat, focus.lng) !== "taiwan"; // 離島範圍小，鏡頭靠近一些
    const p = t.clone().add(isle ? new THREE.Vector3(0, 2.6, 2.2) : new THREE.Vector3(0, 4.2, 3.6));
    if (reduce.current) { c.target.copy(t); c.object.position.copy(p); c.update(); return; }
    goal.current = { t, p };
  }, [focus, controls]);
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

/**
 * 地形、貼圖、標點都就緒後，以 compileAsync（KHR_parallel_shader_compile）在背景編譯所有著色器，
 * 編好才開始逐幀繪製，避免第一幀在主執行緒同步等待編譯。
 */
function Warmup({ go, onDone }: { go: boolean; onDone: () => void }) {
  const { gl, scene, camera } = useThree();
  useEffect(() => {
    if (!go) return;
    let live = true;
    const t = setTimeout(() => live && onDone(), 4000); // 保底：最多等 4 秒
    gl.compileAsync(scene, camera).catch(() => {}).then(() => { if (live) { clearTimeout(t); onDone(); } });
    return () => { live = false; clearTimeout(t); };
  }, [go, gl, scene, camera, onDone]);
  return null;
}

/**
 * 先在 Web Worker 裡建一個 OffscreenCanvas WebGL2 context，讓瀏覽器在背景啟動 GPU 通道（首次建立 context 約 0.8~1 秒，
 * 若在主執行緒做會變成長任務）。之後主執行緒建立 context 只需數毫秒。不支援時直接放行；最多等 3 秒。
 */
let gpuWarm: Promise<void> | null = null;
function warmGpu() {
  gpuWarm ??= new Promise<void>((done) => {
    try {
      if (typeof OffscreenCanvas === "undefined" || typeof Worker === "undefined") return done();
      const url = URL.createObjectURL(new Blob(["try{new OffscreenCanvas(1,1).getContext('webgl2')}catch(e){}postMessage(0)"], { type: "text/javascript" }));
      const w = new Worker(url);
      const end = () => { w.terminate(); URL.revokeObjectURL(url); done(); };
      w.onmessage = end; w.onerror = end;
      setTimeout(end, 3000);
    } catch { done(); }
  });
  return gpuWarm;
}

// 之後可換成 Blender 匯出的 glTF（public/models/）；目前由真實海岸線與高程資料生成
/** 第一幀（含地形、貼圖、標點）送出後通知外層：島真的畫出來了 */
function FirstFrame({ live, onFrame }: { live: boolean; onFrame: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (!live || done.current) return;
    done.current = true;
    requestAnimationFrame(() => onFrame()); // 此幀繪製完成、下一個 rAF 時才算已出現
  });
  return null;
}

class CanvasBoundary extends Component<{ onError: () => void; children: ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() { return { bad: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.bad ? null : this.props.children; }
}

export default function Taiwan({ selectedId, eraName, focus, showEvents, places, placeId, onPlace, onSelect, onIsland }: { selectedId: string; eraName: string | null; focus: Focus | null; showEvents: boolean; places: PlaceEntry[]; placeId: string | null; onPlace: (id: string) => void; onSelect: (id: string) => void; onIsland: (s: "ready" | "failed") => void }) {
  const controls = useRef<OrbitControlsImpl>(null);
  const [mode, setMode] = useState<Mode>("normal");
  const [ready, setReady] = useState(false);
  const onFrame = useCallback(() => onIsland("ready"), [onIsland]);
  const onBad = useCallback(() => onIsland("failed"), [onIsland]);
  useEffect(() => { let live = true; warmGpu().then(() => live && setReady(true)); return () => { live = false; }; }, []);
  const [narrow] = useState(() => typeof window !== "undefined" && window.innerWidth <= 820); // 手機：不用 MSAA、dpr 1，省下大量填色成本
  useEffect(() => {
    const read = () => setMode(document.documentElement.dataset.mode === "solemn" ? "solemn" : "normal");
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-mode"] });
    return () => mo.disconnect();
  }, []);
  const [loaded, setLoaded] = useState(false);
  const [live, setLive] = useState(false);
  const onReady = useCallback(() => setLoaded(true), []);
  const onWarm = useCallback(() => setLive(true), []);
  if (!ready) return null;
  return (
    <CanvasBoundary onError={onBad}>
    <Canvas frameloop={live ? "always" : "never"} dpr={[1, narrow ? 1 : 1.5]} gl={{ antialias: !narrow, powerPreference: "high-performance" }} camera={{ position: [0, 10, 6.5], fov: 45 }} onCreated={({ gl }) => { gl.debug.checkShaderErrors = process.env.NODE_ENV !== "production"; /* 正式版不查著色器錯誤訊息，避免逐一同步等待編譯 */ }}>
      <ambientLight intensity={1.15} />
      <directionalLight position={[-3, 6, 3]} intensity={0.8} />
      <Island mode={mode} selectedId={selectedId} eraName={eraName} showEvents={showEvents} places={places} placeId={placeId} onPlace={onPlace} onSelect={onSelect} onReady={onReady} />
      <FirstFrame live={live} onFrame={onFrame} />
      <Warmup go={loaded} onDone={onWarm} />
      <CameraRig focus={focus} controls={controls} />
      <OrbitControls ref={controls} makeDefault enablePan={false} minDistance={2.6} maxDistance={16} />
    </Canvas>
    </CanvasBoundary>
  );
}
