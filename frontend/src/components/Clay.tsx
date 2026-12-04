"use client";
// 黏土小人與場景：全部用圓潤的基本形體（球、膠囊、圓角方塊）程式生成，材質霧面帶一點絨光，像捏出來的黏土。
// 之後若有 Blender 做的 glTF，可以放進 public/models/ 取代個別場景。
import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { latLngToScene, sceneXZ } from "@/lib/geo";
import { KOXINGA_ROUTE, type Diorama, type DioramaKind } from "@/lib/dioramas";

type V3 = [number, number, number];

/* ---------- 共用材質與幾何 ---------- */
const MATS = new Map<string, { m: THREE.MeshPhysicalMaterial; base: THREE.Color }>();
/** 依顏色取得（並快取）黏土材質 */
export function clay(hex: string) {
  let e = MATS.get(hex);
  if (!e) {
    const m = new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.72, metalness: 0, sheen: 0.6, sheenRoughness: 0.85, sheenColor: new THREE.Color("#fff6ea") });
    e = { m, base: new THREE.Color(hex) };
    MATS.set(hex, e);
  }
  return e.m;
}
const GREY = new THREE.Color("#8b857b");
/** 嚴肅模式：所有黏土褪成灰色（k: 0 原色 ~ 1 灰） */
export function inkClay(k: number) {
  for (const { m, base } of MATS.values()) m.color.copy(base).lerp(GREY, k * 0.85);
}

const SPHERE = new THREE.SphereGeometry(1, 24, 18);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 24);
const CONE = new THREE.ConeGeometry(1, 1, 24);
const CONE3 = new THREE.ConeGeometry(1, 1, 3);
const CAPS = new THREE.CapsuleGeometry(0.5, 1, 6, 16); // 半徑 0.5、總高 2
const RBOX = new RoundedBoxGeometry(1, 1, 1, 4, 0.2);
const TORUS = new THREE.TorusGeometry(1, 0.08, 10, 40);

