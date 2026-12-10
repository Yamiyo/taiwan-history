"use client";
// Q 版公仔：大頭（頭約佔身高一半）、動漫風大眼睛（臉部貼圖）、一撮撮的瀏海、PVC 光澤、透明圓底座。
// 全部由基本形體程式生成；比例參考常見的 Q 版收藏公仔，但角色與造型都是本站原創的歷史人物示意。
// 單位：s=1 時約 0.26 場景單位高（不含帽子）。
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { inkable, pvc, type Finish } from "./clayMaterials";
import type { FigureId } from "@/lib/figures";

type V3 = [number, number, number];

/* ---------- 幾何（全部共用） ---------- */
const R = 0.075;          // 頭的半徑
const HEAD_Y = 0.18;      // 頭的中心高度
const G = {
  sphere: new THREE.SphereGeometry(1, 32, 24),
  caps: new THREE.CapsuleGeometry(0.5, 1, 8, 20), // 半徑 0.5、總高 2
  rbox: new RoundedBoxGeometry(1, 1, 1, 4, 0.25),
  cyl: new THREE.CylinderGeometry(1, 1, 1, 28),
  robe: new THREE.CylinderGeometry(0.62, 1, 1, 28), // 上窄下寬：長袍、裙子
  cone: new THREE.ConeGeometry(1, 1, 28),
  torus: new THREE.TorusGeometry(1, 0.2, 12, 40),
  ring: new THREE.TorusGeometry(1, 0.06, 8, 40),
  // 臉部貼圖貼在頭前方的一塊球面上（phi 以 +z 為中心，theta 從額頭到下巴）
  face: new THREE.SphereGeometry(1, 40, 24, Math.PI / 2 - 0.95, 1.9, 0.98, 1.36),
  // 頭髮：頂蓋（到額頭）＋後腦（往下包到後頸）
  hairTop: new THREE.SphereGeometry(1, 36, 16, 0, Math.PI * 2, 0, 1.25),
  hairBack: new THREE.SphereGeometry(1, 36, 16, Math.PI * 1.5 - 1.75, 3.5, 1.1, 1.3),
  disc: new THREE.CylinderGeometry(1, 1, 1, 40),
  dome: new THREE.SphereGeometry(1, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2), // 上半球：頭盔、安全帽
};
/** 小部件（手、瀏海、絨球、鈕扣…）用低面數版本：畫面上只有幾個像素，不需要那麼圓，三角形數量少很多 */
const LO: Partial<Record<keyof typeof G, THREE.BufferGeometry>> = {
  sphere: new THREE.SphereGeometry(1, 14, 10),
  caps: new THREE.CapsuleGeometry(0.5, 1, 3, 10),
  cyl: new THREE.CylinderGeometry(1, 1, 1, 12),
  cone: new THREE.ConeGeometry(1, 1, 12),
  rbox: new RoundedBoxGeometry(1, 1, 1, 2, 0.25),
};
const SMALL = 0.03;

type PartProps = { c: string; f?: Finish; p?: V3; s: number | V3; r?: V3; g: keyof typeof G };
function P({ c, f = "cloth", p, s, r, g }: PartProps) {
  const big = typeof s === "number" ? s : Math.max(s[0], s[1], s[2]);
  const geo = big < SMALL ? LO[g] ?? G[g] : G[g];
  return <mesh geometry={geo} material={pvc(c, f)} position={p} scale={s} rotation={r} castShadow />;
}

/* ---------- 臉部貼圖 ---------- */
type Eyes = "round" | "happy" | "sharp" | "calm";
type Mouth = "smile" | "open" | "flat" | "grin";
type Face = { iris: string; eyes?: Eyes; mouth?: Mouth; brows?: "soft" | "sharp" | "worried"; blush?: boolean; lashes?: boolean; stache?: "none" | "small" | "curl" | "full"; beard?: boolean; browColor?: string };

