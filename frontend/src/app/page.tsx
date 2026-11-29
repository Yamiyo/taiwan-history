"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import events from "@/data/events.json";

const Taiwan = dynamic(() => import("@/components/Taiwan"), { ssr: false });

export default function Home() {
  const [mode, setMode] = useState<"normal" | "solemn">("normal");
  const [sel, setSel] = useState(events[0].id);
  useEffect(() => {
    document.documentElement.dataset.mode = mode;
  }, [mode]);
  return (
    <main className="page">
      <header className="header">
        <h1 style={{ margin: 0 }}>Q版台灣歷史</h1>
        <button className="btn" onClick={() => setMode(mode === "normal" ? "solemn" : "normal")}>
          切換模式：{mode === "normal" ? "平常" : "嚴肅"}
        </button>
      </header>
      <section className="stage">
        <Taiwan />
      </section>
      <nav className="timeline">
        {events.map((e) => (
          <button
            key={e.id}
            className="tick"
            aria-pressed={sel === e.id}
            onClick={() => {
              setSel(e.id);
              setMode(e.severity === "major" ? "solemn" : "normal");
            }}
          >
            {e.year} {e.title}
          </button>
        ))}
      </nav>
    </main>
  );
}
