"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Tribe } from "@/lib/indigenous";
import { latLngToScene } from "@/lib/geo";

interface TribeMarkerProps {
  tribe: Tribe;
  groupColor: string;
  selected: boolean;
  onClick: () => void;
}

export default function TribeMarker({
  tribe,
  groupColor,
  selected,
  onClick
}: TribeMarkerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [x, y, z] = latLngToScene(tribe.location.lat, tribe.location.lng);

  // 選中時放大動畫
  useFrame(() => {
    if (!groupRef.current) return;
    const targetScale = selected ? 1.5 : 1;
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.2
    );
  });

  return (
    <group
      ref={groupRef}
      position={[x, y, z]}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "")}
    >
      {/* 圓柱基座（像傳統家屋的柱子）*/}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.16, 8]} />
        <meshStandardMaterial color={groupColor} />
      </mesh>

      {/* 圓錐屋頂 */}
      <mesh position={[0, 0.2, 0]}>
        <coneGeometry args={[0.08, 0.08, 8]} />
        <meshStandardMaterial
          color={groupColor}
          emissive={selected ? groupColor : "#000000"}
          emissiveIntensity={selected ? 0.3 : 0}
        />
      </mesh>

      {/* 選中時的光環 */}
      {selected && (
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.12, 0.15, 16]} />
          <meshBasicMaterial
            color={groupColor}
            transparent
            opacity={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
}