const faceCache = new Map<string, THREE.CanvasTexture>();
function faceTexture(f: Face): THREE.CanvasTexture {
  const key = JSON.stringify(f);
  const hit = faceCache.get(key);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const x = c.getContext("2d", { willReadFrequently: true })!; // CPU 畫布：小貼圖走 GPU 光柵，上傳到 WebGL 時主執行緒要同步等 GPU
  x.clearRect(0, 0, 256, 256);
  const ink = "#2a1f1f", brow = f.browColor ?? "#3a2a24";
  const eye = (cx: number, side: -1 | 1) => {
    const cy = 128;
    if (f.eyes === "happy") { // ^ ^ 笑眼
      x.strokeStyle = ink; x.lineWidth = 7; x.lineCap = "round";
      x.beginPath(); x.arc(cx, cy + 8, 17, Math.PI * 1.15, Math.PI * 1.85); x.stroke();
      return;
    }
    const rx = 19, ry = f.eyes === "calm" ? 20 : 27;
    // 虹膜：上深下淺的漸層
    const g = x.createLinearGradient(0, cy - ry, 0, cy + ry);
    g.addColorStop(0, "#140f12"); g.addColorStop(0.45, f.iris); g.addColorStop(1, lighten(f.iris, 0.45));
    x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); x.fill();
    // 瞳孔與亮點
    x.fillStyle = "#120c0e"; x.beginPath(); x.ellipse(cx, cy + 2, 8, 12, 0, 0, Math.PI * 2); x.fill();
    x.fillStyle = "#ffffff";
    x.beginPath(); x.ellipse(cx - 7, cy - 11, 7, 8, 0, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.arc(cx + 7, cy + 12, 3.2, 0, Math.PI * 2); x.fill();
    // 上眼線（sharp：外眼角上挑；calm：半垂眼瞼）
    x.strokeStyle = ink; x.lineCap = "round"; x.lineWidth = 6.5;
    x.beginPath();
    if (f.eyes === "sharp") { x.moveTo(cx - 24 * side, cy - ry + 10); x.quadraticCurveTo(cx, cy - ry - 6, cx + 24 * side, cy - ry - 4); }
    else if (f.eyes === "calm") { x.moveTo(cx - 23, cy - 6); x.quadraticCurveTo(cx, cy - 18, cx + 23, cy - 6); }
    else { x.moveTo(cx - 23, cy - ry + 8); x.quadraticCurveTo(cx, cy - ry - 8, cx + 23, cy - ry + 8); }
    x.stroke();
    if (f.lashes) { x.lineWidth = 4; x.beginPath(); x.moveTo(cx + 21 * side, cy - ry + 6); x.lineTo(cx + 29 * side, cy - ry); x.stroke(); }
    if (f.eyes === "calm") { // 半垂眼瞼：上半部塗成膚色以外的透明 → 直接用眼線下緣遮
      x.globalCompositeOperation = "destination-out"; x.beginPath(); x.ellipse(cx, cy - 22, 26, 14, 0, 0, Math.PI * 2); x.fill(); x.globalCompositeOperation = "source-over";
      x.beginPath(); x.moveTo(cx - 23, cy - 6); x.quadraticCurveTo(cx, cy - 16, cx + 23, cy - 6); x.stroke();
    }
    // 下眼線
    x.lineWidth = 2.5; x.beginPath(); x.moveTo(cx - 10, cy + ry + 1); x.lineTo(cx + 10, cy + ry + 1); x.stroke();
  };
  eye(84, -1); eye(172, 1);
  // 眉毛
  x.strokeStyle = brow; x.lineCap = "round"; x.lineWidth = 6;
  for (const [cx, side] of [[84, -1], [172, 1]] as const) {
    x.beginPath();
    if (f.brows === "sharp") { x.moveTo(cx - 18 * side, 80); x.lineTo(cx + 16 * side, 90); }
    else if (f.brows === "worried") { x.moveTo(cx - 16 * side, 90); x.lineTo(cx + 16 * side, 82); }
    else { x.moveTo(cx - 17, 86); x.quadraticCurveTo(cx, 78, cx + 17, 86); }
    x.stroke();
  }
  // 腮紅
  if (f.blush !== false) {
    x.fillStyle = "rgba(244,128,122,0.38)";
    for (const cx of [50, 206]) { x.beginPath(); x.ellipse(cx, 170, 20, 10, 0, 0, Math.PI * 2); x.fill(); }
  }
  // 鬍子
  x.fillStyle = f.browColor ?? "#3a2a24";
  if (f.stache && f.stache !== "none") {
    x.beginPath();
    if (f.stache === "curl") { x.ellipse(116, 178, 14, 5, -0.25, 0, Math.PI * 2); x.ellipse(140, 178, 14, 5, 0.25, 0, Math.PI * 2); }
    else if (f.stache === "full") { x.ellipse(116, 180, 16, 6, -0.15, 0, Math.PI * 2); x.ellipse(140, 180, 16, 6, 0.15, 0, Math.PI * 2); }
    else { x.ellipse(128, 179, 15, 4, 0, 0, Math.PI * 2); }
    x.fill();
  }
  if (f.beard) { x.beginPath(); x.ellipse(128, 214, 9, 13, 0, 0, Math.PI * 2); x.fill(); }
  // 嘴巴
  x.strokeStyle = "#6b2a2a"; x.fillStyle = "#b8474a"; x.lineWidth = 4; x.lineCap = "round";
  const my = f.stache && f.stache !== "none" ? 196 : 190;
  x.beginPath();
  if (f.mouth === "open") { x.moveTo(116, my - 4); x.quadraticCurveTo(128, my + 14, 140, my - 4); x.closePath(); x.fill(); }
  else if (f.mouth === "grin") { x.moveTo(112, my - 4); x.quadraticCurveTo(128, my + 12, 144, my - 4); x.stroke(); }
  else if (f.mouth === "flat") { x.moveTo(120, my); x.lineTo(136, my); x.stroke(); }
  else { x.moveTo(118, my - 3); x.quadraticCurveTo(128, my + 5, 138, my - 3); x.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  faceCache.set(key, t);
  return t;
}
function lighten(hex: string, k: number) { return "#" + new THREE.Color(hex).lerp(new THREE.Color("#ffffff"), k).getHexString(); }

/** 小圓章上的字（例：勇） */
const badgeCache = new Map<string, THREE.CanvasTexture>();
function badgeTexture(text: string, bg: string, fg: string) {
  const key = text + bg + fg;
  const hit = badgeCache.get(key);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d", { willReadFrequently: true })!; // CPU 畫布：小貼圖走 GPU 光柵，上傳到 WebGL 時主執行緒要同步等 GPU
  x.fillStyle = bg; x.beginPath(); x.arc(64, 64, 62, 0, Math.PI * 2); x.fill();
  x.strokeStyle = fg; x.lineWidth = 6; x.beginPath(); x.arc(64, 64, 52, 0, Math.PI * 2); x.stroke();
  x.fillStyle = fg; x.font = 'bold 70px "Noto Serif TC", serif'; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, 64, 68);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  badgeCache.set(key, t);
  return t;
}