type Part = { c: string; p?: V3; s: number | V3; r?: V3 };
const Ball = ({ c, p, s, r }: Part) => <mesh geometry={SPHERE} material={clay(c)} position={p} scale={s} rotation={r} castShadow />;
const Cyl = ({ c, p, s, r }: Part) => <mesh geometry={CYL} material={clay(c)} position={p} scale={s} rotation={r} castShadow />;
const Cone = ({ c, p, s, r }: Part) => <mesh geometry={CONE} material={clay(c)} position={p} scale={s} rotation={r} castShadow />;
const Pill = ({ c, p, s, r }: Part) => <mesh geometry={CAPS} material={clay(c)} position={p} scale={s} rotation={r} castShadow />;
const Box = ({ c, p, s, r }: Part) => <mesh geometry={RBOX} material={clay(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;

/** 文字旗面（例：國姓） */
function textTexture(text: string, bg: string, fg: string) {
  const c = document.createElement("canvas");
  c.width = 128; c.height = 96;
  const x = c.getContext("2d")!;
  x.fillStyle = bg; x.fillRect(0, 0, 128, 96);
  x.fillStyle = fg; x.font = 'bold 44px "Noto Serif TC", serif'; x.textAlign = "center"; x.textBaseline = "middle";
  x.fillText(text, 64, 50);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* ---------- 黏土小人 ---------- */
type Hat = "dutch" | "morion" | "beret" | "ming" | "official" | "qing" | "feather" | "cap" | "none";
type Hold = "musket" | "spear" | "spyglass" | "none";
type PersonProps = { shirt: string; pants?: string; skin?: string; hat?: Hat; hold?: Hold; arms?: "down" | "wave" | "spread"; p?: V3; ry?: number; s?: number; wave?: boolean };

/** 約 0.2 單位高的 Q 版小人：大頭、圓身、豆豆眼、腮紅 */
function Person({ shirt, pants = "#4a4f5a", skin = "#f2c6a0", hat = "none", hold = "none", arms = "down", p, ry = 0, s = 1, wave = false }: PersonProps) {
  const armR = useRef<THREE.Group>(null);
  const seed = useMemo(() => Math.random() * 10, []);
  useFrame(({ clock }) => {
    if (wave && armR.current) armR.current.rotation.z = 2.5 + Math.sin(clock.elapsedTime * 6 + seed) * 0.35;
  });
  const down = 0.22, spread = 1.3;
  const aL = arms === "spread" ? -spread : -down;
  const aR = arms === "spread" ? spread : arms === "wave" ? 2.5 : hold === "spyglass" ? 1.45 : down;
  return (
    <group position={p} rotation={[0, ry, 0]} scale={s}>
      {/* 腳 */}
      <Pill c={pants} p={[-0.014, 0.022, 0]} s={[0.024, 0.0225, 0.024]} />
      <Pill c={pants} p={[0.014, 0.022, 0]} s={[0.024, 0.0225, 0.024]} />
      {/* 身體 */}
      <Pill c={shirt} p={[0, 0.08, 0]} s={[0.064, 0.034, 0.058]} />
      {/* 頭 */}
      <Ball c={skin} p={[0, 0.148, 0]} s={0.04} />
      <Ball c="#1d1d22" p={[-0.013, 0.152, 0.036]} s={0.0058} />
      <Ball c="#1d1d22" p={[0.013, 0.152, 0.036]} s={0.0058} />
      <Ball c="#f19c8f" p={[-0.023, 0.14, 0.031]} s={[0.008, 0.0055, 0.004]} />
      <Ball c="#f19c8f" p={[0.023, 0.14, 0.031]} s={[0.008, 0.0055, 0.004]} />
      <HatMesh hat={hat} />
      {/* 手臂：以肩膀為軸 */}
      <group position={[-0.034, 0.1, 0]} rotation={[0, 0, aL]}>
        <Pill c={shirt} p={[0, -0.022, 0]} s={[0.02, 0.022, 0.02]} />
        <Ball c={skin} p={[0, -0.048, 0]} s={0.011} />
      </group>
      <group ref={armR} position={[0.034, 0.1, 0]} rotation={[hold === "spyglass" ? -1.2 : 0, 0, aR]}>
        <Pill c={shirt} p={[0, -0.022, 0]} s={[0.02, 0.022, 0.02]} />
        <Ball c={skin} p={[0, -0.048, 0]} s={0.011} />
        <HoldMesh hold={hold} />
      </group>
    </group>
  );
}

function HatMesh({ hat }: { hat: Hat }) {
  switch (hat) {
    case "dutch": return (<><Cyl c="#26262c" p={[0, 0.18, 0]} s={[0.055, 0.006, 0.055]} /><Cyl c="#26262c" p={[0, 0.196, 0]} s={[0.032, 0.03, 0.032]} /></>);
    case "morion": return (<><Ball c="#c9ccd2" p={[0, 0.172, 0]} s={[0.043, 0.03, 0.045]} /><Cyl c="#c9ccd2" p={[0, 0.165, 0]} s={[0.054, 0.004, 0.054]} /><Box c="#b7bbc2" p={[0, 0.2, 0]} s={[0.006, 0.02, 0.05]} /></>);
    case "beret": return <Ball c="#b8322c" p={[0.006, 0.183, 0]} s={[0.046, 0.015, 0.046]} />;
    case "ming": return (<><Cone c="#3a3c48" p={[0, 0.19, 0]} s={[0.044, 0.04, 0.044]} /><Ball c="#d23b33" p={[0, 0.213, 0]} s={0.008} /></>);
    case "official": return (<><Box c="#202026" p={[0, 0.188, -0.004]} s={[0.07, 0.034, 0.055]} /><Box c="#202026" p={[-0.05, 0.19, -0.02]} s={[0.04, 0.008, 0.012]} /><Box c="#202026" p={[0.05, 0.19, -0.02]} s={[0.04, 0.008, 0.012]} /></>);
    case "qing": return (<><Cone c="#d9b56a" p={[0, 0.192, 0]} s={[0.062, 0.03, 0.062]} /><Ball c="#c4372f" p={[0, 0.21, 0]} s={0.007} /></>);
    case "feather": return (<><Cyl c="#c8323c" p={[0, 0.162, 0]} s={[0.041, 0.012, 0.041]} /><Ball c="#fbf6ea" p={[0, 0.2, -0.03]} s={[0.008, 0.032, 0.005]} r={[-0.3, 0, 0]} /></>);
    case "cap": return (<><Cyl c="#2b3a5a" p={[0, 0.182, 0]} s={[0.037, 0.022, 0.037]} /><Box c="#1d2740" p={[0, 0.174, 0.034]} s={[0.05, 0.005, 0.028]} /></>);
    default: return null;
  }
}

function HoldMesh({ hold }: { hold: Hold }) {
  switch (hold) {
    case "musket": return <Cyl c="#3b2e26" p={[0, -0.03, 0.012]} s={[0.004, 0.12, 0.004]} r={[0.25, 0, 0]} />;
    case "spear": return (<><Cyl c="#8a6a45" p={[0, -0.02, 0.012]} s={[0.004, 0.15, 0.004]} /><Cone c="#c9ccd2" p={[0, 0.065, 0.012]} s={[0.008, 0.022, 0.008]} /></>);
    case "spyglass": return <Cyl c="#c99a3e" p={[0, -0.065, 0]} s={[0.007, 0.04, 0.007]} />;
    default: return null;
  }
}

/* ---------- 小道具 ---------- */
/** 會飄的旗子：三色橫條、或自訂貼圖 */
function Flag({ p, h = 0.16, stripes, tex, w = 0.09, fh = 0.06 }: { p: V3; h?: number; stripes?: string[]; tex?: THREE.Texture; w?: number; fh?: number }) {
  const f = useRef<THREE.Group>(null);
  const seed = useMemo(() => Math.random() * 10, []);
  useFrame(({ clock }) => { if (f.current) f.current.rotation.y = Math.sin(clock.elapsedTime * 2.2 + seed) * 0.25; });
  return (
    <group position={p}>
      <Cyl c="#6b4a2e" p={[0, h / 2, 0]} s={[0.004, h, 0.004]} />
      <Ball c="#e2b54c" p={[0, h + 0.004, 0]} s={0.007} />
      <group ref={f} position={[0, h - fh / 2, 0]}>
        {tex ? (
          <mesh position={[w / 2, 0, 0]} castShadow><boxGeometry args={[w, fh, 0.004]} /><meshStandardMaterial map={tex} roughness={0.9} /></mesh>
        ) : stripes!.map((c, i) => <Box key={i} c={c} p={[w / 2, fh / 2 - (fh / stripes!.length) * (i + 0.5), 0]} s={[w, fh / stripes!.length, 0.005]} />)}
      </group>
    </group>
  );
}

function Water({ r = 0.26 }: { r?: number }) {
  return (
    <>
      <mesh geometry={CYL} material={clay("#8fd3cf")} position={[0, 0.003, 0]} scale={[r, 0.006, r * 0.62]} receiveShadow />
      <mesh geometry={TORUS} material={clay("#e9fbf6")} position={[0, 0.007, 0]} scale={[r * 0.8, r * 0.5, 0.05]} rotation={[-Math.PI / 2, 0, 0]} />
    </>
  );
}

/** 原地晃動（船在浪上） */
function Bob({ children, amp = 0.008, speed = 1.6, roll = 0.05 }: { children: React.ReactNode; amp?: number; speed?: number; roll?: number }) {
  const g = useRef<THREE.Group>(null);
  const seed = useMemo(() => Math.random() * 10, []);
  useFrame(({ clock }) => {
    if (!g.current) return;
    const t = clock.elapsedTime * speed + seed;
    g.current.position.y = Math.sin(t) * amp;
    g.current.rotation.x = Math.sin(t * 0.8) * roll;
  });
  return <group ref={g}>{children}</group>;
}

/* ---------- 場景 ---------- */
function PortugueseShip() {
  return (
    <group>
      <Water r={0.3} />
      <Bob>
        <Ball c="#8a5a38" p={[0, 0.03, 0]} s={[0.17, 0.055, 0.075]} />
        <Box c="#a87447" p={[0, 0.06, 0]} s={[0.27, 0.02, 0.11]} />
        <Box c="#94603b" p={[0.11, 0.085, 0]} s={[0.07, 0.04, 0.1]} />
        <Box c="#94603b" p={[-0.11, 0.095, 0]} s={[0.08, 0.06, 0.11]} />
        {[0.05, -0.04].map((x, i) => (
          <group key={x} position={[x, 0, 0]}>
            <Cyl c="#6b4a2e" p={[0, 0.2, 0]} s={[0.005, 0.28, 0.005]} />
            <Ball c="#fff6e6" p={[0.012, 0.21 - i * 0.02, 0]} s={[0.016, 0.065, 0.075]} />
            {i === 0 && (<><Box c="#c8322c" p={[0.029, 0.21, 0]} s={[0.004, 0.06, 0.014]} /><Box c="#c8322c" p={[0.029, 0.22, 0]} s={[0.004, 0.014, 0.055]} /></>)}
          </group>
        ))}
        <Person shirt="#3c5c8a" hat="beret" hold="spyglass" p={[0.11, 0.105, 0.02]} ry={-Math.PI / 2} s={0.7} />
        <Person shirt="#e9d9b8" pants="#6b4a2e" hat="beret" arms="wave" wave p={[-0.11, 0.125, 0.02]} ry={0.4} s={0.7} />
      </Bob>
    </group>
  );
}

function Zeelandia() {
  const crenels = useMemo(() => { const a: V3[] = []; for (let i = -1; i <= 1; i++) a.push([i * 0.09, 0.16, 0.15], [i * 0.09, 0.16, -0.15], [0.15, 0.16, i * 0.09], [-0.15, 0.16, i * 0.09]); return a; }, []);
  return (
    <group>
      <Box c="#cf6c45" p={[0, 0.03, 0]} s={[0.42, 0.06, 0.42]} />
      <Box c="#e0835a" p={[0, 0.1, 0]} s={[0.3, 0.09, 0.3]} />
      {[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, z]) => <Box key={`${x}${z}`} c="#c45f3c" p={[x * 0.15, 0.1, z * 0.15]} s={[0.1, 0.11, 0.1]} r={[0, Math.PI / 4, 0]} />)}
      {crenels.map((p, i) => <Box key={i} c="#e8956b" p={p} s={[0.035, 0.028, 0.035]} />)}
      <Box c="#eda077" p={[0, 0.19, 0]} s={[0.14, 0.09, 0.14]} />
      <Flag p={[0, 0.235, 0]} stripes={["#ef8a2e", "#fbf6ea", "#2f5f9f"]} />
      <Cyl c="#3a3d44" p={[-0.05, 0.172, 0.12]} s={[0.012, 0.08, 0.012]} r={[Math.PI / 2.3, 0, 0]} />
      <Person shirt="#2f3e5c" hat="dutch" hold="musket" p={[0.05, 0.06, 0.25]} s={0.9} />
      <Person shirt="#7a2f3a" hat="dutch" arms="wave" wave p={[-0.09, 0.06, 0.25]} s={0.85} />
    </group>
  );
}

function SanSalvador() {
  return (
    <group>
      <Box c="#b9b2a4" p={[0, 0.025, 0]} s={[0.32, 0.05, 0.28]} />
      <Box c="#d3ccbc" p={[0, 0.09, 0]} s={[0.22, 0.08, 0.18]} />
      {[-1, 1].map((x) => (
        <group key={x}>
          <Cyl c="#c6bfae" p={[x * 0.11, 0.1, -0.09]} s={[0.05, 0.15, 0.05]} />
          <Cyl c="#a9a292" p={[x * 0.11, 0.18, -0.09]} s={[0.056, 0.016, 0.056]} />
        </group>
      ))}
      <group position={[0, 0.13, 0]}>
        <Cyl c="#6b4a2e" p={[0, 0.08, 0]} s={[0.004, 0.16, 0.004]} />
        <group position={[0.047, 0.13, 0]}>
          <Box c="#fbf6ea" s={[0.09, 0.06, 0.005]} />
          <Box c="#c8322c" p={[0, 0, 0.004]} s={[0.1, 0.01, 0.003]} r={[0, 0, 0.6]} />
          <Box c="#c8322c" p={[0, 0, 0.004]} s={[0.1, 0.01, 0.003]} r={[0, 0, -0.6]} />
        </group>
      </group>
      <Person shirt="#8e3b3b" hat="morion" hold="spear" p={[0.06, 0.05, 0.18]} s={0.9} />
      <Person shirt="#2e2e36" hat="none" pants="#2e2e36" arms="wave" wave p={[-0.07, 0.05, 0.18]} s={0.85} />
    </group>
  );
}

/** 戎克船：側面有一對船眼，竹條撐開的帆 */
function Junk({ lead = false }: { lead?: boolean }) {
  const tex = useMemo(() => (lead && typeof document !== "undefined" ? textTexture("國姓", "#c8322c", "#fbf1d8") : null), [lead]);
  return (
    <group>
      <Water r={0.17} />
      <Bob roll={0.06}>
        <Box c="#7a4a2a" p={[0, 0.035, 0]} s={[0.22, 0.05, 0.085]} />
        <Box c="#6a3f24" p={[-0.09, 0.07, 0]} s={[0.06, 0.06, 0.09]} />
        {[-1, 1].map((z) => (
          <group key={z}>
            <Ball c="#fbf6ea" p={[0.095, 0.045, z * 0.043]} s={[0.012, 0.012, 0.005]} />
            <Ball c="#1d1d22" p={[0.098, 0.045, z * 0.046]} s={[0.006, 0.006, 0.003]} />
          </group>
        ))}
        <Cyl c="#5a3a22" p={[0.015, 0.15, 0]} s={[0.005, 0.2, 0.005]} />
        <Box c="#c4573f" p={[0.02, 0.16, 0]} s={[0.008, 0.13, 0.11]} />
        {[0.11, 0.14, 0.17, 0.2].map((y) => <Box key={y} c="#6b3a26" p={[0.025, y, 0]} s={[0.006, 0.004, 0.115]} />)}
        {tex ? <Flag p={[-0.11, 0.1, 0]} h={0.12} tex={tex} w={0.06} fh={0.045} /> : <Flag p={[-0.11, 0.1, 0]} h={0.1} stripes={["#c8322c"]} w={0.05} fh={0.03} />}
        {lead ? (
          <Person shirt="#b7322c" pants="#3a2a22" hat="official" arms="spread" p={[-0.07, 0.1, 0]} ry={Math.PI / 2} s={0.75} />
        ) : (
          <>
            <Person shirt="#2f4d7a" hat="ming" hold="spear" p={[0.06, 0.06, 0.015]} ry={Math.PI / 2} s={0.65} />
            <Person shirt="#2f4d7a" hat="ming" hold="spear" p={[-0.02, 0.06, -0.015]} ry={Math.PI / 2} s={0.65} />
          </>
        )}
      </Bob>
    </group>
  );
}

/** 鄭成功艦隊：sailKey 變動時從金門沿航線重新航行一次（約 7 秒），其餘時間停在鹿耳門外 */
function KoxingaFleet({ sailKey, reduce }: { sailKey: number; reduce: React.RefObject<boolean> }) {
  const g = useRef<THREE.Group>(null);
  const u = useRef(1);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(KOXINGA_ROUTE.map(([la, ln]) => { const [x, z] = sceneXZ(la, ln); return new THREE.Vector3(x, 0, z); })), []);
  useEffect(() => { if (sailKey > 0 && !reduce.current) u.current = 0; }, [sailKey, reduce]);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    if (!g.current) return;
    u.current = Math.min(1, u.current + dt / 7);
    const e = u.current < 0.5 ? 2 * u.current * u.current : 1 - Math.pow(-2 * u.current + 2, 2) / 2;
    curve.getPointAt(e, tmp);
    g.current.position.copy(tmp);
    curve.getTangentAt(Math.min(0.999, e), tmp);
    g.current.rotation.y = Math.atan2(-tmp.z, tmp.x);
  });
  return (
    <group ref={g}>
      <Junk lead />
      <group position={[-0.24, 0, 0.17]}><Junk /></group>
      <group position={[-0.24, 0, -0.17]}><Junk /></group>
    </group>
  );
}

