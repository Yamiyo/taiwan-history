"use client";
import { Component, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Html, MapControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl, MapControls as MapControlsImpl } from "three-stdlib";
import { EVENTS as events } from "@/lib/events";
import { inEraScope } from "@/lib/timeline";
import { placeName } from "@/lib/territories";
import type { PlaceEntry } from "@/lib/names";
import { BANDS, CENTER, LAND_Y, PATCHES, SCALE, bandOf, bandToScene, islandAt, latLngToScene, rawElevationOf, type Patch } from "@/lib/geo";
import type { Territory } from "@/lib/territories";
import type { Tribe, IndigenousGroup } from "@/lib/indigenous";
import type { Diorama, DioramaKind } from "@/lib/dioramas";
import { labelPoint, paintOverlay } from "@/lib/overlay";
import { Dioramas, clay, inkClay } from "./Clay";
import TribeMarker from "./TribeMarker";

type Mode = "normal" | "solemn";
const COS = Math.cos((CENTER.lat * Math.PI) / 180);
const toX = (lng: number) => (lng - CENTER.lng) * COS * SCALE;
const toZ = (lat: number) => -(lat - CENTER.lat) * SCALE;
const MAIN = PATCHES[0];

/** 黏土色紙雕層：沙色平原 → 嫩綠丘陵 → 深綠山脈 → 岩灰 → 雪白山頂（與 BANDS 一一對應） */
const BAND_HEX = ["#f2dcaa", "#e6dc9c", "#cddb8f", "#acd087", "#8dc283", "#73b07e", "#5f9d79", "#86a091", "#bcc6c1", "#f6f5f0"];
const BAND_COLORS = BAND_HEX.map((h) => new THREE.Color(h));
if (BAND_COLORS.length !== BANDS.length) throw new Error("BAND_HEX 與 BANDS 數量不一致");

const INK_SECS = 1; // 色彩褪成墨色約 1 秒
const GREY = new THREE.Color("#8b857b");
const EDGE_N = new THREE.Color("#e0bf8c"), EDGE_S = new THREE.Color("#3a342c"); // 島的側邊（黏土板厚度）
const CAP_N = new THREE.Color(BAND_HEX[0]), CAP_S = new THREE.Color("#5a554d");
const smooth = (t: number) => t * t * (3 - 2 * t);

/** 鏡頭固定俯角（不旋轉），只平移與縮放 */
const VIEW_DIR = new THREE.Vector3(0, 0.84, 0.54).normalize();
// 卡片在右側，目標點往東偏一點，讓島落在畫面中間偏左；同時讓西邊的金門還在畫面邊緣
const HOME = { target: new THREE.Vector3(1.0, 0, -0.4), dist: 13 };
/** 傳給 MapControls 的初始目標：固定同一個陣列，避免每次重繪都把鏡頭拉回原點 */
const HOME_TARGET = HOME.target.toArray() as [number, number, number];
/** 可平移範圍：涵蓋本島、澎湖、金門、馬祖 */
const BOUNDS = { x0: -6.5, x1: 3.5, z0: -6.5, z1: 5.5 };
/** 各塊地圖的格點數與貼圖寬度 */
const RES: Record<Patch["id"], { sx: number; tex: number }> = { main: { sx: 288, tex: 1536 }, kinmen: { sx: 120, tex: 512 }, matsu: { sx: 120, tex: 512 } };