/* ---------- 頭 ---------- */
type HairStyle = "short" | "wavy" | "long" | "bun" | "queue" | "tonsure" | "neat";
/** helmet：戴全罩式頭盔時不畫瀏海（瀏海會從頭盔前方穿出來） */
function Head({ skin, hair, hairC, face, helmet = false }: { skin: string; hair: HairStyle; hairC: string; face: Face; helmet?: boolean }) {
  const faceMat = useMemo(() => inkable(`face:${JSON.stringify(face)}`, () => new THREE.MeshStandardMaterial({ map: faceTexture(face), transparent: true, roughness: 0.4, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })), [face]);
  const bangs = helmet || hair === "queue" || hair === "tonsure" ? 0 : hair === "neat" ? 4 : 5;
  return (
    <group position={[0, HEAD_Y, 0]}>
      <P g="sphere" c={skin} f="skin" s={[R, R * 0.97, R]} />
      <mesh geometry={G.face} material={faceMat} scale={[R * 1.004, R * 0.974, R * 1.004]} renderOrder={2} />
      {/* 耳朵 */}
      <P g="sphere" c={skin} f="skin" p={[-R * 0.98, -R * 0.08, 0]} s={[R * 0.14, R * 0.2, R * 0.12]} />
      <P g="sphere" c={skin} f="skin" p={[R * 0.98, -R * 0.08, 0]} s={[R * 0.14, R * 0.2, R * 0.12]} />
      {/* 頭髮 */}
      {hair === "queue" ? (
        // 清代辮子：前額剃光，只留後腦的頭髮與一條長辮
        <>
          <mesh geometry={G.hairBack} material={pvc(hairC, "hair")} scale={R * 1.05} />
          <P g="sphere" c={hairC} f="hair" p={[0, R * 0.55, -R * 0.35]} s={[R * 0.78, R * 0.42, R * 0.7]} />
          {[0, 1, 2, 3, 4].map((i) => <P key={i} g="sphere" c={hairC} f="hair" p={[0, -R * 0.75 - i * R * 0.22, -R * 0.92 - i * R * 0.03]} s={R * (0.19 - i * 0.012)} />)}
          <P g="sphere" c="#b8322c" f="gloss" p={[0, -R * 1.9, -R * 1.06]} s={R * 0.11} />
        </>
      ) : hair === "tonsure" ? (
        // 修士的剃髮：頭頂留空，周圍一圈頭髮
        <>
          <mesh geometry={G.hairBack} material={pvc(hairC, "hair")} scale={R * 1.05} />
          <mesh geometry={G.torus} material={pvc(hairC, "hair")} position={[0, R * 0.42, -R * 0.05]} rotation={[Math.PI / 2, 0, 0]} scale={[R * 0.9, R * 0.9, R * 0.9]} />
        </>
      ) : (
        <>
          <mesh geometry={G.hairTop} material={pvc(hairC, "hair")} scale={R * 1.07} />
          <mesh geometry={G.hairBack} material={pvc(hairC, "hair")} scale={R * 1.06} />
          {/* 瀏海：一撮一撮往下垂，停在眉毛上方 */}
          {Array.from({ length: bangs }, (_, i) => {
            const a = (i - (bangs - 1) / 2) * 0.34;
            return <P key={i} g="sphere" c={hairC} f="hair" p={[Math.sin(a) * R * 0.82, R * 0.6, Math.cos(a) * R * 0.78]} r={[0.45, a, -a * 0.5]} s={[R * 0.3, R * 0.36, R * 0.18]} />;
          })}
          {hair === "wavy" && <>
            <P g="sphere" c={hairC} f="hair" p={[-R * 0.88, -R * 0.38, -R * 0.12]} s={[R * 0.22, R * 0.46, R * 0.34]} />
            <P g="sphere" c={hairC} f="hair" p={[R * 0.88, -R * 0.38, -R * 0.12]} s={[R * 0.22, R * 0.46, R * 0.34]} />
          </>}
          {hair === "long" && <P g="sphere" c={hairC} f="hair" p={[0, -R * 0.7, -R * 0.62]} s={[R * 0.95, R * 1.0, R * 0.5]} />}
          {hair === "bun" && <P g="sphere" c={hairC} f="hair" p={[0, R * 1.02, -R * 0.15]} s={R * 0.32} />}
        </>
      )}
    </group>
  );
}