function AmisVillage() {
  const ring = useRef<THREE.Group>(null);
  useFrame((_, dt) => { if (ring.current) ring.current.rotation.y += dt * 0.35; });
  const n = 6;
  return (
    <group>
      <Box c="#9fcf7e" p={[0, 0.012, 0]} s={[0.5, 0.024, 0.42]} />
      {[[-0.16, -0.12], [0.16, -0.13]].map(([x, z]) => (
        <group key={x} position={[x, 0.024, z]}>
          <Cyl c="#d9b77a" p={[0, 0.035, 0]} s={[0.055, 0.07, 0.055]} />
          <Cone c="#b98d4c" p={[0, 0.1, 0]} s={[0.085, 0.075, 0.085]} />
          <Box c="#6b4a2e" p={[0, 0.03, 0.054]} s={[0.025, 0.04, 0.006]} />
        </group>
      ))}
      {/* 中央的火 */}
      <group position={[0, 0.024, 0.06]}>
        <Box c="#6b4a2e" s={[0.05, 0.008, 0.012]} r={[0, 0.6, 0]} />
        <Box c="#6b4a2e" s={[0.05, 0.008, 0.012]} r={[0, -0.6, 0]} />
        <Cone c="#f08a3c" p={[0, 0.025, 0]} s={[0.02, 0.045, 0.02]} />
        <Cone c="#ffd35a" p={[0, 0.02, 0]} s={[0.011, 0.03, 0.011]} />
      </group>
      {/* 牽手圍圈跳舞（豐年祭） */}
      <group ref={ring} position={[0, 0.024, 0.06]}>
        {Array.from({ length: n }, (_, i) => {
          const a = (i / n) * Math.PI * 2;
          return <Person key={i} shirt={i % 2 ? "#c8323c" : "#e04a3a"} pants="#1f1f26" hat="feather" arms="spread" p={[Math.sin(a) * 0.1, 0, Math.cos(a) * 0.1]} ry={a + Math.PI} s={0.62} />;
        })}
      </group>
    </group>
  );
}

