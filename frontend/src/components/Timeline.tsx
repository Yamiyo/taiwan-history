"use client";
import { useCallback, useEffect, useRef } from "react";
import { ERAS, ERA_LEFTS, TOTAL_WIDTH, formatYear, yearToX } from "@/lib/timeline";
import type { HistoryEvent } from "@/lib/events";

type Props = { events: HistoryEvent[]; selectedId: string; onSelect: (id: string) => void };
const PAD = 60; // 兩端留白，讓第一／最後事件可置中

export default function Timeline({ events, selectedId, onSelect }: Props) {
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const idx = Math.max(0, events.findIndex((e) => e.id === selectedId));

  const go = useCallback((d: number) => {
    const n = events[Math.min(events.length - 1, Math.max(0, idx + d))];
    if (n) onSelect(n.id);
  }, [events, idx, onSelect]);

  // 選中事件後，把它捲到中央；偏好減少動態時不做平滑動畫
  useEffect(() => {
    const el = scroller.current, ev = events[idx];
    if (!el || !ev) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: PAD + yearToX(ev.year) - el.clientWidth / 2, behavior: reduce ? "auto" : "smooth" });
  }, [idx, events]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.preventDefault();
      go(e.key === "ArrowRight" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  return (
    <section className="tl" role="region" aria-label="台灣歷史時間軸">
      <button className="tl-arrow" aria-label="上一個事件" onClick={() => go(-1)} disabled={idx === 0}>‹</button>
      <div
        ref={scroller}
        className="tl-scroll"
        tabIndex={0}
        aria-label="時間軸，可拖拉捲動，按左右方向鍵切換事件"
        onPointerDown={(e) => {
          const el = scroller.current!;
          drag.current = { x: e.clientX, left: el.scrollLeft, moved: false };
          el.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 5) d.moved = true;
          if (d.moved) scroller.current!.scrollLeft = d.left - dx;
        }}
        onPointerUp={(e) => {
          scroller.current!.releasePointerCapture(e.pointerId);
          // 拖拉結束的 click 要被忽略，下一個 tick 再清除旗標
          setTimeout(() => { drag.current = null; }, 0);
        }}
        onPointerCancel={() => { drag.current = null; }}
      >
        <div className="tl-track" style={{ width: TOTAL_WIDTH + PAD * 2 }}>
          {ERAS.map((e, i) => (
            <div key={e.id} className="tl-era" style={{ left: PAD + ERA_LEFTS[i], width: e.width, background: e.color }}>
              <span>{e.name}</span>
            </div>
          ))}
          <div className="tl-axis" />
          {events.map((e, i) => {
            const on = e.id === selectedId;
            return (
              <button
                key={e.id}
                className={`tl-dot${e.severity === "major" ? " major" : ""}${on ? " on" : ""}${i % 2 ? " low" : ""}`}
                style={{ left: PAD + yearToX(e.year) }}
                aria-label={`${formatYear(e.year)}：${e.title}${e.severity === "major" ? "（重大事件）" : ""}`}
                aria-current={on ? "true" : undefined}
                onClick={() => { if (!drag.current?.moved) onSelect(e.id); }}
              >
                <i className="tl-mark">{e.severity === "major" ? "印" : ""}</i>
                <span className="tl-label">{formatYear(e.year)}<br />{e.title}</span>
              </button>
            );
          })}
        </div>
      </div>
      <button className="tl-arrow" aria-label="下一個事件" onClick={() => go(1)} disabled={idx === events.length - 1}>›</button>
    </section>
  );
}