/* ---------- 帽子與頭飾（以頭中心為原點） ---------- */
type Hat = "koxinga" | "iron" | "dutch" | "morion" | "qing" | "official" | "railcap" | "studentcap" | "hardhat" | "beret" | "amis-feather" | "amis-pompom" | "none";
function HatMesh({ hat }: { hat: Hat }) {
  const y = HEAD_Y;
  switch (hat) {
    case "koxinga": return (
      // 明式將盔：較高的盔頂、兩側護耳、額前金色護額，頂端長纓上掛一團紅纓
      <group position={[0, y, 0]}>
        <P g="dome" c="#c9a24a" f="metal" p={[0, R * 0.22, 0]} s={[R * 1.08, R * 1.18, R * 1.08]} />
        <mesh geometry={G.torus} material={pvc("#8e2a2a", "cloth")} position={[0, R * 0.24, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[R * 1.07, R * 1.07, R * 0.45]} castShadow />
        <P g="rbox" c="#e2b54c" f="metal" p={[0, R * 0.36, R * 1.0]} r={[-0.25, 0, 0]} s={[R * 0.5, R * 0.34, R * 0.1]} />
        <P g="rbox" c="#a8842e" f="metal" p={[-R * 0.98, -R * 0.12, R * 0.05]} r={[0, 0, 0.12]} s={[R * 0.16, R * 0.7, R * 0.6]} />
        <P g="rbox" c="#a8842e" f="metal" p={[R * 0.98, -R * 0.12, R * 0.05]} r={[0, 0, -0.12]} s={[R * 0.16, R * 0.7, R * 0.6]} />
        <P g="cyl" c="#c9a24a" f="metal" p={[0, R * 1.62, 0]} s={[R * 0.06, R * 0.5, R * 0.06]} />
        {[[0, 0], [0.12, 0.1], [-0.12, 0.1], [0, -0.12]].map(([dx, dz], i) => <P key={i} g="sphere" c="#d23b33" f="cloth" p={[R * dx, R * 1.55 - Math.abs(dx) * R, R * dz]} s={R * 0.2} />)}
        <P g="sphere" c="#e2b54c" f="metal" p={[0, R * 1.9, 0]} s={R * 0.1} />
        <P g="rbox" c="#8a6a2e" f="metal" p={[0, -R * 0.2, -R * 0.88]} r={[0.3, 0, 0]} s={[R * 1.5, R * 0.7, R * 0.12]} />
      </group>
    );
    case "iron": return (
      <group position={[0, y, 0]}>
        <P g="dome" c="#5a606a" f="metal" p={[0, R * 0.22, 0]} s={[R * 1.12, R * 0.94, R * 1.12]} />
        <P g="cone" c="#5a606a" f="metal" p={[0, R * 1.22, 0]} s={[R * 0.1, R * 0.36, R * 0.1]} />
        <P g="cone" c="#c8322c" f="cloth" p={[0, R * 1.22, 0]} r={[Math.PI, 0, 0]} s={[R * 0.22, R * 0.3, R * 0.22]} />
      </group>
    );
    case "dutch": return (
      <group position={[0, y + R * 0.66, 0]} rotation={[0, 0, 0.08]}>
        <P g="cyl" c="#6a5744" p={[0, 0, 0]} s={[R * 1.36, R * 0.08, R * 1.36]} />
        <P g="cyl" c="#6a5744" p={[0, R * 0.32, 0]} s={[R * 0.92, R * 0.6, R * 0.92]} />
        <P g="cyl" c="#c9a24a" f="gloss" p={[0, R * 0.08, 0]} s={[R * 0.95, R * 0.1, R * 0.95]} />
        <P g="sphere" c="#fbf6ea" p={[R * 0.75, R * 0.5, -R * 0.4]} r={[0.3, 0, -0.6]} s={[R * 0.18, R * 0.62, R * 0.1]} />
      </group>
    );
    case "morion": return (
      <group position={[0, y, 0]}>
        <P g="dome" c="#c9ccd2" f="metal" p={[0, R * 0.26, 0]} s={[R * 1.1, R * 0.92, R * 1.12]} />
        <P g="rbox" c="#b7bbc2" f="metal" p={[0, R * 1.05, 0]} s={[R * 0.1, R * 0.45, R * 1.4]} />
        <P g="sphere" c="#c9ccd2" f="metal" p={[0, R * 0.28, R * 1.05]} r={[-0.55, 0, 0]} s={[R * 0.9, R * 0.14, R * 0.42]} />
        <P g="sphere" c="#c9ccd2" f="metal" p={[0, R * 0.28, -R * 1.05]} r={[0.55, 0, 0]} s={[R * 0.9, R * 0.14, R * 0.42]} />
      </group>
    );
    case "qing": case "official": return (
      <group position={[0, y + R * 0.6, 0]}>
        <P g="cone" c={hat === "official" ? "#3a3550" : "#e2c27a"} p={[0, R * 0.3, 0]} s={[R * 1.35, R * 0.62, R * 1.35]} />
        <P g="cone" c="#c4372f" p={[0, R * 0.42, 0]} s={[R * 1.05, R * 0.66, R * 1.05]} />
        <P g="sphere" c={hat === "official" ? "#2f7fbf" : "#c4372f"} f="gloss" p={[0, R * 0.72, 0]} s={R * 0.16} />
        {hat === "official" && <P g="sphere" c="#2f8a6a" f="gloss" p={[0, R * 0.35, -R * 1.2]} r={[1.1, 0, 0]} s={[R * 0.16, R * 0.75, R * 0.08]} />}
      </group>
    );
    case "railcap": case "studentcap": {
      const c = hat === "railcap" ? "#1f2b4a" : "#a8956a";
      return (
        <group position={[0, y + R * 0.78, 0]} rotation={[-0.08, 0, 0]}>
          <P g="cyl" c={c} p={[0, R * 0.05, 0]} s={[R * 1.0, R * 0.52, R * 1.0]} />
          <P g="cyl" c={c} p={[0, R * 0.3, -R * 0.05]} s={[R * 1.14, R * 0.14, R * 1.17]} />
          <P g="cyl" c={hat === "railcap" ? "#c9a24a" : "#2a2a2e"} f="gloss" p={[0, -R * 0.12, 0]} s={[R * 1.0, R * 0.1, R * 1.0]} />
          <P g="rbox" c="#141418" f="gloss" p={[0, -R * 0.16, R * 0.95]} r={[0.28, 0, 0]} s={[R * 1.1, R * 0.06, R * 0.6]} />
          <P g="sphere" c="#e2b54c" f="metal" p={[0, R * 0.05, R * 0.98]} s={R * 0.14} />
        </group>
      );
    }
    case "hardhat": return (
      <group position={[0, y, 0]}>
        <P g="dome" c="#f2c230" f="gloss" p={[0, R * 0.2, 0]} s={[R * 1.14, R * 1.0, R * 1.16]} />
        <P g="cyl" c="#f2c230" f="gloss" p={[0, R * 0.16, R * 0.1]} s={[R * 1.32, R * 0.06, R * 1.38]} />
        <P g="rbox" c="#e0ac1c" f="gloss" p={[0, R * 1.06, 0]} s={[R * 0.22, R * 0.14, R * 1.5]} />
      </group>
    );
    case "beret": return <P g="sphere" c="#b8322c" p={[R * 0.12, y + R * 0.92, -R * 0.08]} r={[0, 0, -0.18]} s={[R * 1.12, R * 0.36, R * 1.12]} />;
    case "amis-feather": return (
      <group position={[0, y, 0]}>
        <mesh geometry={G.cyl} material={pvc("#c8323c")} position={[0, R * 0.45, 0]} scale={[R * 1.05, R * 0.2, R * 1.05]} castShadow />
        {[-0.45, 0, 0.45].map((a) => <P key={a} g="sphere" c="#fbf6ea" p={[Math.sin(a) * R * 0.5, R * 1.15, -R * 0.55]} r={[-0.2, 0, -a * 0.6]} s={[R * 0.14, R * 0.7, R * 0.07]} />)}
      </group>
    );
    case "amis-pompom": return (
      <group position={[0, y, 0]}>
        <mesh geometry={G.cyl} material={pvc("#2a2a30")} position={[0, R * 0.45, 0]} scale={[R * 1.04, R * 0.16, R * 1.04]} castShadow />
        {["#e8433a", "#f2c230", "#3aa36a", "#e86aa8", "#f2c230", "#e8433a", "#3aa36a"].map((c, i) => {
          const a = (i - 3) * 0.38;
          return <P key={i} g="sphere" c={c} f="cloth" p={[Math.sin(a) * R * 1.0, R * 0.62, Math.cos(a) * R * 0.95]} s={R * 0.17} />;
        })}
      </group>
    );
    default: return null;
  }
}

/* ---------- 手持物（在手的位置，方向已校正回身體座標） ---------- */
type Hold = "spear" | "halberd" | "musket" | "sword" | "astrolabe" | "ledger" | "cross" | "lantern" | "blueprint" | "shield" | "none";
function HoldMesh({ hold }: { hold: Hold }) {
  switch (hold) {
    case "spear": case "halberd": return (
      <group>
        <P g="cyl" c="#8a6a45" p={[0, 0.085, 0]} s={[0.0045, 0.3, 0.0045]} />
        <P g="cone" c="#c9ccd2" f="metal" p={[0, 0.25, 0]} s={[0.009, 0.03, 0.009]} />
        {hold === "spear" ? <P g="sphere" c="#c8322c" p={[0, 0.225, 0]} s={[0.012, 0.01, 0.012]} />
          : <P g="rbox" c="#c9ccd2" f="metal" p={[0.016, 0.215, 0]} s={[0.026, 0.03, 0.004]} />}
      </group>
    );
    case "musket": return (
      <group rotation={[0, 0, -0.5]}>
        <P g="cyl" c="#3a3d44" f="metal" p={[0, 0.07, 0]} s={[0.004, 0.16, 0.004]} />
        <P g="rbox" c="#6b4a2e" p={[0, -0.02, 0]} s={[0.012, 0.07, 0.01]} />
      </group>
    );
    case "sword": return (
      <group rotation={[0, 0, -0.3]}>
        <P g="rbox" c="#dfe3e8" f="metal" p={[0, 0.06, 0]} s={[0.008, 0.1, 0.003]} />
        <P g="rbox" c="#c9a24a" f="metal" p={[0, 0.008, 0]} s={[0.03, 0.006, 0.008]} />
        <P g="cyl" c="#5a2a22" p={[0, -0.008, 0]} s={[0.004, 0.022, 0.004]} />
      </group>
    );
    case "astrolabe": return (
      <group position={[0, 0.004, 0.012]}>
        <mesh geometry={G.ring} material={pvc("#c99a3e", "metal")} scale={0.026} castShadow />
        <P g="rbox" c="#c99a3e" f="metal" s={[0.05, 0.003, 0.003]} r={[0, 0, 0.7]} />
        <P g="sphere" c="#c99a3e" f="metal" p={[0, 0.03, 0]} s={0.005} />
      </group>
    );
    case "ledger": return <P g="rbox" c="#7a3a2a" p={[0, 0.004, 0.014]} r={[0.2, 0, 0]} s={[0.04, 0.05, 0.012]} />;
    case "cross": return (
      <group position={[0, 0.02, 0.01]}>
        <P g="rbox" c="#7a5434" s={[0.007, 0.06, 0.006]} />
        <P g="rbox" c="#7a5434" p={[0, 0.012, 0]} s={[0.032, 0.007, 0.006]} />
      </group>
    );
    case "lantern": return (
      <group position={[0, -0.025, 0]}>
        <P g="cyl" c="#3a3d44" f="metal" p={[0, 0.02, 0]} s={[0.002, 0.03, 0.002]} />
        <P g="cyl" c="#c8322c" f="gloss" s={[0.014, 0.028, 0.014]} />
        <P g="cyl" c="#fff2b8" f="gloss" p={[0, -0.006, 0]} s={[0.0145, 0.01, 0.0145]} />
      </group>
    );
    case "blueprint": return <P g="cyl" c="#3f78c8" p={[0, 0.0, 0.012]} r={[0, 0, Math.PI / 2]} s={[0.008, 0.07, 0.008]} />;
    case "shield": return (
      <group position={[0, 0, 0.014]} rotation={[Math.PI / 2, 0, 0]}>
        <P g="disc" c="#c9a86a" s={[0.045, 0.008, 0.045]} />
        <mesh geometry={G.ring} material={pvc("#8a6a3a")} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.005, 0]} scale={0.03} />
        <P g="sphere" c="#b8322c" p={[0, 0.006, 0]} s={[0.012, 0.006, 0.012]} />
      </group>
    );
    default: return null;
  }
}