function EternalCastle() {
  return (
    <group>
      <Box c="#7cc6d4" p={[0, 0.006, 0]} s={[0.5, 0.012, 0.5]} />
      <Box c="#9fcf7e" p={[0, 0.02, 0]} s={[0.4, 0.03, 0.4]} />
      <Box c="#c45a3c" p={[0, 0.065, 0]} s={[0.3, 0.07, 0.3]} />
      {[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, z]) => <Box key={`${x}${z}`} c="#b9502f" p={[x * 0.15, 0.065, z * 0.15]} s={[0.08, 0.075, 0.08]} r={[0, Math.PI / 4, 0]} />)}
      <Box c="#e6d3a8" p={[0, 0.1, 0]} s={[0.22, 0.012, 0.22]} />
      <Box c="#3a2e2a" p={[0, 0.055, 0.151]} s={[0.06, 0.05, 0.012]} />
      {/* 阿姆斯壯砲 */}
      <group position={[-0.04, 0.12, -0.02]} rotation={[0, 0.5, 0]}>
        <Box c="#6b4a2e" s={[0.06, 0.025, 0.05]} />
        <Cyl c="#34383d" p={[-0.06, 0.02, 0]} s={[0.014, 0.13, 0.014]} r={[0, 0, Math.PI / 2.15]} />
        <Cyl c="#2a2a30" p={[0, 0, 0.03]} s={[0.018, 0.008, 0.018]} r={[Math.PI / 2, 0, 0]} />
        <Cyl c="#2a2a30" p={[0, 0, -0.03]} s={[0.018, 0.008, 0.018]} r={[Math.PI / 2, 0, 0]} />
      </group>
      <group position={[0.08, 0.106, 0.04]}>
        <Cyl c="#6b4a2e" p={[0, 0.07, 0]} s={[0.004, 0.14, 0.004]} />
        <mesh geometry={CONE3} material={clay("#f0c23a")} position={[0.03, 0.12, 0]} scale={[0.03, 0.06, 0.004]} rotation={[0, 0, -Math.PI / 2]} castShadow />
      </group>
      <Person shirt="#2f4d7a" hat="qing" hold="spear" p={[0.06, 0.106, 0.07]} s={0.75} />
      <Person shirt="#3c3a5c" hat="qing" arms="wave" wave p={[0.1, 0.03, 0.24]} s={0.8} />
    </group>
  );
}