/** 重大事件的紅框「重」印章貼圖（白底紅框紅字，不透明底以確保字清楚）；螢幕上的固定大小（相對視窗高度） */
const SEAL_SIZE = 0.055;
const IMPRINT_TEX = (() => {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d")!;
  x.fillStyle = "rgba(255,250,240,0.92)"; x.beginPath(); x.roundRect(8, 8, 112, 112, 20); x.fill();
  x.strokeStyle = "#d8473b"; x.lineWidth = 11; x.lineJoin = "round";
  x.beginPath(); x.roundRect(10, 10, 108, 108, 18); x.stroke();
  x.fillStyle = "#d8473b"; x.font = 'bold 72px "Noto Serif TC", serif'; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("重", 64, 70);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();

/** 離島名稱（中文＋英文）。一般模式深字白框；嚴肅模式（墨色）淺字深框。 */
function islandTexture(zh: string, en: string, solemn: boolean) {
  const c = document.createElement("canvas");
  c.width = 320; c.height = 112;
  const x = c.getContext("2d")!;
  x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round"; x.lineWidth = 10;
  const halo = solemn ? "#1b2024" : "#ffffff", ink = solemn ? "#efe6d6" : "#24323c";
  x.font = '900 52px "Huninn", "Noto Sans TC", sans-serif'; x.strokeStyle = halo; x.strokeText(zh, 160, 36); x.fillStyle = ink; x.fillText(zh, 160, 36);
  x.font = '700 32px "Huninn", "Noto Sans TC", sans-serif'; x.strokeText(en, 160, 82); x.fillText(en, 160, 82);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/** lat/lng 為標籤位置（放在島的南側海面上），不壓在島上 */
const ISLAND_NAMES = [
  { zh: "澎湖", en: "Penghu", lat: 23.1, lng: 119.49 },
  { zh: "金門", en: "Kinmen", lat: 24.3, lng: 118.34 },
  { zh: "馬祖", en: "Matsu", lat: 26.06, lng: 120.2 },
  { zh: "綠島", en: "Green Island", lat: 22.55, lng: 121.48 },
  { zh: "蘭嶼", en: "Orchid Island", lat: 21.87, lng: 121.55 },
];
/** 離島名稱 billboard：永遠面向鏡頭、不做深度測試（不被地形或標點擋住）、renderOrder 高；隨墨色（ink）換成水墨配色 */
function IslandNames({ ink }: { ink: React.RefObject<number> }) {
  // 網頁字型是延後載入的（DeferredFonts）：粉圓到了以後重畫名稱貼圖
  const [fontsTick, setFontsTick] = useState(0);
  useEffect(() => {
    const f = document.fonts;
    if (!f) return;
    const on = () => setFontsTick((n) => n + 1);
    f.addEventListener("loadingdone", on);
    return () => f.removeEventListener("loadingdone", on);
  }, []);
  const items = useMemo(() => (typeof document === "undefined" || fontsTick < 0 ? [] : ISLAND_NAMES.map((n) => {
    const [x, , z] = latLngToScene(n.lat, n.lng);
    return { ...n, pos: [x, 0.3, z] as [number, number, number], day: islandTexture(n.zh, n.en, false), night: islandTexture(n.zh, n.en, true) };
  })), [fontsTick]);
  const mats = useRef<(THREE.SpriteMaterial | null)[]>([]);
  useFrame(() => {
    const solemn = ink.current >= 0.5;
    items.forEach((it, i) => { const m = mats.current[i], want = solemn ? it.night : it.day; if (m && m.map !== want) { m.map = want; m.needsUpdate = true; } });
  });
  return (
    <>
      {items.map((it, i) => (
        <sprite key={it.zh} position={it.pos} scale={[1.0, 0.35, 1]} renderOrder={15}>
          <spriteMaterial ref={(m) => { mats.current[i] = m; }} map={it.day} transparent depthTest={false} depthWrite={false} toneMapped={false} />
        </sprite>
      ))}
    </>
  );
}

function labelTexture(text: string, w = 256) {
  const c = document.createElement("canvas");
  c.width = w; c.height = 64;
  const x = c.getContext("2d")!;
  x.font = '900 34px "Huninn", "Noto Sans TC", sans-serif'; x.textAlign = "center"; x.textBaseline = "middle";
  x.lineWidth = 10; x.lineJoin = "round"; x.strokeStyle = "#ffffff"; x.strokeText(text, w / 2, 34);
  x.fillStyle = "#24323c"; x.fillText(text, w / 2, 34);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

type Overlay = { territories: Territory[]; groups: IndigenousGroup[]; selectedTerritoryId: string | null; selectedGroupId: string | null; opacity: number };
export type CameraCmd = { kind: "in" | "out" | "home"; n: number };

interface IslandProps {
  mode: Mode;
  selectedId: string;
  eraId: string | null;
  showEvents: boolean;
  hiddenEventIds: string[];
  places: PlaceEntry[];
  placeId: string | null;
  onPlace: (id: string) => void;
  onSelect: (id: string) => void;
  onReady: () => void;
  overlay: Overlay;
  groupColors: Record<string, string>;
  tribes: Tribe[];
  selectedTribeId: string | null;
  onSelectTribe: (id: string) => void;
  onPickArea: (lat: number, lng: number) => void;
  dioramas: Diorama[];
  selectedDiorama: DioramaKind | null;
  pulse: { id: DioramaKind | null; n: number };
  onPickDiorama: (id: DioramaKind) => void;
}

/** 黏土地形（本島、金門、馬祖）+ 標點 + 黏土場景。ink（0 原色 ~ 1 水墨）由 useFrame 依模式在約 1 秒內推進 */
function Island(props: IslandProps) {
  const { mode, selectedId, eraId, showEvents, hiddenEventIds, places, placeId, onPlace, onSelect, onReady, overlay, groupColors, tribes, selectedTribeId, onSelectTribe, onPickArea, dioramas, selectedDiorama, pulse, onPickDiorama } = props;
  const ink = useRef(mode === "solemn" ? 1 : 0);
  const reduce = useRef(false);
  const uni = useRef({ uInk: { value: ink.current } });
  useEffect(() => { reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches; }, []);
  // 頂點顏色（等高層）× 疊印貼圖之後，再依 uInk 褪成墨灰
  const onBeforeCompile = useCallback((sh: { uniforms: Record<string, unknown>; fragmentShader: string }) => {
    sh.uniforms.uInk = uni.current.uInk;
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uInk;")
      .replace("#include <color_fragment>", `#include <color_fragment>
        float l = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
        float k = 0.1 + 0.55 * smoothstep(0.05, 0.7, l);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(k) * vec3(1.0, 0.96, 0.9), uInk);`);
  }, []);
  useFrame((_, dt) => {
    const goal = mode === "solemn" ? 1 : 0;
    const before = ink.current;
    if (reduce.current) ink.current = goal;
    else ink.current += Math.sign(goal - ink.current) * Math.min(Math.abs(goal - ink.current), dt / INK_SECS);
    const k = smooth(ink.current);
    uni.current.uInk.value = k;
    if (before !== ink.current || k === 0 || k === 1) inkClay(k);
  });
  const [pins, setPins] = useState(false); // 標點在第一幀畫完後的下一個任務才建立，把初始化拆成較短的任務
  useEffect(() => { let id = 0; const r = requestAnimationFrame(() => { id = window.setTimeout(() => setPins(true), 0); }); return () => { cancelAnimationFrame(r); clearTimeout(id); }; }, []);
  const [mainOk, setMainOk] = useState(false);
  useEffect(() => { if (mainOk && pins) onReady(); }, [mainOk, pins, onReady]);
  const onMain = useCallback(() => setMainOk(true), []);
  return (
    <group>
      {PATCHES.map((P) => <Terrain key={P.id} P={P} onBeforeCompile={onBeforeCompile} ink={ink} overlay={overlay} onReady={P.id === "main" ? onMain : undefined} onPick={onPickArea} />)}

      <IslandNames ink={ink} />

      {/* 勢力、族群、舊地名的文字標籤 */}
      {pins && <MapLabels overlay={overlay} />}

      {/* 黏土場景 */}
      {pins && <Dioramas items={dioramas} selectedId={selectedDiorama} pulse={pulse} reduce={reduce} onPick={onPickDiorama} />}

      {/* 歷史事件：一般為黏土圖釘、重大事件為紅印章（非所選時代的不建立，因此不可點） */}
      {pins && showEvents && events.filter((e) => (eraId === null || inEraScope(e, eraId)) && !hiddenEventIds.includes(e.id)).map((e) => {
        const [x, y, z] = latLngToScene(e.lat, e.lng);
        return <Marker key={e.id} pos={[x, y, z]} major={e.severity === "major"} ink={ink} reduce={reduce} on={e.id === selectedId} label={e.title} base={islandAt(e.lat, e.lng) === "taiwan" ? 1 : 0.75} onClick={() => onSelect(e.id)} />;
      })}

      {pins && tribes.length > 0 && <TribeMarker tribes={tribes} groupColors={groupColors} selectedId={selectedTribeId} onSelect={onSelectTribe} />}

      {places.map((p) => {
        const [x, y, z] = latLngToScene(p.lat, p.lng);
        return <PlaceMarker key={p.id} pos={[x, y, z]} on={p.id === placeId} name={p.old_name} onClick={() => onPlace(p.id)} />;
      })}
    </group>
  );
}

/**
 * 一塊黏土地形：高程量化成 BANDS 的層，頂點顏色依層上色；勢力範圍等資訊畫在 CanvasTexture 上相乘疊印。
 * 金門、馬祖也用同一套，放在真實經緯度。
 */
function Terrain({ P, onBeforeCompile, ink, overlay, onReady, onPick }: { P: Patch; onBeforeCompile: (sh: { uniforms: Record<string, unknown>; fragmentShader: string }) => void; ink: React.RefObject<number>; overlay: Overlay; onReady?: () => void; onPick: (lat: number, lng: number) => void }) {
  const B = P.bbox, res = RES[P.id];
  // ExtrudeGeometry 的群組 0 = 頂底面、1 = 側邊
  const slabMats = useMemo(() => [new THREE.MeshStandardMaterial({ color: CAP_N, roughness: 0.9 }), new THREE.MeshStandardMaterial({ color: EDGE_N, roughness: 0.9 })], []);

  const terrain = useMemo(() => {
    const sx = res.sx, sy = Math.max(2, Math.round((sx * P.d) / P.w));
    const geo = new THREE.PlaneGeometry(P.w, P.d, sx, sy);
    const pos = geo.attributes.position;
    const col = new Float32Array(pos.count * 3);
    // PlaneGeometry 頂點由左上（西北）逐列往下，與經緯度格點同序
    for (let j = 0; j <= sy; j++) {
      const lat = B.latMax - (j / sy) * (B.latMax - B.latMin);
      for (let i = 0; i <= sx; i++) {
        const k = j * (sx + 1) + i;
        const b = bandOf(rawElevationOf(P, lat, B.lngMin + (i / sx) * (B.lngMax - B.lngMin)));
        pos.setZ(k, bandToScene(b));
        BAND_COLORS[b].toArray(col, k * 3);
      }
    }
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    geo.computeVertexNormals();
    return geo;
  }, [P, B, res]);

  // 疊印貼圖；海岸外透明。離島貼圖像素密度高，線寬與字級依密度換算成與本島一致
  const { canvas, tex, f } = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = res.tex; c.height = Math.max(8, Math.round((res.tex * P.d) / P.w));
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    const f = (res.tex / P.w) / (RES.main.tex / MAIN.w);
    return { canvas: c, tex: t, f };
  }, [P, res]);
  useEffect(() => {
    paintOverlay(canvas, B, { coast: P.polygons, ...overlay }, f);
    tex.needsUpdate = true;
  }, [canvas, tex, f, B, P, overlay]); // 貼圖上沒有文字，不必等字型載入後重畫
  useEffect(() => { onReady?.(); }, [onReady]);

  // 黏土板：海岸線擠出的厚度，頂面在最低層下方一點（澎湖這類平坦小島只看得到這片板子）
  const slabs = useMemo(() => {
    const top = LAND_Y - 0.002, depth = 0.06;
    return P.polygons.map((poly) => {
      const shape = new THREE.Shape(poly.map(([ln, la]) => new THREE.Vector2(toX(ln) + P.dx, -(toZ(la) + P.dz))));
      const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.006, bevelSegments: 2 });
      g.translate(0, 0, top - depth); // 轉正後 y 範圍約為 [top - depth, top]
      return g;
    });
  }, [P]);

  useFrame(() => {
    const k = smooth(ink.current);
    slabMats[0].color.copy(CAP_N).lerp(CAP_S, k);
    slabMats[1].color.copy(EDGE_N).lerp(EDGE_S, k);
  });

  const pick = (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > 4 || !e.uv) return; // 拖曳平移後放開不算點擊
    const lat = B.latMin + e.uv.y * (B.latMax - B.latMin), lng = B.lngMin + e.uv.x * (B.lngMax - B.lngMin);
    if (!islandAt(lat, lng)) return; // 地形平面在海上的部分只是被透明裁掉，射線仍打得到，不算點在島上
    e.stopPropagation();
    onPick(lat, lng);
  };

  return (
    <group>
      <mesh geometry={terrain} rotation={[-Math.PI / 2, 0, 0]} position={[P.cx, 0, P.cz]} onClick={pick} receiveShadow>
        <meshStandardMaterial vertexColors map={tex} alphaTest={0.5} roughness={0.88} onBeforeCompile={onBeforeCompile} customProgramCacheKey={() => "clay-ink"} />
      </mesh>
      {slabs.map((g, i) => <mesh key={i} geometry={g} material={slabMats} rotation={[-Math.PI / 2, 0, 0]} receiveShadow />)}
    </group>
  );
}