/* ---------- 手臂姿勢（肩膀旋轉 [x, y, z]） ---------- */
type Pose = "down" | "wave" | "point" | "hold" | "front" | "spread" | "shield" | "hip";
const POSE: Record<Pose, V3> = {
  down: [0, 0, 0.18], wave: [0, 0, 2.55], point: [-1.45, 0, 0.12], hold: [-0.55, 0, 0.22],
  front: [-0.95, 0, 0.32], spread: [0, 0, 1.25], shield: [-0.8, 0, 0.35], hip: [0, 0, 0.55],
};
function Arm({ side, pose, c, skin, hold = "none", wave }: { side: -1 | 1; pose: Pose; c: string; skin: string; hold?: Hold; wave?: boolean }) {
  const g = useRef<THREE.Group>(null);
  const seed = useMemo(() => Math.random() * 10, []);
  const rot = POSE[pose];
  const r: V3 = [rot[0], rot[1] * side, rot[2] * side];
  // 手持物要維持在身體座標的方向（槍、旗桿保持直立），所以乘上肩膀旋轉的反向
  const inv = useMemo(() => new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)).invert().toArray() as [number, number, number, number], [r[0], r[1], r[2]]); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame(({ clock }) => {
    if (wave && g.current) g.current.rotation.z = (2.55 + Math.sin(clock.elapsedTime * 6 + seed) * 0.3) * side;
  });
  return (
    <group ref={g} position={[0.043 * side, 0.104, 0]} rotation={r}>
      <P g="caps" c={c} p={[0, -0.02, 0]} s={[0.022, 0.016, 0.022]} />
      <P g="sphere" c={skin} f="skin" p={[0, -0.044, 0]} s={0.0135} />
      {hold !== "none" && <group position={[0, -0.044, 0]} quaternion={inv}><HoldMesh hold={hold} /></group>}
    </group>
  );
}

