"use client";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { ThreeEvent } from "@react-three/fiber";
import type { Tribe } from "@/lib/indigenous";
import { latLngToScene } from "@/lib/geo";

interface Props {
  tribes: Tribe[];
  groupColors: Record<string, string>;
  selectedId: string | null;
  /** 這個時代有資料的部落：標亮並放大；其他稍微淡化（沒有任何部落有資料時不淡化） */
  activeIds?: ReadonlySet<string>;
  onSelect: (id: string) => void;
}

const FALLBACK = "#5c6b74";
const DIM = new THREE.Color("#cfc8bb");

/**
 * 部落標記（圓柱家屋柱 + 圓錐屋頂）。
 * 用兩個 InstancedMesh 一次畫出全部部落（約 90 個，只有 2 次 draw call），選中的那一個放大並加光環。
 * 不再每個部落各自一個 useFrame，手機開啟部落圖層也不會拖慢。
 */
export default function TribeMarkers({ tribes, groupColors, selectedId, activeIds, onSelect }: Props) {
  const posts = useRef<THREE.InstancedMesh>(null);
  const roofs = useRef<THREE.InstancedMesh>(null);
  const spots = useMemo(() => tribes.map((t) => latLngToScene(t.location.lat, t.location.lng)), [tribes]);

  useLayoutEffect(() => {
    const p = posts.current, r = roofs.current;
    if (!p || !r) return;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), pos = new THREE.Vector3(), c = new THREE.Color();
    tribes.forEach((t, i) => {
      const lit = !!activeIds?.size;
      const on = !lit || activeIds!.has(t.id);
      const k = t.id === selectedId ? 1.5 : lit && on ? 1.25 : lit ? 0.8 : 1;
      const [x, y, z] = spots[i];
      s.set(k, k, k);
      m.compose(pos.set(x, y + 0.08 * k, z), q, s); p.setMatrixAt(i, m);
      m.compose(pos.set(x, y + 0.2 * k, z), q, s); r.setMatrixAt(i, m);
      c.set(groupColors[t.group_id] ?? FALLBACK);
      if (!on && t.id !== selectedId) c.lerp(DIM, 0.6);
      p.setColorAt(i, c); r.setColorAt(i, c);
    });
    for (const im of [p, r]) {
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.computeBoundingSphere();
    }
  }, [tribes, spots, groupColors, selectedId, activeIds]);

  const pick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (e.instanceId != null && tribes[e.instanceId]) onSelect(tribes[e.instanceId].id);
  };
  const over = () => (document.body.style.cursor = "pointer");
  const out = () => (document.body.style.cursor = "");

  const selIdx = selectedId ? tribes.findIndex((t) => t.id === selectedId) : -1;
  const sel = selIdx >= 0 ? spots[selIdx] : null;
  const selColor = selIdx >= 0 ? groupColors[tribes[selIdx].group_id] ?? FALLBACK : FALLBACK;

  return (
    <group>
      <instancedMesh key={`p${tribes.length}`} ref={posts} args={[undefined, undefined, tribes.length]} onClick={pick} onPointerOver={over} onPointerOut={out}>
        <cylinderGeometry args={[0.025, 0.025, 0.16, 8]} />
        <meshStandardMaterial />
      </instancedMesh>
      <instancedMesh key={`r${tribes.length}`} ref={roofs} args={[undefined, undefined, tribes.length]} onClick={pick} onPointerOver={over} onPointerOut={out}>
        <coneGeometry args={[0.08, 0.08, 8]} />
        <meshStandardMaterial />
      </instancedMesh>
      {sel && (
        <mesh position={[sel[0], sel[1] + 0.01, sel[2]]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.12, 0.15, 16]} />
          <meshBasicMaterial color={selColor} transparent opacity={0.5} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
}