/** 地名標點：小綠豆 + 選中時顯示舊名 */
function PlaceMarker({ pos, on, name, onClick }: { pos: [number, number, number]; on: boolean; name: string; onClick: () => void }) {
  const g = useRef<THREE.Group>(null);
  const tex = useMemo(() => (on && typeof document !== "undefined" ? labelTexture(name) : null), [on, name]);
  useFrame(() => { g.current?.scale.setScalar(THREE.MathUtils.lerp(g.current.scale.x, on ? 1.5 : 1, 0.2)); });
  return (
    <group position={pos} onClick={(ev) => { ev.stopPropagation(); onClick(); }} onPointerOver={() => (document.body.style.cursor = "pointer")} onPointerOut={() => (document.body.style.cursor = "")}>
      <group ref={g}>
        <mesh position={[0, 0.1, 0]} material={clay("#5d7a6c")} castShadow><cylinderGeometry args={[0.008, 0.008, 0.2, 8]} /></mesh>
        <mesh position={[0, 0.21, 0]} material={clay(on ? "#2f8f6f" : "#5fbf98")} castShadow><sphereGeometry args={[0.04, 18, 14]} /></mesh>
        {tex && <sprite position={[0, 0.45, 0]} scale={[0.9, 0.225, 1]}><spriteMaterial map={tex} transparent depthTest={false} /></sprite>}
      </group>
    </group>
  );
}