function Railway({ reduce }: { reduce: React.RefObject<boolean> }) {
  const train = useRef<THREE.Group>(null);
  const puffs = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (train.current && !reduce.current) train.current.position.x = Math.sin(t * 0.5) * 0.1;
    puffs.current?.children.forEach((c, i) => {
      const k = reduce.current ? 0.4 : ((t * 0.6 + i / 3) % 1);
      c.position.set(-k * 0.03, k * 0.1, 0);
      c.scale.setScalar(0.012 + k * 0.018);
    });
  });
  const sleepers = useMemo(() => Array.from({ length: 11 }, (_, i) => -0.25 + i * 0.05), []);
  return (
    <group>
      {sleepers.map((x) => <Box key={x} c="#8a6a45" p={[x, 0.004, 0]} s={[0.014, 0.008, 0.07]} />)}
      <Box c="#8d9299" p={[0, 0.01, 0.02]} s={[0.52, 0.006, 0.006]} />
      <Box c="#8d9299" p={[0, 0.01, -0.02]} s={[0.52, 0.006, 0.006]} />
      <group ref={train}>
        {/* 火車頭 */}
        <Cyl c="#2f353b" p={[0.07, 0.055, 0]} s={[0.032, 0.12, 0.032]} r={[0, 0, Math.PI / 2]} />
        <Cyl c="#c8322c" p={[0.131, 0.055, 0]} s={[0.026, 0.006, 0.026]} r={[0, 0, Math.PI / 2]} />
        <Cyl c="#2f353b" p={[0.1, 0.1, 0]} s={[0.012, 0.04, 0.012]} />
        <Box c="#3a4048" p={[0, 0.07, 0]} s={[0.055, 0.075, 0.07]} />
        <Box c="#c8322c" p={[0, 0.112, 0]} s={[0.065, 0.01, 0.08]} />
        {[0.03, 0.07, 0.11].map((x) => [-1, 1].map((z) => <Cyl key={`${x}${z}`} c="#c8322c" p={[x, 0.022, z * 0.036]} s={[0.018, 0.006, 0.018]} r={[Math.PI / 2, 0, 0]} />))}
        <Person shirt="#2b3a5a" hat="cap" p={[0, 0.06, 0]} ry={Math.PI / 2} s={0.55} />
        <group ref={puffs} position={[0.1, 0.13, 0]}>
          {[0, 1, 2].map((i) => <Ball key={i} c="#f6f4ef" s={0.015} />)}
        </group>
        {/* 客車 */}
        {[-0.11, -0.25].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <Box c="#7d4a33" p={[0, 0.058, 0]} s={[0.12, 0.06, 0.066]} />
            <Box c="#f3e3b5" p={[0, 0.066, 0]} s={[0.1, 0.018, 0.068]} />
            <Box c="#5b3423" p={[0, 0.093, 0]} s={[0.13, 0.01, 0.074]} />
            {[-0.04, 0.04].map((wx) => [-1, 1].map((z) => <Cyl key={`${wx}${z}`} c="#2f353b" p={[wx, 0.02, z * 0.034]} s={[0.014, 0.006, 0.014]} r={[Math.PI / 2, 0, 0]} />))}
          </group>
        ))}
      </group>
    </group>
  );
}