/* ---------- 服裝配件（以腳底為原點） ---------- */
type Extra = "armor" | "cape" | "iron-vest" | "ruff" | "orange-sash" | "breastplate" | "friar-cape" | "alofo" | "amis-trim" | "leg-wraps" | "yong" | "mandarin" | "beads" | "buttons" | "towel" | "satchel" | "belt";
function ExtraMesh({ e, top }: { e: Extra; top: string }) {
  switch (e) {
    case "armor": return (<>
      <P g="rbox" c="#c9a24a" f="metal" p={[0, 0.082, 0.024]} s={[0.07, 0.05, 0.012]} />
      {[0.068, 0.082, 0.096].map((y) => <P key={y} g="rbox" c="#a8842e" f="metal" p={[0, y, 0.031]} s={[0.066, 0.004, 0.003]} />)}
      <P g="sphere" c="#c9a24a" f="metal" p={[-0.042, 0.104, 0]} s={[0.02, 0.014, 0.022]} />
      <P g="sphere" c="#c9a24a" f="metal" p={[0.042, 0.104, 0]} s={[0.02, 0.014, 0.022]} />
    </>);
    case "cape": return <P g="rbox" c="#b8322c" p={[0, 0.066, -0.032]} r={[0.12, 0, 0]} s={[0.084, 0.1, 0.008]} />;
    case "iron-vest": return (<>
      <P g="rbox" c="#5a606a" f="metal" p={[0, 0.08, 0.004]} s={[0.08, 0.052, 0.058]} />
      {[-0.02, 0, 0.02].map((x) => <P key={x} g="sphere" c="#9aa0a8" f="metal" p={[x, 0.09, 0.034]} s={0.003} />)}
    </>);
    case "ruff": return <mesh geometry={G.torus} material={pvc("#fbf8f0")} position={[0, 0.112, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.034, 0.03, 0.05]} castShadow />;
    case "orange-sash": return <P g="rbox" c="#ef8a2e" p={[0, 0.08, 0.028]} r={[0, 0, 0.7]} s={[0.012, 0.09, 0.004]} />;
    case "breastplate": return <P g="sphere" c="#c9ccd2" f="metal" p={[0, 0.084, 0.012]} s={[0.04, 0.032, 0.022]} />;
    case "friar-cape": return (<>
      <P g="rbox" c="#1f1f24" p={[0, 0.07, -0.022]} s={[0.084, 0.09, 0.014]} />
      <P g="rbox" c="#1f1f24" p={[-0.03, 0.08, 0.02]} s={[0.02, 0.06, 0.016]} />
      <P g="rbox" c="#1f1f24" p={[0.03, 0.08, 0.02]} s={[0.02, 0.06, 0.016]} />
      <P g="sphere" c="#1f1f24" p={[0, 0.17, -0.06]} s={[0.05, 0.045, 0.03]} />
    </>);
    case "alofo": return (<>
      <P g="rbox" c="#fbf6ea" p={[0, 0.08, 0.029]} r={[0, 0, -0.75]} s={[0.008, 0.1, 0.003]} />
      <P g="rbox" c="#e8433a" p={[0.036, 0.048, 0.02]} s={[0.03, 0.03, 0.008]} />
      <P g="rbox" c="#f2c230" p={[0.036, 0.048, 0.025]} s={[0.022, 0.006, 0.002]} />
      {[-0.008, 0, 0.008].map((dx) => <P key={dx} g="sphere" c="#3aa36a" p={[0.036 + dx, 0.03, 0.022]} s={0.003} />)}
    </>);
    case "amis-trim": return (<>
      <P g="rbox" c="#fbf6ea" p={[0, 0.106, 0.026]} s={[0.07, 0.006, 0.004]} />
      <P g="rbox" c="#f2c230" p={[0, 0.054, 0.027]} s={[0.074, 0.006, 0.004]} />
    </>);
    case "leg-wraps": return (<>
      <P g="cyl" c="#fbf6ea" p={[-0.016, 0.02, 0]} s={[0.013, 0.022, 0.013]} />
      <P g="cyl" c="#fbf6ea" p={[0.016, 0.02, 0]} s={[0.013, 0.022, 0.013]} />
    </>);
    case "yong": return <YongBadge />;
    case "mandarin": return (<>
      <P g="rbox" c="#e2c27a" p={[0, 0.082, 0.028]} s={[0.04, 0.04, 0.004]} />
      <P g="sphere" c="#fbf6ea" p={[0, 0.085, 0.031]} s={[0.012, 0.008, 0.002]} />
    </>);
    case "beads": return <mesh geometry={G.torus} material={pvc("#7a2a3a", "gloss")} position={[0, 0.09, 0.012]} rotation={[1.25, 0, 0]} scale={[0.03, 0.04, 0.03]} castShadow />;
    case "buttons": return <>{[0.06, 0.075, 0.09, 0.105].map((y) => <P key={y} g="sphere" c="#e2b54c" f="metal" p={[0, y, 0.028]} s={0.0035} />)}</>;
    case "towel": return <mesh geometry={G.torus} material={pvc("#fbf8f0")} position={[0, 0.11, 0.005]} rotation={[Math.PI / 2, 0, 0]} scale={[0.032, 0.03, 0.04]} castShadow />;
    case "satchel": return (<>
      <P g="rbox" c="#3a2a22" p={[0, 0.08, 0.029]} r={[0, 0, 0.75]} s={[0.006, 0.1, 0.003]} />
      <P g="rbox" c="#4a6a3a" p={[-0.038, 0.048, 0.018]} s={[0.032, 0.026, 0.014]} />
    </>);
    case "belt": return <P g="cyl" c="#3a2a22" p={[0, 0.054, 0]} s={[0.04, 0.008, 0.03]} />;
    default: void top; return null;
  }
}
function YongBadge() {
  const mat = useMemo(() => inkable("badge:勇", () => new THREE.MeshStandardMaterial({ map: badgeTexture("勇", "#fbf3dc", "#b8322c"), roughness: 0.5 })), []);
  return <mesh geometry={G.disc} material={mat} position={[0, 0.082, 0.028]} rotation={[Math.PI / 2, 0, 0]} scale={[0.022, 0.003, 0.022]} />;
}