/**
 * 事件標記，一律是細長的黏土圖釘，不擋住旁邊的黏土場景：
 * 一般事件是橘色圓頭；重大事件是紅色方頭，上方再浮一枚永遠面向鏡頭的朱印。進入嚴肅模式時朱印「蓋」下（由大縮小、由淡轉濃）。
 */
function Marker({ pos, major, on, ink, reduce, label, base = 1, onClick }: { pos: [number, number, number]; base?: number; major: boolean; on: boolean; ink: React.RefObject<number>; reduce: React.RefObject<boolean>; label: string; onClick: () => void }) {
  const g = useRef<THREE.Group>(null);
  const imprint = useRef<THREE.Sprite>(null);
  const imprintMat = useRef<THREE.SpriteMaterial>(null);
  const prev = useRef(ink.current);
  const t = useRef(1); // 蓋印進度 0~1
  const hop = useRef(1); // 選中時彈一下
  const [hover, setHover] = useState(false);
  useEffect(() => { if (on && !reduce.current) hop.current = 0; }, [on, reduce]);
  const goal = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    if (!g.current) return;
    const s = base * (on ? 1.5 : hover ? 1.2 : 1);
    goal.set(s, s, s);
    g.current.scale.lerp(goal, 0.2);
    hop.current = Math.min(1, hop.current + dt / 0.6);
    g.current.position.y = Math.sin(Math.PI * hop.current) * 0.12;
    if (major && imprint.current && imprintMat.current) {
      if (prev.current < 0.45 && ink.current >= 0.45 && !reduce.current) t.current = 0;
      prev.current = ink.current;
      t.current = reduce.current ? 1 : Math.min(1, t.current + dt / 0.4);
      const e = 1 - Math.pow(1 - t.current, 3);
      imprint.current.scale.setScalar(SEAL_SIZE * (on ? 1.25 : 1) * (1 + (1 - e) * 0.9));
      imprintMat.current.opacity = 0.25 + 0.65 * e;
    }
  });
  return (
    <group position={pos} onClick={(ev) => { if (ev.delta > 4) return; ev.stopPropagation(); onClick(); }} onPointerOver={(ev) => { ev.stopPropagation(); setHover(true); document.body.style.cursor = "pointer"; }} onPointerOut={() => { setHover(false); document.body.style.cursor = ""; }}>
      {major && (
        // 「重」印章：永遠面向鏡頭的 billboard，浮在方塊上方；不受深度測試影響（不被地形、杆子或方塊擋住），螢幕大小固定（sizeAttenuation=false）
        <sprite ref={imprint} position={[0, 0.42, 0]} renderOrder={20}>
          <spriteMaterial ref={imprintMat} map={IMPRINT_TEX} transparent opacity={0.9} depthTest={false} depthWrite={false} sizeAttenuation={false} toneMapped={false} />
        </sprite>
      )}
      <group ref={g} name={label}>
        <mesh position={[0, 0.1, 0]} material={clay("#6b5a4a")} castShadow><cylinderGeometry args={[0.009, 0.009, 0.2, 8]} /></mesh>
        {major ? (
          <mesh position={[0, 0.225, 0]} rotation={[0, 0.4, 0]} material={clay("#d8473b")} castShadow><boxGeometry args={[0.085, 0.085, 0.085]} /></mesh>
        ) : (
          <mesh position={[0, 0.215, 0]} material={clay(on ? "#e8553f" : "#f2a65a")} castShadow><sphereGeometry args={[0.05, 20, 16]} /></mesh>
        )}
        <mesh position={[0.016, major ? 0.245 : 0.23, major ? 0.045 : 0.038]} material={clay("#ffffff")}><sphereGeometry args={[0.011, 10, 8]} /></mesh>
      </group>
    </group>
  );
}

