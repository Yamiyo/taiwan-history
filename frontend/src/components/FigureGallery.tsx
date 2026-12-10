"use client";
// 角色圖鑑：把 Q 版公仔放大展示（可拖曳轉動），附服裝重點與出現的場景。
// 只在打開時才建立第二個 WebGL 畫面；關掉就整個卸載。
import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Figure } from "./Figure";
import { FIGURES, type FigureId } from "@/lib/figures";
import { DIORAMAS, type DioramaKind } from "@/lib/dioramas";
import { ERAS } from "@/lib/timeline";

type Props = { initial?: FigureId; onClose: () => void; onScene?: (id: DioramaKind) => void };

export default function FigureGallery({ initial, onClose, onScene }: Props) {
  const [cur, setCur] = useState<FigureId>(initial ?? FIGURES[0].id);
  const meta = FIGURES.find((f) => f.id === cur)!;
  const scene = meta.scene ? DIORAMAS.find((d) => d.id === meta.scene) : undefined;
  const closeBtn = useRef<HTMLButtonElement>(null);
  const info = useRef<HTMLDivElement>(null);
  // 點角色後說明（含「尚待查證」提示）回到最上面，不停在角色清單的位置
  const pick = (id: FigureId) => { setCur(id); info.current?.scrollTo({ top: 0 }); };
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    closeBtn.current?.focus();
    const on = (e: KeyboardEvent) => { if (e.key === "Escape") close.current(); };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);
  // 依時代分組
  const groups = ERAS.map((e) => ({ era: e, list: FIGURES.filter((f) => f.era_id === e.id) })).filter((g) => g.list.length);
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <aside className="fg" role="dialog" aria-label="角色圖鑑">
      <header className="eg-head">
        <h2 className="fg-title">角色圖鑑</h2>
        <button ref={closeBtn} className="icon-btn" onClick={onClose} aria-label="關閉角色圖鑑">×</button>
      </header>
      <div className="fg-body">
        <div className="fg-stage" aria-label={`${meta.name}的公仔，可拖曳轉動`}>
          <Canvas camera={{ position: [0, 0.24, 0.95], fov: 30 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }} onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); gl.toneMapping = THREE.NeutralToneMapping; }} shadows>
            <hemisphereLight args={["#fff4e6", "#7fa6ad", 1.3]} />
            <directionalLight position={[-1.5, 2.5, 2]} intensity={2.1} color="#fff1dc" castShadow />
            <directionalLight position={[1.5, 1, -1.5]} intensity={0.7} color="#cfe6ff" />
            <Figure key={cur} id={cur} base s={1.15} />
            <ContactShadows position={[0, 0, 0]} opacity={0.35} scale={0.8} blur={2.4} far={0.4} />
            <OrbitControls target={[0, 0.16, 0]} enablePan={false} minDistance={0.5} maxDistance={1.6} minPolarAngle={0.6} maxPolarAngle={1.65} autoRotate={!reduce} autoRotateSpeed={1.2} />
          </Canvas>
          <p className="fg-hint">拖曳可以轉動公仔</p>
        </div>
        <div className="fg-info" ref={info}>
          <p className="hero-years">{meta.era}</p>
          <h3 className="fg-name">{meta.name}</h3>
          {/* 「待查證」提示緊接在名稱下，手機的小欄位也看得到 */}
          {meta.unverified && <p className="fg-flag">服飾細節尚待查證：各族、各部落的傳統服飾差異很大，這裡是簡化的示意。</p>}
          <p className="fg-note">{meta.note}</p>
          <h4>造型重點</h4>
          <ul className="fg-outfit">{meta.outfit.map((o) => <li key={o}>{o}</li>)}</ul>
          {scene && onScene && <button className="btn-soft" onClick={() => { onScene(scene.id); onClose(); }}>到地圖上看「{scene.name}」</button>}
          <nav className="fg-list" aria-label="選擇角色">
            {groups.map(({ era, list }) => (
              <div key={era.id} className="fg-group">
                <span className="fg-era" style={{ "--c": era.color } as React.CSSProperties}>{era.name}</span>
                <div className="fg-chips">
                  {list.map((f) => <button key={f.id} className={f.id === cur ? "on" : ""} aria-pressed={f.id === cur} onClick={() => pick(f.id)}>{f.name}</button>)}
                </div>
              </div>
            ))}
          </nav>
          <p className="eg-note">公仔是依常見圖像與文獻描述簡化的示意造型，不是特定人物的真實樣貌。</p>
        </div>
      </div>
    </aside>
  );
}
