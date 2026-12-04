"use client";
import { useEffect, useRef, useState } from "react";
import { ERAS, ROC_SUBS, eraById, formatYear, topEraOf } from "@/lib/timeline";
import { guideOf } from "@/lib/eraGuides";

type Props = { eraId: string; onClose: () => void; onEra?: (id: string) => void };

/** 「時代重點」：每個時代怎麼開始、建設了什麼、失去了什麼、正負面影響、關鍵問答與如何結束 */
export default function EraPanel({ eraId, onClose, onEra }: Props) {
  const [cur, setCur] = useState(eraId);
  useEffect(() => setCur(eraId), [eraId]);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    closeBtn.current?.focus();
    const on = (e: KeyboardEvent) => { if (e.key === "Escape") close.current(); };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);
  const era = eraById(cur) ?? ERAS[0];
  const top = topEraOf(era.id) ?? ERAS[0];
  const g = guideOf(era.id);
  const years = `${formatYear(era.start)} – ${era.end >= 2030 ? "今" : formatYear(era.end)}`;

  const List = ({ title, items, tone }: { title: string; items: string[]; tone: string }) => (
    <section className={`eg-box ${tone}`}>
      <h3>{title}</h3>
      {items.length ? <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul> : <p className="eg-empty">尚無整理。</p>}
    </section>
  );

  return (
    <aside className="eg" role="dialog" aria-label="時代重點" style={{ "--era": era.color } as React.CSSProperties}>
      <header className="eg-head">
        <div className="eg-tabs" role="tablist" aria-label="選擇時代">
          {ERAS.map((e) => (
            <button key={e.id} role="tab" aria-selected={e.id === top.id} className={e.id === top.id ? "on" : ""} style={{ "--c": e.color } as React.CSSProperties} onClick={() => setCur(e.id)}>{e.name}</button>
          ))}
          {top.subs && ROC_SUBS.map((s) => (
            <button key={s.id} role="tab" aria-selected={s.id === cur} className={s.id === cur ? "on" : ""} style={{ "--c": s.color } as React.CSSProperties} onClick={() => setCur(s.id)}>└ {s.name}</button>
          ))}
        </div>
        <button ref={closeBtn} className="icon-btn" onClick={onClose} aria-label="關閉時代重點">×</button>
      </header>

      <div className="eg-body">
        <div className="eg-title">
          <p className="hero-years">{years}</p>
          <h2>{era.name}</h2>
          {g && <p className="eg-line">{g.one_line}</p>}
          {onEra && cur !== eraId && <button className="btn-soft" onClick={() => { onEra(cur); onClose(); }}>到地圖上看這個時代</button>}
        </div>

        {g ? (
          <div className="eg-grid">
            <div className="eg-col">
              <section className="eg-box">
                <h3>怎麼開始的</h3>
                <p>{g.start}</p>
              </section>
              <section className="eg-box qa">
                <h3>關鍵問答</h3>
                {g.qa.map((x, i) => (
                  <details key={x.q} open={i === 0}>
                    <summary>{x.q}</summary>
                    <p>{x.a}</p>
                  </details>
                ))}
              </section>
              <section className="eg-box">
                <h3>怎麼結束的</h3>
                <p>{g.end}</p>
              </section>
            </div>
            <div className="eg-col">
              <List title="建設與新事物" items={g.built} tone="built" />
              <List title="被破壞或失去的" items={g.lost} tone="lost" />
              <List title="常見的正面評價" items={g.positive} tone="good" />
              <List title="常見的負面評價與爭議" items={g.negative} tone="bad" />
              <p className="eg-note">正面、負面是常見的評價方向；不同族群、世代與立場的人，對同一段歷史可能有很不一樣的感受。</p>
            </div>
          </div>
        ) : <p className="eg-empty">這個時代的重點還沒整理。</p>}
      </div>
    </aside>
  );
}
