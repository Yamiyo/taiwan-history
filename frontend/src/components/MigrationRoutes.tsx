"use client";
// 遷徙路線：弧線加箭頭。實線 = 年代明確；虛線 = 年代或起訖點只是約略（或年代不詳）。
// 只在需要時才掛上（圖層打開或選到部落），幾何在第一次需要時才建，首頁不付這筆成本。
import { memo, useEffect, useMemo } from "react";
import * as THREE from "three";
import type { ThreeEvent } from "@react-three/fiber";
import { latLngToScene } from "@/lib/geo";
import { arcPoints, type RouteSeg } from "@/lib/migrationRoutes";

interface Props {
  segs: RouteSeg[];
  groupColors: Record<string, string>;
  /** 選到的部落（其他部落的路線淡化） */
  selectedTribeId: string | null;
  selectedSegId: string | null;
  onPick: (seg: RouteSeg) => void;
}

const FALLBACK = "#5c6b74";
const R_LINE = 0.02, R_PICK = 0.05;
const ARROW = new THREE.ConeGeometry(0.07, 0.17, 10);
const DOT = new THREE.SphereGeometry(0.04, 12, 8);
const PICK_MAT = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
const UP = new THREE.Vector3(0, 1, 0);
/** 虛線用的透明度貼圖：左半實、右半透明，沿管長重複 */
let dashMap: THREE.DataTexture | null = null;
function dashTexture() {
  if (!dashMap) {
    dashMap = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255, 0, 0, 0, 255]), 2, 1, THREE.RGBAFormat);
    dashMap.wrapS = THREE.RepeatWrapping;
    dashMap.magFilter = THREE.NearestFilter;
    dashMap.minFilter = THREE.NearestFilter;
    dashMap.needsUpdate = true;
  }
  return dashMap;
}

const Route = memo(function Route({ seg, color, on, dim, onPick }: { seg: RouteSeg; color: string; on: boolean; dim: boolean; onPick: (s: RouteSeg) => void }) {
  const { curve, pick, tip, tan, from } = useMemo(() => {
    const lift = (p: { lat: number; lng: number }): [number, number, number] => { const [x, y, z] = latLngToScene(p.lat, p.lng); return [x, y + 0.03, z]; };
    const c = new THREE.CatmullRomCurve3(arcPoints(lift(seg.m.from), lift(seg.m.to)).map((p) => new THREE.Vector3(...p)));
    return { curve: c, pick: new THREE.TubeGeometry(c, 24, R_PICK, 4, false), tip: c.getPointAt(1), tan: c.getTangentAt(1), from: c.getPointAt(0) };
  }, [seg]);
  const line = useMemo(() => new THREE.TubeGeometry(curve, 48, on ? R_LINE * 1.7 : R_LINE, 5, false), [curve, on]);
  useEffect(() => () => line.dispose(), [line]);
  useEffect(() => () => pick.dispose(), [pick]);
  const dashes = Math.max(4, Math.round(curve.getLength() / 0.12));
  const mat = useMemo(() => {
    const m = new THREE.MeshBasicMaterial({ color, transparent: dim, opacity: dim ? 0.4 : 1 });
    if (seg.dashed) {
      const t = dashTexture().clone();
      t.repeat.set(dashes, 1);
      t.needsUpdate = true;
      m.alphaMap = t; m.alphaTest = 0.5;
    }
    return m;
  }, [color, dim, seg.dashed, dashes]);
  useEffect(() => () => { mat.alphaMap?.dispose(); mat.dispose(); }, [mat]);
  const quat = useMemo(() => new THREE.Quaternion().setFromUnitVectors(UP, tan), [tan]);
  const k = on ? 1.5 : 1;
  const click = (e: ThreeEvent<MouseEvent>) => { if (e.delta > 4) return; e.stopPropagation(); onPick(seg); };
  const over = (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); document.body.style.cursor = "pointer"; };
  const out = () => (document.body.style.cursor = "");
  return (
    <group name={`route:${seg.id}`}>
      <mesh geometry={line} material={mat} />
      <mesh geometry={pick} material={PICK_MAT} onClick={click} onPointerOver={over} onPointerOut={out} />
      <mesh geometry={ARROW} material={mat} position={tip} quaternion={quat} scale={k} onClick={click} onPointerOver={over} onPointerOut={out} />
      <mesh geometry={DOT} material={mat} position={from} scale={k} />
    </group>
  );
});

export default function MigrationRoutes({ segs, groupColors, selectedTribeId, selectedSegId, onPick }: Props) {
  return (
    <group>
      {segs.map((s) => (
        <Route key={s.id} seg={s} color={groupColors[s.groupId] ?? FALLBACK} on={s.id === selectedSegId} dim={!!selectedTribeId && s.tribeId !== selectedTribeId} onPick={onPick} />
      ))}
    </group>
  );
}
