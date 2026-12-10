"use client";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { ALL, ERAS, ERA_LEFTS, TOTAL_WIDTH, eraIdAtX, eventsInEra, formatYear, scrollArrived, stepEvent, yearToX } from "@/lib/timeline";
import type { HistoryEvent } from "@/lib/events";

type Props = {
  events: HistoryEvent[]; selectedId: string; eraId: string;
  /** 有黏土場景的事件 id（標記旁多一顆小黏土球） */
  clayIds?: string[];
  onSelect: (id: string) => void;
  /** 點時代色帶、按「全部」，或拖動時間軸跨入另一個時代時呼叫 */
  onEra: (eraId: string, source: "click" | "scroll") => void;
};
/** 篩選是該時代，或是它的子時期 */
const within = (e: { id: string; subs?: { id: string }[] }, eraId: string) => eraId === e.id || !!e.subs?.some((s) => s.id === eraId);
const PAD = 60; // 兩端留白，讓第一／最後事件可置中
const LABEL_W = 120; // 標籤寬度；同一列兩個標籤至少相隔這麼遠才顯示

/** 標籤排版：依序放上列、下列，兩列都放不下的先隱藏（滑過或聚焦時才出現），避免文字疊在一起 */
export function labelRows(xs: number[]): (0 | 1 | -1)[] {
  const last = [-Infinity, -Infinity];
  return xs.map((x) => {
    if (x - last[0] >= LABEL_W) { last[0] = x; return 0; }
    if (x - last[1] >= LABEL_W) { last[1] = x; return 1; }
    return -1;
  });
}

export default function Timeline({ events, selectedId, eraId, clayIds = [], onSelect, onEra }: Props) {
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const auto = useRef<number | null>(null); // 程式捲動的目標位置；到位、scrollend 或使用者操作前，不依捲動位置換時代
  const stopAuto = () => { auto.current = null; };
  const idx = Math.max(0, events.findIndex((e) => e.id === selectedId));
  const scoped = eraId === ALL ? events : eventsInEra(events, eraId);
  const rows = useMemo(() => labelRows(events.map((e) => yearToX(e.year))), [events]);

  const go = useCallback((d: 1 | -1) => {
    const n = stepEvent(events, selectedId, eraId, d);
    if (!n) return;
    onSelect(n.id); // 父層 select 會同步把篩選換成該事件所屬時代（「全部」模式除外）
  }, [events, selectedId, eraId, onSelect]);

  // 選中事件後，把它捲到中央；偏好減少動態時不做平滑動畫
  useEffect(() => {
    const el = scroller.current, ev = events[idx];
    if (!el || !ev) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const left = PAD + yearToX(ev.year) - el.clientWidth / 2;
    // 已在目標位置時不會有捲動事件，不能留著旗標
    auto.current = scrollArrived(el.scrollLeft, left, el.scrollWidth - el.clientWidth) ? null : left;
    el.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  }, [idx, events]);

  // 拖動時間軸：捲動中心所在的時代變了，就跟著換（「全部」模式不跟）
  const raf = useRef(0);
  const onScroll = () => {
    const el0 = scroller.current;
    if (auto.current !== null && el0) {
      if (scrollArrived(el0.scrollLeft, auto.current, el0.scrollWidth - el0.clientWidth)) auto.current = null; // 到位：之後的捲動才是使用者的
      return;
    }
    if (eraId === ALL || raf.current) return;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      const el = scroller.current;
      if (!el) return;
      const id = eraIdAtX(el.scrollLeft + el.clientWidth / 2 - PAD, eraId);
      if (id !== eraId) onEra(id, "scroll");
    });
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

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

  const hasPrev = stepEvent(events, selectedId, eraId, -1) !== null;
  const hasNext = stepEvent(events, selectedId, eraId, 1) !== null;
  return (
    <section className="tl" role="region" aria-label="台灣歷史時間軸">
      <button className="tl-arrow" aria-label="上一個事件" onClick={() => go(-1)} disabled={!hasPrev}>‹</button>
      <button className={`tl-all${eraId === ALL ? " on" : ""}`} aria-pressed={eraId === ALL} onClick={() => onEra(ALL, "click")} title="顯示全部時代的事件標點">
        全部
      </button>
      <div
        ref={scroller}
        className="tl-scroll"
        tabIndex={0}
        aria-label="時間軸，可拖拉捲動，按左右方向鍵切換事件"
        onScroll={onScroll}
        onScrollEnd={stopAuto}
        onWheel={stopAuto}
        onTouchStart={stopAuto}
        onKeyDown={stopAuto}
        onPointerDown={(e) => {
          stopAuto();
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
            <button
              key={e.id}
              className={`tl-era${within(e, eraId) ? " on" : ""}${eraId !== ALL && !within(e, eraId) ? " dim" : ""}`}
              style={{ left: PAD + ERA_LEFTS[i], width: e.width, background: e.color }}
              aria-pressed={eraId === e.id}
              aria-label={`切換到${e.name}`}
              onClick={() => { if (!drag.current?.moved) onEra(e.id, "click"); }}
            >
              <span>{e.name}</span>
            </button>
          ))}
          {ERAS.flatMap((e, i) => (e.subs ?? []).map((s, k) => {
            const left = ERA_LEFTS[i] + e.subs!.slice(0, k).reduce((n, x) => n + x.width, 0);
            return (
              <button
                key={s.id}
                className={`tl-sub${eraId === s.id ? " on" : ""}${eraId !== ALL && eraId !== s.id && eraId !== e.id ? " dim" : ""}`}
                style={{ left: PAD + left, width: s.width, background: s.color }}
                aria-pressed={eraId === s.id}
                aria-label={`切換到${e.name}的${s.name}子時期`}
                onClick={() => { if (!drag.current?.moved) onEra(s.id, "click"); }}
              >
                <span>{s.name}</span>
              </button>
            );
          }))}
          <div className="tl-axis" />
          {events.map((e, i) => {
            const on = e.id === selectedId;
            const dim = eraId !== ALL && !scoped.includes(e);
            return (
              <button
                key={e.id}
                className={`tl-dot${e.severity === "major" ? " major" : ""}${on ? " on" : ""}${rows[i] === 1 ? " low" : ""}${rows[i] === -1 ? " nolabel" : ""}${dim ? " dim" : ""}${clayIds.includes(e.id) ? " clay" : ""}`}
                style={{ left: PAD + yearToX(e.year) }}
                aria-label={`${formatYear(e.year)}：${e.title}${e.severity === "major" ? "（重大事件）" : ""}${clayIds.includes(e.id) ? "（有黏土場景）" : ""}`}
                aria-current={on ? "true" : undefined}
                onClick={() => { if (!drag.current?.moved) onSelect(e.id); }}
              >
                <i className="tl-mark">{e.severity === "major" ? "重" : ""}</i>
                <span className="tl-label"><b>{formatYear(e.year)}</b>{e.title}</span>
              </button>
            );
          })}
        </div>
      </div>
      <button className="tl-arrow" aria-label="下一個事件" onClick={() => go(1)} disabled={!hasNext}>›</button>
    </section>
  );
}
