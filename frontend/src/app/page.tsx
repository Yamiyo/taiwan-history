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