type LabelItem = { key: string; pos: [number, number, number]; kind: "territory" | "group" | "place"; title: string; sub?: string; color: string; on: boolean };
/**
 * 地圖上的文字標籤：勢力名稱、族群名稱、當時的舊地名。
 * 用 DOM 標籤浮在地形上方（永遠正對畫面、字級固定），不再畫進貼圖，避免跟著等高台階扭曲。
 */
function MapLabels({ overlay }: { overlay: Overlay }) {
  const items = useMemo<LabelItem[]>(() => {
    const out: LabelItem[] = [];
    const at = (lat: number, lng: number, lift: number): [number, number, number] => { const [x, y, z] = latLngToScene(lat, lng); return [x, y + lift, z]; };
    for (const g of overlay.groups) {
      const [lng, lat] = labelPoint(g.traditional_territory);
      out.push({ key: `g:${g.id}`, pos: at(lat, lng, 0.08), kind: "group", title: g.name, sub: g.name_native, color: g.territory_color, on: g.id === overlay.selectedGroupId });
    }
    for (const t of overlay.territories) {
      out.push({ key: `t:${t.id}`, pos: at(t.center[1], t.center[0], 0.1), kind: "territory", title: placeName(t.name), sub: undefined, color: t.color, on: t.id === overlay.selectedTerritoryId });
      for (const p of t.places ?? []) out.push({ key: `p:${t.id}:${p.name}`, pos: at(p.lat, p.lng, 0.02), kind: "place", title: p.name, sub: p.name_local, color: t.color, on: false });
    }
    return out;
  }, [overlay]);
  return (
    <>
      {items.map((it) => (
        <Html key={it.key} position={it.pos} center zIndexRange={[2, 0]} pointerEvents="none">
          <div className={`map-label ${it.kind}${it.on ? " on" : ""}`} style={{ "--c": it.color } as React.CSSProperties}>
            {it.kind === "place" && <i aria-hidden="true" />}
            <b>{it.title}</b>
            {it.sub && <small>{it.sub}</small>}
          </div>
        </Html>
      ))}
    </>
  );
}

