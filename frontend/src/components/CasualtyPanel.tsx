"use client";
import { CASUALTY_TITLE, type Casualties } from "@/lib/casualties";

/** 事件卡片中的傷亡統計：依對象分列；尚未對照原始史料的數字標「待核對」 */
export default function CasualtyPanel({ data }: { data: Casualties }) {
  const unchecked = data.rows.some((r) => r.stats.some((s) => !s.checked));
  return (
    <section className={`toll ${data.kind}`} aria-label={CASUALTY_TITLE[data.kind]}>
      <h3>{CASUALTY_TITLE[data.kind]}</h3>
      {data.rows.map((r) => (
        <div key={r.who} className="toll-row">
          <p className="toll-who">{r.who}</p>
          <dl className="toll-stats">
            {r.stats.map((s) => (
              <div key={s.label} className={s.checked ? "" : "unchecked"}>
                <dt>{s.label}{!s.checked && <span className="toll-flag">待核對</span>}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
      {data.note && <p className="toll-note">{data.note}</p>}
      {unchecked && <p className="toll-note">標「待核對」的數字還沒有對照原始史料，引用前請先查證。</p>}
    </section>
  );
}
