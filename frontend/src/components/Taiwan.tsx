"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

// 佔位：之後換成 Blender 匯出的 glTF（public/models/）
export default function Taiwan() {
  return (
    <Canvas camera={{ position: [0, 4, 6], fov: 45 }}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 5, 2]} intensity={1.2} />
      <mesh scale={[1, 1.9, 0.5]} rotation={[0, 0, -0.25]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshStandardMaterial color="#3BA99C" flatShading />
      </mesh>
      <OrbitControls enablePan={false} />
    </Canvas>
  );
}