export type Focus = { key: string; lat: number; lng: number; zoom?: number };
/**
 * 鏡頭：固定俯角，選中事件／場景時平滑移過去；縮放按鈕與回到全島；平移不超出範圍。
 */
function CameraRig({ focus, cmd, controls }: { focus: Focus | null; cmd: CameraCmd; controls: React.RefObject<OrbitControlsImpl | null> }) {
  const goal = useRef<{ t: THREE.Vector3; p: THREE.Vector3 } | null>(null);
  const reduce = useRef(false);
  useEffect(() => { reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches; }, []);
  const go = useCallback((t: THREE.Vector3, dist: number) => {
    const c = controls.current;
    if (!c) return;
    const p = t.clone().addScaledVector(VIEW_DIR, dist);
    if (reduce.current) { c.target.copy(t); c.object.position.copy(p); c.update(); return; }
    goal.current = { t, p };
  }, [controls]);
  const dist = () => { const c = controls.current; return c ? c.object.position.distanceTo(c.target) : HOME.dist; };
  useEffect(() => {
    if (!focus) return;
    const t = new THREE.Vector3(...latLngToScene(focus.lat, focus.lng));
    t.y = 0;
    go(t, Math.min(dist(), focus.zoom ?? 6.5));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus, go]);
  useEffect(() => {
    const c = controls.current;
    if (!c || cmd.n === 0) return;
    if (cmd.kind === "home") go(HOME.target.clone(), HOME.dist);
    else go(c.target.clone(), THREE.MathUtils.clamp(dist() * (cmd.kind === "in" ? 0.65 : 1.5), 2.2, 16));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cmd, go]);
  useFrame(() => {
    const c = controls.current;
    if (!c) return;
    const g = goal.current;
    if (g) {
      c.target.lerp(g.t, 0.09);
      c.object.position.lerp(g.p, 0.09);
      if (c.target.distanceTo(g.t) < 0.01 && c.object.position.distanceTo(g.p) < 0.02) goal.current = null;
    }
    // 平移範圍：目標點夾在範圍內，相機跟著同樣位移（維持俯角）
    const t = c.target;
    const nx = THREE.MathUtils.clamp(t.x, BOUNDS.x0, BOUNDS.x1), nz = THREE.MathUtils.clamp(t.z, BOUNDS.z0, BOUNDS.z1);
    if (nx !== t.x || nz !== t.z) { c.object.position.x += nx - t.x; c.object.position.z += nz - t.z; t.x = nx; t.z = nz; }
    if (g) c.update();
  });
  return null;
}

