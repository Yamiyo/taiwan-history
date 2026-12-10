"use client";
import { Component, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { MapControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl, MapControls as MapControlsImpl } from "three-stdlib";
import { EVENTS as events, type HistoryEvent } from "@/lib/events";
import { freeArea, type Box } from "@/lib/screenLayout";
import { MapOverlayDom, OverlayProjector, newOverlayReg, type ClusterHit, type OverlayItem, type OverlayReg } from "./MapOverlay";
import { inEraScope } from "@/lib/timeline";
import { placeName } from "@/lib/territories";
import type { PlaceEntry } from "@/lib/names";
import { BANDS, CENTER, LAND_Y, PATCHES, SCALE, bandBlend, sceneXZ, islandAt, latLngToScene, smoothElevationOf, terrainY, type Patch } from "@/lib/geo";
import type { Territory } from "@/lib/territories";
import type { Tribe, IndigenousGroup } from "@/lib/indigenous";
import type { Diorama, DioramaKind } from "@/lib/dioramas";
import { labelPoint, paintOverlay } from "@/lib/overlay";
import { Dioramas, clay, inkClay } from "./Clay";
import TribeMarker from "./TribeMarker";
import MigrationRoutes from "./MigrationRoutes";
import type { RouteSeg } from "@/lib/migrationRoutes";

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
const EDGE_N = new THREE.Color("#e0bf8c"), EDGE_S = new THREE.Color("#3b4248"); // 島的側邊（黏土板厚度）；嚴肅模式為冷灰
const CAP_N = new THREE.Color(BAND_HEX[0]), CAP_S = new THREE.Color("#626a70");
const smooth = (t: number) => t * t * (3 - 2 * t);

/** 鏡頭固定俯角（不旋轉），只平移與縮放 */
const VIEW_DIR = new THREE.Vector3(0, 0.84, 0.54).normalize();
// 預設鏡頭（真正的「全島」由 CameraRig 依可視區算：整個本島放在沒被卡片、時間軸蓋住的區域正中間）
const HOME = { target: new THREE.Vector3(0, 0, 0), dist: 14 };
/** 本島外框上的四個點（北端、南端、最西、最東；場景座標），用來把全島放進可視區 */
const MAIN_OUTLINE = [[25.3, 121.55], [21.9, 120.85], [23.5, 120.03], [24.0, 122.0]].map(([la, ln]) => { const [x, z] = sceneXZ(la, ln); return new THREE.Vector3(x, 0.3, z); });
/** 傳給 MapControls 的初始目標：固定同一個陣列，避免每次重繪都把鏡頭拉回原點 */
const HOME_TARGET = HOME.target.toArray() as [number, number, number];
/** 可平移範圍：涵蓋本島、澎湖、金門、馬祖 */
const BOUNDS = { x0: -6.5, x1: 3.5, z0: -6.5, z1: 5.5 };
/** 各塊地圖的格點數與貼圖寬度。sxWide 給桌機：格點越密，層與層的圓角輪廓越平順；手機維持原密度以免拖慢 */
/** 地形分段建立時，每段最多算幾毫秒 */
const SLICE_MS = 8;
const RES: Record<Patch["id"], { sx: number; sxWide: number; tex: number; texNarrow?: number }> = { main: { sx: 288, sxWide: 420, tex: 1536, texNarrow: 1024 }, kinmen: { sx: 120, sxWide: 160, tex: 512 }, matsu: { sx: 120, sxWide: 160, tex: 512 } };

/**
 * 離島名稱：lat/lng 為標籤位置（放在島的南側海面上，不壓在島上）。
 * 和勢力名稱一樣放在螢幕層（MapOverlay）：字級固定、不隨縮放變巨大，也會避開介面與其他標籤。
 */
const ISLAND_NAMES = [
  { zh: "澎湖", en: "Penghu", lat: 23.1, lng: 119.49 },
  { zh: "金門", en: "Kinmen", lat: 24.22, lng: 118.34 },
  { zh: "馬祖", en: "Matsu", lat: 26.06, lng: 120.2 },
  { zh: "綠島", en: "Green Island", lat: 22.55, lng: 121.48 },
  { zh: "蘭嶼", en: "Orchid Island", lat: 21.87, lng: 121.55 },
  { zh: "小琉球", en: "Xiaoliuqiu", lat: 22.25, lng: 120.37 },
  { zh: "龜山島", en: "Guishan Island", lat: 24.70, lng: 121.98 },
];

function labelTexture(text: string, w = 256) {
  const c = document.createElement("canvas");
  c.width = w; c.height = 64;
  const x = c.getContext("2d", { willReadFrequently: true })!; // CPU 畫布：小貼圖走 GPU 光柵，上傳到 WebGL 時主執行緒要同步等 GPU
  x.font = '900 34px "Huninn", "Noto Sans TC", sans-serif'; x.textAlign = "center"; x.textBaseline = "middle";
  x.lineWidth = 10; x.lineJoin = "round"; x.strokeStyle = "#ffffff"; x.strokeText(text, w / 2, 34);
  x.fillStyle = "#24323c"; x.fillText(text, w / 2, 34);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

type Overlay = { territories: Territory[]; groups: IndigenousGroup[]; selectedTerritoryId: string | null; selectedGroupId: string | null; opacity: number };
export type CameraCmd = { kind: "in" | "out" | "home"; n: number };

interface IslandProps {
  mode: Mode;
  narrow: boolean;
  selectedId: string;
  /** 要畫出的事件圖釘（已依時代、圖層、黏土場景篩選） */
  pinEvents: HistoryEvent[];
  reg: React.MutableRefObject<OverlayReg>;
  places: PlaceEntry[];
  placeId: string | null;
  onPlace: (id: string) => void;
  onSelect: (id: string) => void;
  onReady: () => void;
  overlay: Overlay;
  groupColors: Record<string, string>;
  tribes: Tribe[];
  selectedTribeId: string | null;
  activeTribeIds?: ReadonlySet<string>;
  onSelectTribe: (id: string) => void;
  /** 遷徙路線（空陣列 = 不畫，也不建幾何） */
  routes: RouteSeg[];
  selectedRouteId: string | null;
  onPickRoute: (seg: RouteSeg) => void;
  onPickArea: (lat: number, lng: number) => void;
  dioramas: Diorama[];
  selectedDiorama: DioramaKind | null;
  pulse: { id: DioramaKind | null; n: number };
  onPickDiorama: (id: DioramaKind) => void;
}

/** 黏土地形（本島、金門、馬祖）+ 標點 + 黏土場景。ink（0 原色 ~ 1 水墨）由 useFrame 依模式在約 1 秒內推進 */
function Island(props: IslandProps) {
  const { mode, narrow, selectedId, pinEvents, reg, places, placeId, onPlace, onSelect, onReady, overlay, groupColors, tribes, selectedTribeId, activeTribeIds, onSelectTribe, onPickArea, dioramas, selectedDiorama, pulse, onPickDiorama, routes, selectedRouteId, onPickRoute } = props;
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
        // 嚴肅模式：褪成偏冷的石板灰（原本偏褐，看起來髒），亮度範圍拉開，山脈層次仍看得出來
        float k = 0.2 + 0.5 * smoothstep(0.05, 0.75, l);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(k) * vec3(0.93, 0.97, 1.03), uInk);`);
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
      {PATCHES.map((P) => <Terrain key={P.id} P={P} narrow={narrow} onBeforeCompile={onBeforeCompile} ink={ink} overlay={overlay} onReady={P.id === "main" ? onMain : undefined} onPick={onPickArea} />)}

      {/* 黏土場景（跟著島一起在 Warmup 編著色器。試過島出現後才建：那時每幀都在畫，第一次編譯要排在畫面後面等 GPU，手機上反而卡近 1 秒） */}
      {pins && <Dioramas items={dioramas} selectedId={selectedDiorama} pulse={pulse} reduce={reduce} onPick={onPickDiorama} />}

      {/* 歷史事件圖釘：一般橘色圓頭、重大事件紅色方頭（「重」字牌在螢幕層）。太近的會被螢幕層併成數字泡泡而隱藏 */}
      {pins && pinEvents.map((e) => {
        const [x, y, z] = latLngToScene(e.lat, e.lng);
        return <Marker key={e.id} id={e.id} hidden={reg} pos={[x, y, z]} major={e.severity === "major"} reduce={reduce} on={e.id === selectedId} label={e.title} base={islandAt(e.lat, e.lng) === "taiwan" ? 1 : 0.75} onClick={() => onSelect(e.id)} />;
      })}

      {pins && tribes.length > 0 && <TribeMarker tribes={tribes} groupColors={groupColors} selectedId={selectedTribeId} activeIds={activeTribeIds} onSelect={onSelectTribe} />}

      {pins && routes.length > 0 && <MigrationRoutes segs={routes} groupColors={groupColors} selectedTribeId={selectedTribeId} selectedSegId={selectedRouteId} onPick={onPickRoute} />}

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
function Terrain({ P, narrow, onBeforeCompile, ink, overlay, onReady, onPick }: { P: Patch; narrow: boolean; onBeforeCompile: (sh: { uniforms: Record<string, unknown>; fragmentShader: string }) => void; ink: React.RefObject<number>; overlay: Overlay; onReady?: () => void; onPick: (lat: number, lng: number) => void }) {
  const B = P.bbox, res = RES[P.id];
  // ExtrudeGeometry 的群組 0 = 頂底面、1 = 側邊
  const slabMats = useMemo(() => [new THREE.MeshStandardMaterial({ color: CAP_N, roughness: 0.9 }), new THREE.MeshStandardMaterial({ color: EDGE_N, roughness: 0.9 })], []);

  // 地形分段建立：每段只算幾列就讓出主執行緒（手機 4 倍降速下一次算完約 0.18 秒，會卡住畫面與點擊）
  const [terrain, setTerrain] = useState<THREE.PlaneGeometry | null>(null);
  useEffect(() => {
    const sx = narrow ? res.sx : res.sxWide, sy = Math.max(2, Math.round((sx * P.d) / P.w));
    const geo = new THREE.PlaneGeometry(P.w, P.d, sx, sy);
    const pos = geo.attributes.position;
    const col = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    let j = 0, live = true, timer = 0;
    const step = () => {
      if (!live) return;
      const t0 = performance.now();
      // PlaneGeometry 頂點由左上（西北）逐列往下，與經緯度格點同序
      for (; j <= sy && performance.now() - t0 < SLICE_MS; j++) {
        const lat = B.latMax - (j / sy) * (B.latMax - B.latMin);
        for (let i = 0; i <= sx; i++) {
          const k = j * (sx + 1) + i;
          const m = smoothElevationOf(P, lat, B.lngMin + (i / sx) * (B.lngMax - B.lngMin));
          // 高度與顏色都在層邊緣平滑過渡（見 geo.ts 的 bandBlend）
          const { b, t } = bandBlend(m);
          pos.setZ(k, terrainY(m));
          c.copy(BAND_COLORS[b]);
          if (t > 0) c.lerp(BAND_COLORS[b + 1], t);
          c.toArray(col, k * 3);
        }
      }
      if (j <= sy) { timer = window.setTimeout(step, 0); return; }
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      // 法線另外一段
      timer = window.setTimeout(() => { if (!live) return; geo.computeVertexNormals(); setTerrain(geo); }, 0);
    };
    step();
    return () => { live = false; clearTimeout(timer); geo.dispose(); };
  }, [P, B, res, narrow]);

  // 疊印貼圖；海岸外透明。離島貼圖像素密度高，線寬與字級依密度換算成與本島一致
  // 手機用較小的本島貼圖：1536 寬（約 1536×2700）第一次上傳在 4 倍降速下要 0.25 秒；1024 寬在手機螢幕上看不出差別。
  // f 以實際像素密度換算，線寬在場景裡維持一樣粗。
  const { canvas, tex, f } = useMemo(() => {
    const px = narrow && res.texNarrow ? res.texNarrow : res.tex;
    const c = document.createElement("canvas");
    c.width = px; c.height = Math.max(8, Math.round((px * P.d) / P.w));
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    const f = (px / P.w) / (RES.main.tex / MAIN.w);
    return { canvas: c, tex: t, f };
  }, [P, res, narrow]);
  useEffect(() => {
    paintOverlay(canvas, B, { coast: P.polygons, ...overlay }, f);
    tex.needsUpdate = true;
  }, [canvas, tex, f, B, P, overlay]); // 貼圖上沒有文字，不必等字型載入後重畫
  useEffect(() => { if (terrain) onReady?.(); }, [terrain, onReady]);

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
      {terrain && <mesh geometry={terrain} rotation={[-Math.PI / 2, 0, 0]} position={[P.cx, 0, P.cz]} onClick={pick} receiveShadow>
        <meshStandardMaterial vertexColors map={tex} alphaTest={0.5} roughness={0.88} onBeforeCompile={onBeforeCompile} customProgramCacheKey={() => "clay-ink"} />
      </mesh>}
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
 * 一般事件是橘色圓頭；重大事件是紅色方頭，「重」字牌由螢幕層畫在圖釘上方（固定大小、會避讓）。
 * 圖釘太近時，螢幕層把它們併成數字泡泡，這裡就不畫（讀 hidden.current.hiddenPins）。
 */
function Marker({ id, hidden, pos, major, on, reduce, label, base = 1, onClick }: { id: string; hidden: React.MutableRefObject<OverlayReg>; pos: [number, number, number]; base?: number; major: boolean; on: boolean; reduce: React.RefObject<boolean>; label: string; onClick: () => void }) {
  const root = useRef<THREE.Group>(null);
  const g = useRef<THREE.Group>(null);
  const hop = useRef(1); // 選中時彈一下
  const [hover, setHover] = useState(false);
  useEffect(() => { if (on && !reduce.current) hop.current = 0; }, [on, reduce]);
  const goal = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    if (root.current) root.current.visible = on || !hidden.current.hiddenPins.has(id);
    if (!g.current) return;
    const s = base * (on ? 1.5 : hover ? 1.2 : 1);
    goal.set(s, s, s);
    g.current.scale.lerp(goal, 0.2);
    hop.current = Math.min(1, hop.current + dt / 0.6);
    g.current.position.y = Math.sin(Math.PI * hop.current) * 0.12;
  });
  return (
    <group ref={root} position={pos} onClick={(ev) => { if (ev.delta > 4 || !root.current?.visible) return; ev.stopPropagation(); onClick(); }} onPointerOver={(ev) => { if (!root.current?.visible) return; ev.stopPropagation(); setHover(true); document.body.style.cursor = "pointer"; }} onPointerOut={() => { setHover(false); document.body.style.cursor = ""; }}>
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

/** zoom：鏡頭距離上限；zoomFactor：以目前距離乘上倍率（點數字泡泡時用） */
export type Focus = { key: string; lat: number; lng: number; zoom?: number; zoomFactor?: number };
/** 會蓋住地圖的面板：對焦時避開，讓目標落在剩下的可視區中央 */
const OCCLUDERS = [".sheet", ".tl", ".topbar", ".np", ".key", ".gp"];
/**
 * 鏡頭：固定俯角，選中事件／場景時平滑移過去（目標放在卡片與時間軸以外的可視區中央）；
 * 縮放按鈕與回到全島；平移不超出範圍。
 */
function CameraRig({ focus, cmd, controls }: { focus: Focus | null; cmd: CameraCmd; controls: React.RefObject<OrbitControlsImpl | null> }) {
  const { camera, gl } = useThree();
  const goal = useRef<{ t: THREE.Vector3; p: THREE.Vector3 } | null>(null);
  /** 最近一次對焦的地面點；縮放時以它為中心（使用者自己拖曳後就清掉） */
  const anchor = useRef<THREE.Vector3 | null>(null);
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
  const measure = useCallback(() => {
    const rect = gl.domElement.getBoundingClientRect();
    const boxes: Box[] = [];
    for (const sel of OCCLUDERS) document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
      const r = el.getBoundingClientRect();
      boxes.push({ x0: r.left - rect.left, y0: r.top - rect.top, x1: r.right - rect.left, y1: r.bottom - rect.top });
    });
    const fov = ((camera as THREE.PerspectiveCamera).fov ?? 38) * (Math.PI / 180);
    return { rect, area: freeArea(rect.width, rect.height, boxes), perDist: (2 * Math.tan(fov / 2)) / Math.max(1, rect.height) };
  }, [camera, gl]);
  /** 地面上的點 -> 鏡頭目標：往右下偏移，讓這個點在畫面上落在可視區中央 */
  const aimAt = useCallback((pt: THREE.Vector3, d: number) => {
    const { rect, area, perDist } = measure();
    const ox = (area.x0 + area.x1) / 2 - rect.width / 2, oy = (area.y0 + area.y1) / 2 - rect.height / 2;
    const perPx = d * perDist; // 目標處每像素的場景長度
    // 想讓點出現在中心左方（ox<0），目標就往右（+x）；出現在上方（oy<0），目標往觀眾方向（+z，地面上要除以俯角的 sin）
    return pt.clone().add(new THREE.Vector3(-ox * perPx, 0, (-oy * perPx) / VIEW_DIR.y));
  }, [measure]);
  /** 全島：整個本島放進可視區（扣掉卡片、頂列、時間軸），並在正中間。回傳 [目標, 距離] */
  const homeView = useCallback((): [THREE.Vector3, number] => {
    const { rect, area, perDist } = measure();
    const fw = area.x1 - area.x0, fh = area.y1 - area.y0, cx = (area.x0 + area.x1) / 2, cy = (area.y0 + area.y1) / 2;
    const cam = new THREE.PerspectiveCamera(((camera as THREE.PerspectiveCamera).fov ?? 38), rect.width / rect.height, 0.1, 200);
    let d = 14;
    const t = new THREE.Vector3();
    const v = new THREE.Vector3();
    // 用真的透視投影量：本島外框投到螢幕上的範圍，縮放到可視區的 90%，並移到可視區正中間（反覆 6 次收斂）
    for (let i = 0; i < 6; i++) {
      cam.position.copy(t).addScaledVector(VIEW_DIR, d); cam.lookAt(t); cam.updateMatrixWorld(true); cam.updateProjectionMatrix();
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (const p of MAIN_OUTLINE) {
        v.copy(p).project(cam);
        const sx = (v.x + 1) / 2 * rect.width, sy = (1 - v.y) / 2 * rect.height;
        x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
      }
      const perPx = d * perDist;
      t.x -= (cx - (x0 + x1) / 2) * perPx;
      t.z -= ((cy - (y0 + y1) / 2) * perPx) / VIEW_DIR.y;
      d = THREE.MathUtils.clamp(d / Math.min((fw * 0.9) / (x1 - x0), (fh * 0.9) / (y1 - y0)), 2.2, 16);
    }
    return [t, d];
  }, [measure, camera]);
  useEffect(() => {
    if (!focus) return;
    const t = new THREE.Vector3(...latLngToScene(focus.lat, focus.lng));
    t.y = 0;
    anchor.current = t.clone();
    const d = focus.zoomFactor ? THREE.MathUtils.clamp(dist() * focus.zoomFactor, 2.2, 16) : Math.min(dist(), focus.zoom ?? 6.5);
    go(aimAt(t, d), d);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus, go, aimAt]);
  useEffect(() => {
    const c = controls.current;
    if (!c || cmd.n === 0) return;
    if (cmd.kind === "home") { anchor.current = null; const [t, d] = homeView(); go(t, d); }
    else {
      const d = THREE.MathUtils.clamp(dist() * (cmd.kind === "in" ? 0.65 : 1.5), 2.2, 16);
      // 有對焦點就以它為中心縮放（它在畫面上留在卡片與按鈕以外的可視區中央），否則以畫面中心
      go(anchor.current ? aimAt(anchor.current, d) : c.target.clone(), d);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cmd, go]);
  // 第一個畫面：沒有指定事件（沒有 ?e=）就直接把全島放在可視區正中間（不播動畫）
  useEffect(() => {
    const c = controls.current;
    if (!c || focus) return;
    const [t, d] = homeView();
    c.target.copy(t); c.object.position.copy(t).addScaledVector(VIEW_DIR, d); c.update();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    const c = controls.current;
    if (!c) return;
    const clear = () => { anchor.current = null; };
    c.addEventListener("start", clear);
    return () => c.removeEventListener("start", clear);
  }, [controls]);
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
    const stop = warmShaders(gl, scene, camera, scene, () => { if (live) { clearTimeout(t); onDone(); } });
    return () => { live = false; clearTimeout(t); stop(); };
  }, [go, gl, scene, camera, onDone]);
  return null;
}

/**
 * 先把 root 底下物件的著色器編好，再呼叫 done。回傳取消函式。
 * 有 KHR_parallel_shader_compile 就用 compileAsync（不卡主執行緒）。
 * 沒有的話（軟體繪圖、部分舊手機），第一次用到程式時才同步等連結，全部擠在第一幀會卡住 0.2 秒以上（4 倍降速）：
 * 改成每個材質挑一個代表物件，一個短任務只編一兩個（整個場景一起編，第一個程式會等全部編完），getUniforms 會等連結完成。
 */
function warmShaders(gl: THREE.WebGLRenderer, root: THREE.Object3D, camera: THREE.Camera, scene: THREE.Scene, done: () => void) {
  let live = true, timer = 0;
  if (gl.extensions.has("KHR_parallel_shader_compile")) {
    gl.compileAsync(root, camera, scene).catch(() => {}).then(() => { if (live) done(); });
    return () => { live = false; };
  }
  const seen = new Set<THREE.Material>();
  const list: THREE.Object3D[] = [];
  root.traverse((o) => {
    const m = (o as THREE.Mesh).material;
    const ms = Array.isArray(m) ? m : m ? [m] : [];
    if (ms.some((x) => !seen.has(x))) { ms.forEach((x) => seen.add(x)); list.push(o); }
  });
  let i = 0;
  const next = () => {
    if (!live) return;
    const t0 = performance.now();
    while (i < list.length && performance.now() - t0 < 8) {
      for (const m of gl.compile(list[i++], camera, scene)) {
        (gl.properties.get(m) as { currentProgram?: { getUniforms: () => unknown } }).currentProgram?.getUniforms();
      }
    }
    if (i < list.length) timer = window.setTimeout(next, 0);
    else done();
  };
  timer = window.setTimeout(next, 0);
  return () => { live = false; clearTimeout(timer); };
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
  activeTribeIds?: ReadonlySet<string>;
  onSelectTribe: (id: string) => void;
  /** 遷徙路線（空陣列 = 不畫，也不建幾何） */
  routes: RouteSeg[];
  selectedRouteId: string | null;
  onPickRoute: (seg: RouteSeg) => void;
  onPickArea: (lat: number, lng: number) => void;
  layerOpacity: number;
  dioramas: Diorama[];
  selectedDiorama: DioramaKind | null;
  pulse: { id: DioramaKind | null; n: number };
  onPickDiorama: (id: DioramaKind) => void;
}

/** 黏土場景在螢幕上佔的半徑（場景單位），標籤要讓開 */
const BLOCK_R: Partial<Record<DioramaKind, number>> = { "koxinga-fleet": 0.34, "amis-village": 0.26, "railway": 0.28, "freeway": 0.3 };

export default function Taiwan(props: TaiwanProps) {
  const { focus, cmd, onIsland, territories, groups, selectedTerritoryId, selectedGroupId, layerOpacity, selectedId, eraId, showEvents, hiddenEventIds, dioramas } = props;
  // 點數字泡泡時鏡頭放大；外層的 focus 改變時照外層的
  const [camFocus, setCamFocus] = useState<Focus | null>(focus);
  useEffect(() => setCamFocus(focus), [focus]);

  // 要畫的事件圖釘（3D 圖釘與螢幕層共用同一份）
  const pinEvents = useMemo(() => (showEvents ? events.filter((e) => (eraId === null || inEraScope(e, eraId)) && !hiddenEventIds.includes(e.id)) : []), [showEvents, eraId, hiddenEventIds]);

  // 螢幕層：勢力、族群、舊地名、離島名稱、「重」字牌
  const reg = useRef<OverlayReg>(newOverlayReg());
  const items = useMemo<OverlayItem[]>(() => {
    const out: OverlayItem[] = [];
    const at = (lat: number, lng: number, lift: number): [number, number, number] => { const [x, y, z] = latLngToScene(lat, lng); return [x, y + lift, z]; };
    for (const n of ISLAND_NAMES) out.push({ key: `i:${n.zh}`, kind: "island", pos: at(n.lat, n.lng, 0.04), title: n.zh, sub: n.en, on: false, prio: 2 });
    for (const t of territories) {
      out.push({ key: `t:${t.id}`, kind: "territory", pos: at(t.center[1], t.center[0], 0.1), title: placeName(t.name), color: t.color, on: t.id === selectedTerritoryId, prio: 3 });
      for (const p of t.places ?? []) out.push({ key: `p:${t.id}:${p.name}`, kind: "place", pos: at(p.lat, p.lng, 0.02), title: p.name, sub: p.name_local, color: t.color, on: false, prio: 4, maxDist: 9 });
    }
    for (const g of groups) {
      const [lng, lat] = labelPoint(g.traditional_territory);
      out.push({ key: `g:${g.id}`, kind: "group", pos: at(lat, lng, 0.08), title: g.name, sub: g.name_native, color: g.territory_color, on: g.id === selectedGroupId, prio: 5 });
    }
    for (const e of pinEvents) if (e.severity === "major") out.push({ key: `s:${e.id}`, kind: "seal", pos: at(e.lat, e.lng, 0), title: "重", on: e.id === selectedId, prio: 1, pinId: e.id });
    return out;
  }, [territories, groups, selectedTerritoryId, selectedGroupId, pinEvents, selectedId]);
  useEffect(() => {
    const R = reg.current;
    R.items = items;
    R.pins = pinEvents.map((e) => ({ id: e.id, pos: latLngToScene(e.lat, e.lng), lat: e.lat, lng: e.lng, major: e.severity === "major", on: e.id === selectedId, title: e.title, year: e.year_label }));
    R.blockers = dioramas.map((d) => ({ pos: latLngToScene(d.lat, d.lng), r: BLOCK_R[d.id] ?? 0.22 }));
    R.dirty = true;
  }, [items, pinEvents, selectedId, dioramas]);
  const onCluster = useCallback((c: ClusterHit) => setCamFocus({ key: `cluster:${Date.now()}`, lat: c.lat, lng: c.lng, zoomFactor: 0.5 }), []);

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
    <>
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
        <Island {...props} mode={mode} narrow={narrow} pinEvents={pinEvents} reg={reg} onReady={onReady} overlay={overlay} />
        <FirstFrame live={live} onFrame={onFrame} />
        <Warmup go={loaded} onDone={onWarm} />
        <CameraRig focus={camFocus} cmd={cmd} controls={controls} />
        <OverlayProjector reg={reg} />
        <MapControls ref={controls} makeDefault target={HOME_TARGET} enableRotate={false} enableDamping dampingFactor={0.12} screenSpacePanning={false} zoomToCursor minDistance={2.2} maxDistance={16} zoomSpeed={0.9} />
      </Canvas>
    </CanvasBoundary>
    <MapOverlayDom reg={reg} items={live ? items : NO_ITEMS} onZoom={onCluster} onPick={props.onSelect} />
    </>
  );
}
const NO_ITEMS: OverlayItem[] = [];