/* ---------- 角色設定 ---------- */
type Spec = {
  skin: string; hair: HairStyle; hairC: string; face: Face; hat: Hat;
  top: string; sleeve?: string; bottom: "pants" | "robe" | "skirt"; bottomC: string; shoes: string;
  armL: Pose; armR: Pose; holdL?: Hold; holdR?: Hold; waveR?: boolean;
  extras: Extra[];
};
/** 會蓋住整個額頭的頭盔 */
const HELMETS: Hat[] = ["koxinga", "iron", "morion", "hardhat"];
const SKIN = { han: "#f8dcc6", euro: "#fbe3d4", amis: "#e9bf9b", jp: "#f8dcc6" };
const SPECS: Record<FigureId, Spec> = {
  "koxinga": { skin: SKIN.han, hair: "bun", hairC: "#241f22", face: { iris: "#5a3a2a", eyes: "sharp", brows: "sharp", mouth: "flat", stache: "small", beard: true, blush: false }, hat: "koxinga",
    top: "#b8322c", bottom: "robe", bottomC: "#8e2a2a", shoes: "#2a2224", armL: "hip", armR: "point", holdL: "sword", extras: ["cape", "armor", "belt"] },
  "zheng-soldier": { skin: SKIN.han, hair: "bun", hairC: "#241f22", face: { iris: "#4a3426", eyes: "round", brows: "sharp", mouth: "open" }, hat: "iron",
    top: "#2f4d7a", bottom: "pants", bottomC: "#2a3a5a", shoes: "#2a2224", armL: "shield", armR: "hold", holdL: "shield", holdR: "spear", extras: ["iron-vest"] },
  "dutch-soldier": { skin: SKIN.euro, hair: "wavy", hairC: "#a8743c", face: { iris: "#3f78c8", eyes: "round", mouth: "smile", stache: "curl", browColor: "#7a5434" }, hat: "dutch",
    top: "#3f66a8", bottom: "pants", bottomC: "#5a5a66", shoes: "#2a2224", armL: "down", armR: "hold", holdR: "musket", extras: ["ruff", "orange-sash"] },
  "dutch-merchant": { skin: SKIN.euro, hair: "wavy", hairC: "#e0bf7a", face: { iris: "#4a8a6a", eyes: "happy", mouth: "open", browColor: "#b8925a" }, hat: "dutch",
    top: "#3b3b46", bottom: "pants", bottomC: "#4a4a56", shoes: "#3a2a22", armL: "front", armR: "wave", holdL: "ledger", waveR: true, extras: ["ruff", "buttons"] },
  "spanish-soldier": { skin: SKIN.euro, hair: "short", hairC: "#3a2620", face: { iris: "#3f7a4a", eyes: "sharp", brows: "sharp", mouth: "flat", stache: "curl" }, hat: "morion",
    top: "#8e2f3e", bottom: "pants", bottomC: "#c8a24a", shoes: "#2a2224", armL: "down", armR: "hold", holdR: "halberd", extras: ["breastplate", "belt"] },
  "spanish-friar": { skin: SKIN.euro, hair: "tonsure", hairC: "#5a3a2a", face: { iris: "#5a3a2a", eyes: "calm", mouth: "smile" }, hat: "none",
    top: "#f4f0e6", bottom: "robe", bottomC: "#f4f0e6", shoes: "#3a2a22", armL: "down", armR: "front", holdR: "cross", extras: ["friar-cape", "belt"] },
  "portuguese-sailor": { skin: SKIN.euro, hair: "short", hairC: "#5a3a2a", face: { iris: "#6a4a2a", eyes: "round", mouth: "open", stache: "small" }, hat: "beret",
    top: "#eee4cc", sleeve: "#eee4cc", bottom: "pants", bottomC: "#3c5c8a", shoes: "#3a2a22", armL: "down", armR: "front", holdR: "astrolabe", extras: ["belt"] },
  "amis-man": { skin: SKIN.amis, hair: "short", hairC: "#1f1b1e", face: { iris: "#3a2a22", eyes: "happy", mouth: "open" }, hat: "amis-feather",
    top: "#d83a34", bottom: "pants", bottomC: "#1f1f26", shoes: "#3a2a22", armL: "spread", armR: "spread", extras: ["amis-trim", "alofo"] },
  "amis-woman": { skin: SKIN.amis, hair: "long", hairC: "#1f1b1e", face: { iris: "#3a2a22", eyes: "round", mouth: "open", lashes: true }, hat: "amis-pompom",
    top: "#d83a34", bottom: "skirt", bottomC: "#1f1f26", shoes: "#3a2a22", armL: "spread", armR: "spread", extras: ["amis-trim", "leg-wraps"] },
  "qing-soldier": { skin: SKIN.han, hair: "queue", hairC: "#241f22", face: { iris: "#4a3426", eyes: "sharp", brows: "sharp", mouth: "flat" }, hat: "qing",
    top: "#2f4d7a", bottom: "pants", bottomC: "#2a2a34", shoes: "#2a2224", armL: "down", armR: "hold", holdR: "spear", extras: ["yong", "belt"] },
  "qing-official": { skin: SKIN.han, hair: "queue", hairC: "#241f22", face: { iris: "#4a3426", eyes: "calm", brows: "soft", mouth: "flat", stache: "full", beard: true, blush: false }, hat: "official",
    top: "#3a4c80", bottom: "robe", bottomC: "#3a4c80", shoes: "#1a1a1e", armL: "front", armR: "down", extras: ["mandarin", "beads"] },
  "jp-conductor": { skin: SKIN.jp, hair: "neat", hairC: "#1f1b1e", face: { iris: "#3a2a22", eyes: "round", mouth: "smile", stache: "small" }, hat: "railcap",
    top: "#2f4a80", bottom: "pants", bottomC: "#2f4a80", shoes: "#141418", armL: "down", armR: "front", holdR: "lantern", extras: ["buttons"] },
  "roc-worker": { skin: SKIN.han, hair: "short", hairC: "#1f1b1e", face: { iris: "#3a2a22", eyes: "happy", mouth: "grin" }, hat: "hardhat",
    top: "#3f6ea8", bottom: "pants", bottomC: "#34588a", shoes: "#3a2a22", armL: "hip", armR: "front", holdR: "blueprint", extras: ["towel", "belt"] },
  "roc-student": { skin: SKIN.han, hair: "neat", hairC: "#1f1b1e", face: { iris: "#3a2a22", eyes: "round", mouth: "open" }, hat: "studentcap",
    top: "#b8a47a", bottom: "pants", bottomC: "#a8956a", shoes: "#141418", armL: "down", armR: "wave", waveR: true, extras: ["satchel", "belt"] },
};

