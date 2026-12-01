"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Timeline from "@/components/Timeline";
import { EVENTS } from "@/lib/events";
import { formatYear } from "@/lib/timeline";

const Taiwan = dynamic(() => import("@/components/Taiwan"), { ssr: false });

export default function Home() {
  const [selectedId, setSelectedId] = useState(EVENTS[0].id);
  const [mode, setMode] = useState<"normal" | "solemn">("normal");
  const ev = EVENTS.find((e) => e.id === selectedId)!;
  useEffect(() => {
    document.documentElement.dataset.mode = mode;
  }, [mode]);
  // 選事件時自動切模式；之後仍可用按鈕手動切換
  const select = (id: string) => {
    setSelectedId(id);
    setMode(EVENTS.find((e) => e.id === id)?.severity === "major" ? "solemn" : "normal");
  };
  // 支援 ?e=事件id 直接開啟指定事件（分享連結與截圖驗證用）
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("e");
    if (id && EVENTS.some((x) => x.id === id)) select(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <main className="page">
      <header className="header">
        <h1 style={{ margin: 0 }}>Q版台灣歷史</h1>
        <button className="btn" onClick={() => setMode(mode === "normal" ? "solemn" : "normal")}>
          切換模式：{mode === "normal" ? "平常" : "嚴肅"}
        </button>
      </header>
      <section className="stage">
        {/* 古地圖經緯線（SVG pattern，比 CSS repeating-gradient 省繪製） */}
        <svg className="graticule" aria-hidden="true">
          <defs><pattern id="grat" width="72" height="72" patternUnits="userSpaceOnUse"><path d="M72 0H0V72" fill="none" stroke="currentColor" strokeWidth="1" /></pattern></defs>
          <rect width="100%" height="100%" fill="url(#grat)" />
        </svg>
        {/* 古地圖羅盤玫瑰（內嵌 SVG，自繪無版權問題） */}
        <svg className="compass" viewBox="-50 -50 100 100" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth=".8">
            <circle r="36" /><circle r="28" strokeDasharray="1 2" />
            <path d="M0-48 6-6 48 0 6 6 0 48-6 6-48 0-6-6Z" fill="currentColor" fillOpacity=".35" />
            <path d="M-26-26 0-4 26-26 4 0 26 26 0 4-26 26-4 0Z" strokeWidth=".5" />
          </g>
          <text x="-3" y="-40" fontSize="8" fill="currentColor">N</text>
        </svg>
        <Taiwan selectedId={selectedId} onSelect={select} />
        <article className={`card${ev.severity === "major" ? " major" : ""}`} aria-live="polite">
          <h2>{ev.title}{ev.severity === "major" && <span className="stamp">重大事件</span>}</h2>
          <div className="meta">{formatYear(ev.year)}・{ev.era}</div>
          <p>{ev.summary}</p>
          <ul>
            {ev.sources.map((s) => (
              <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></li>
            ))}
          </ul>
        </article>
      </section>
      <Timeline events={EVENTS} selectedId={selectedId} onSelect={select} />
    </main>
  );
}