const SCENES: Record<Exclude<DioramaKind, "koxinga-fleet">, (p: { reduce: React.RefObject<boolean> }) => React.ReactElement> = {
  "portuguese-ship": () => <PortugueseShip />,
  "zeelandia": () => <Zeelandia />,
  "san-salvador": () => <SanSalvador />,
  "amis-village": () => <AmisVillage />,
  "eternal-castle": () => <EternalCastle />,
  "railway": ({ reduce }) => <Railway reduce={reduce} />,
};
/** 放在海上的場景（y = 0），其餘貼在紙雕地形上 */
const AT_SEA: DioramaKind[] = ["portuguese-ship", "koxinga-fleet"];

/**
 * 場景外框：滑過放大一點，點下去（或在卷宗中打開）時整組跳一下（壓扁再彈起）。
 * pulse.n 每增加一次就跳一次。
 */
function Spot({ d, on, pulse, reduce, onPick, children, absolute = false }: { d: Diorama; on: boolean; pulse: number; reduce: React.RefObject<boolean>; onPick: (id: DioramaKind) => void; children: React.ReactNode; absolute?: boolean }) {
  const g = useRef<THREE.Group>(null);
  const [hover, setHover] = useState(false);
  const t = useRef(1);
  useEffect(() => { if (pulse > 0 && !reduce.current) t.current = 0; }, [pulse, reduce]);
  const pos = useMemo<V3>(() => {
    if (absolute) return [0, 0, 0];
    const [x, y, z] = latLngToScene(d.lat, d.lng);
    return [x, AT_SEA.includes(d.id) ? 0 : y, z];
  }, [d, absolute]);
  useFrame((_, dt) => {
    if (!g.current || absolute) return; // 艦隊的座標原點在世界原點，縮放會把整支艦隊甩離航線，所以不做
    t.current = Math.min(1, t.current + dt / 0.75);
    const k = t.current;
    const jump = Math.sin(Math.PI * k) * 0.09;
    const sq = Math.sin(2 * Math.PI * k) * 0.16 * (1 - k);
    const base = THREE.MathUtils.lerp(g.current.userData.s ?? 1, hover || on ? 1.12 : 1, 0.15);
    g.current.userData.s = base;
    g.current.position.y = jump;
    g.current.scale.set(base * (1 - sq * 0.5), base * (1 + sq), base * (1 - sq * 0.5));
  });
  return (
    <group
      position={pos}
      rotation={[0, absolute ? 0 : d.rot ?? 0, 0]}
      onClick={(e: ThreeEvent<MouseEvent>) => { if (e.delta > 4) return; e.stopPropagation(); onPick(d.id); }}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { setHover(false); document.body.style.cursor = ""; }}
    >
      <group ref={g}>{children}</group>
      {on && !absolute && <mesh geometry={TORUS} material={clay("#ffffff")} position={[0, 0.03, 0]} scale={[0.3, 0.3, 0.4]} rotation={[-Math.PI / 2, 0, 0]} />}
    </group>
  );
}

export type DioramaProps = {
  items: Diorama[];
  selectedId: DioramaKind | null;
  pulse: { id: DioramaKind | null; n: number };
  reduce: React.RefObject<boolean>;
  onPick: (id: DioramaKind) => void;
};

/** 目前時代的所有黏土場景 */
export function Dioramas({ items, selectedId, pulse, reduce, onPick }: DioramaProps) {
  return (
    <group>
      {items.map((d) => {
        const n = pulse.id === d.id ? pulse.n : 0;
        if (d.id === "koxinga-fleet") {
          return (
            <Spot key={d.id} d={d} on={selectedId === d.id} pulse={0} reduce={reduce} onPick={onPick} absolute>
              <KoxingaFleet sailKey={n} reduce={reduce} />
            </Spot>
          );
        }
        const Scene = SCENES[d.id];
        return (
          <Spot key={d.id} d={d} on={selectedId === d.id} pulse={n} reduce={reduce} onPick={onPick}>
            <Scene reduce={reduce} />
          </Spot>
        );
      })}
    </group>
  );
}