/** 地形與標點就緒後，以 compileAsync 在背景編譯所有著色器，編好才開始逐幀繪製 */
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

/** 先在 Web Worker 建 OffscreenCanvas WebGL2 context，讓瀏覽器在背景啟動 GPU 通道；最多等 3 秒 */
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

function FirstFrame({ live, onFrame }: { live: boolean; onFrame: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (!live || done.current) return;
    done.current = true;
    requestAnimationFrame(() => onFrame());
  });
  return null;
}

class CanvasBoundary extends Component<{ onError: () => void; children: ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() { return { bad: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.bad ? null : this.props.children; }
}

export interface TaiwanProps {
  selectedId: string;
  eraId: string | null;
  focus: Focus | null;
  cmd: CameraCmd;
  showEvents: boolean;
  hiddenEventIds: string[];
  places: PlaceEntry[];
  placeId: string | null;
  onPlace: (id: string) => void;
  onSelect: (id: string) => void;
  onIsland: (s: "ready" | "failed") => void;
  territories: Territory[];
  groups: IndigenousGroup[];           // 要疊印分布色暈的族群
  groupColors: Record<string, string>; // 族群 id -> 顏色（部落標記用）
  tribes: Tribe[];
  selectedTerritoryId: string | null;
  selectedGroupId: string | null;
  selectedTribeId: string | null;
  onSelectTribe: (id: string) => void;
  onPickArea: (lat: number, lng: number) => void;
  layerOpacity: number;
  dioramas: Diorama[];
  selectedDiorama: DioramaKind | null;
  pulse: { id: DioramaKind | null; n: number };
  onPickDiorama: (id: DioramaKind) => void;
}

export default function Taiwan(props: TaiwanProps) {
  const { focus, cmd, onIsland, territories, groups, selectedTerritoryId, selectedGroupId, layerOpacity } = props;
  const controls = useRef<MapControlsImpl>(null);
  const [mode, setMode] = useState<Mode>("normal");
  const [ready, setReady] = useState(false);
  const onFrame = useCallback(() => onIsland("ready"), [onIsland]);
  const onBad = useCallback(() => onIsland("failed"), [onIsland]);
  useEffect(() => { let live = true; warmGpu().then(() => live && setReady(true)); return () => { live = false; }; }, []);
  const [narrow] = useState(() => typeof window !== "undefined" && window.innerWidth <= 820); // 手機：不用 MSAA、陰影，dpr 1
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
  const overlay = useMemo<Overlay>(() => ({ territories, groups, selectedTerritoryId, selectedGroupId, opacity: layerOpacity }), [territories, groups, selectedTerritoryId, selectedGroupId, layerOpacity]);
  const cam = useMemo(() => HOME.target.clone().addScaledVector(VIEW_DIR, HOME.dist).toArray() as [number, number, number], []);
  if (!ready) return null;
  return (
    <CanvasBoundary onError={onBad}>
      <Canvas
        className="map-canvas"
        shadows={!narrow}
        frameloop={live ? "always" : "never"}
        dpr={[1, narrow ? 1 : 1.75]}
        gl={{ antialias: !narrow, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: cam, fov: 38 }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.toneMapping = THREE.NeutralToneMapping; // 保留黏土的飽和色
          gl.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
        }}
      >
        <hemisphereLight args={["#fff4e6", "#7fa6ad", 1.25]} />
        <directionalLight position={[-5, 9, 4]} intensity={1.9} color="#fff1dc" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.02}>
          <orthographicCamera attach="shadow-camera" args={[-8, 8, 8, -8, 0.5, 30]} />
        </directionalLight>
        <Island {...props} mode={mode} onReady={onReady} overlay={overlay} />
        <FirstFrame live={live} onFrame={onFrame} />
        <Warmup go={loaded} onDone={onWarm} />
        <CameraRig focus={focus} cmd={cmd} controls={controls} />
        <MapControls ref={controls} makeDefault target={HOME_TARGET} enableRotate={false} enableDamping dampingFactor={0.12} screenSpacePanning={false} zoomToCursor minDistance={2.2} maxDistance={16} zoomSpeed={0.9} />
      </Canvas>
    </CanvasBoundary>
  );
}