/* ---------- 公仔 ---------- */
/** 場景裡想換個動作時用（例如同一個角色一人揮手、一人拿東西） */
export type FigurePose = Partial<Pick<Spec, "armL" | "armR" | "holdL" | "holdR" | "waveR">>;
export type FigureProps = { id: FigureId; p?: V3; ry?: number; s?: number; base?: boolean; idle?: boolean; pose?: FigurePose };
/**
 * 一尊 Q 版公仔。base：腳下的透明圓底座（站在地上的場景用；船上不用）。idle：輕微的呼吸與擺頭。
 */
export function Figure({ id, p, ry = 0, s = 1, base = false, idle = true, pose }: FigureProps) {
  const sp = useMemo(() => ({ ...SPECS[id], ...pose }), [id, pose]);
  const body = useRef<THREE.Group>(null);
  const seed = useMemo(() => Math.random() * 10, []);
  useFrame(({ clock }) => {
    if (!idle || !body.current) return;
    const t = clock.elapsedTime * 1.6 + seed;
    body.current.rotation.z = Math.sin(t) * 0.03;
    body.current.position.y = Math.abs(Math.sin(t * 0.5)) * 0.003;
  });
  const lift = base ? 0.01 : 0;
  return (
    <group position={p} rotation={[0, ry, 0]} scale={s}>
      {base && (<>
        <mesh geometry={G.disc} material={BASE_MAT} position={[0, 0.005, 0]} scale={[0.07, 0.01, 0.07]} />
        <mesh geometry={G.ring} material={BASE_RIM} position={[0, 0.0105, 0]} rotation={[Math.PI / 2, 0, 0]} scale={0.07} />
      </>)}
      <group ref={body} position={[0, lift, 0]}>
        {/* 鞋與腳 */}
        <P g="rbox" c={sp.shoes} f="gloss" p={[-0.017, 0.008, 0.005]} s={[0.026, 0.016, 0.036]} />
        <P g="rbox" c={sp.shoes} f="gloss" p={[0.017, 0.008, 0.005]} s={[0.026, 0.016, 0.036]} />
        {sp.bottom === "pants" ? (<>
          <P g="caps" c={sp.bottomC} p={[-0.016, 0.03, 0]} s={[0.025, 0.014, 0.025]} />
          <P g="caps" c={sp.bottomC} p={[0.016, 0.03, 0]} s={[0.025, 0.014, 0.025]} />
        </>) : (
          <P g="robe" c={sp.bottomC} p={[0, sp.bottom === "robe" ? 0.04 : 0.044, 0]} s={sp.bottom === "robe" ? [0.05, 0.068, 0.044] : [0.046, 0.05, 0.04]} />
        )}
        {/* 身體 */}
        <P g="rbox" c={sp.top} p={[0, 0.08, 0]} s={[0.076, 0.062, 0.054]} />
        {sp.extras.map((e) => <ExtraMesh key={e} e={e} top={sp.top} />)}
        <Arm side={-1} pose={sp.armL} c={sp.sleeve ?? sp.top} skin={sp.skin} hold={sp.holdL} />
        <Arm side={1} pose={sp.armR} c={sp.sleeve ?? sp.top} skin={sp.skin} hold={sp.holdR} wave={sp.waveR} />
        <Head skin={sp.skin} hair={sp.hair} hairC={sp.hairC} face={sp.face} helmet={HELMETS.includes(sp.hat)} />
        <HatMesh hat={sp.hat} />
      </group>
    </group>
  );
}
// 透明壓克力底座（不隨嚴肅模式褪色）
const BASE_MAT = new THREE.MeshPhysicalMaterial({ color: "#ffffff", transparent: true, opacity: 0.38, roughness: 0.05, clearcoat: 1, depthWrite: false });
const BASE_RIM = new THREE.MeshPhysicalMaterial({ color: "#ffffff", transparent: true, opacity: 0.7, roughness: 0.05, clearcoat: 1 });
