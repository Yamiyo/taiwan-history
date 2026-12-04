"use client";
import { useState } from "react";
import { INVENTIONS, gapYears, inventionsInRange, regionName, type Invention } from "@/lib/inventions";
import { WORLD_ERAS, currentRow } from "@/lib/worldEras";
import { ERAS, formatYear } from "@/lib/timeline";

const eraColor = (id: string) => ERAS.find((e) => e.id === id)?.color ?? ERAS[0].color;
const yr = (i: Invention) => `${i.approx ? "約" : ""}${formatYear(i.year)}`;
const AXIS_MAX = 2030;
const TICKS = [0, 500, 1000, 1500, 2000];

function Sources({ inv }: { inv: Invention }) {
  return (
    <ul className="iv-src">
      {inv.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.scope === "taiwan" ? "台灣：" : "世界："}{s.title}</a></li>)}
    </ul>
  );
}

function Detail({ inv }: { inv: Invention }) {
  const gap = gapYears(inv);
  return (
    <div className="wp-detail" role="region" aria-label="發明詳情">
      <h3>{inv.emoji} {inv.name}<small lang="en"> {inv.name_en}</small></h3>
      <div className="wp-yrs">{yr(inv)}・{regionName(inv)}</div>
      <p>{inv.summary}</p>
      <p><b>到台灣：</b>{inv.taiwan.year == null ? "未查到可靠年份。" : `${inv.taiwan.approx ? "約" : ""}${inv.taiwan.year} 年（相隔${inv.taiwan.approx ? "約" : ""} ${gap} 年）。`}{inv.taiwan.note}</p>
      <Sources inv={inv} />
    </div>
  );
}

/** 「發明與科技」：每個台灣時代列出該時間範圍內世界的重大發明；「先進與落後」：每項發明一條線，從最早出現拉到到台灣。 */
export default function InventionsView({ mode, eraId, year }: { mode: "tech" | "gap"; eraId: string; year: number }) {
  const [pick, setPick] = useState<string | null>(null);
  const picked = INVENTIONS.find((i) => i.id === pick) ?? null;
  const cur = currentRow(eraId, year);
  const toggle = (id: string) => setPick(pick === id ? null : id);

  if (mode === "tech") {
    return (
      <div className="iv">
        <ol className="iv-rows">
          {WORLD_ERAS.rows.map((row) => {
            const list = inventionsInRange(row.start, row.end);
            return (
              <li key={row.id} className={cur?.id === row.id ? "cur" : ""} style={{ borderLeftColor: eraColor(row.eraId) }}>
                <div className="iv-era"><b>{row.label}</b><span>{row.years}</span></div>
                {list.length === 0 ? <p className="iv-none">這段期間本表沒有列入的重大發明。</p> : (
                  <ul className="iv-chips">
                    {list.map((i) => (
                      <li key={i.id}>
                        <button className={pick === i.id ? "on" : ""} aria-pressed={pick === i.id} onClick={() => toggle(i.id)}>
                          <span aria-hidden="true">{i.emoji}</span> <b>{i.name}</b> <small>{yr(i)}・{regionName(i)}</small>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
        {picked ? <Detail inv={picked} /> : <p className="wp-hint">點任一項發明，看它何時到台灣與來源。</p>}
      </div>
    );
  }

  const withTw = INVENTIONS.filter((i) => i.taiwan.year != null);
  const without = INVENTIONS.filter((i) => i.taiwan.year == null);
  const pct = (y: number) => `${(Math.max(0, y) / AXIS_MAX) * 100}%`;
  return (
    <div className="iv">
      <p className="wp-hint">每條線從「最早出現」（圓點）拉到「到台灣」（方塊），線越長，差距越大。</p>
      <div className="iv-axis" aria-hidden="true">{TICKS.map((t) => <span key={t} style={{ left: pct(t) }}>{t}</span>)}</div>
      <ul className="iv-gap">
        {withTw.map((i) => {
          const g = gapYears(i)!;
          const a = Math.max(0, i.year), b = i.taiwan.year!;
          return (
            <li key={i.id}>
              <button className={pick === i.id ? "on" : ""} aria-pressed={pick === i.id} onClick={() => toggle(i.id)}>
                <span className="iv-lab"><span aria-hidden="true">{i.emoji}</span> <b>{i.name}</b> <small>{yr(i)} → {i.taiwan.approx ? "約" : ""}{b}・差 {g} 年</small></span>
                <svg className="iv-track" viewBox="0 0 1000 14" preserveAspectRatio="none" role="img" aria-label={`${i.name}：${yr(i)}出現，${b} 年到台灣，相差 ${g} 年`}>
                  {TICKS.map((t) => <line key={t} x1={(t / AXIS_MAX) * 1000} x2={(t / AXIS_MAX) * 1000} y1="0" y2="14" className="grid" />)}
                  <line x1={(a / AXIS_MAX) * 1000} x2={(b / AXIS_MAX) * 1000} y1="7" y2="7" className="bar" />
                  <circle cx={(a / AXIS_MAX) * 1000} cy="7" r="5" className="from" vectorEffect="non-scaling-stroke" />
                  <rect x={(b / AXIS_MAX) * 1000 - 5} y="2" width="10" height="10" className="to" />
                </svg>
              </button>
            </li>
          );
        })}
      </ul>
      {without.length > 0 && (
        <details className="iv-null">
          <summary>{without.length} 項「到台灣」的年份未查到可靠資料，沒有畫線</summary>
          <p>{without.map((i) => i.name).join("、")}</p>
        </details>
      )}
      {picked ? <Detail inv={picked} /> : null}
      <p className="wp-note">橫軸為公元年份（0–2030），縱向每列是一項發明。</p>
    </div>
  );
}
