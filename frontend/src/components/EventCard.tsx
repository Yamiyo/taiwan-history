"use client";
import type { HistoryEvent } from "@/lib/events";
import type { Diorama, DioramaKind } from "@/lib/dioramas";
import WorldTable from "./WorldTable";
import CasualtyPanel from "./CasualtyPanel";
import { casualtiesOf } from "@/lib/casualties";

/** 卡片：歷史事件。主要內容在上，英文摘要與來源收進「更多」以免擁擠 */
export default function EventCard({ ev, eraColor, diorama, onDiorama, onOpenWorld }: { ev: HistoryEvent; eraColor: string; diorama?: Diorama; onDiorama: (id: DioramaKind) => void; onOpenWorld: () => void }) {
  const major = ev.severity === "major";
  return (
    <article className={`dos${major ? " major" : ""}`} style={{ "--era": eraColor } as React.CSSProperties}>
      <header className="dos-head">
        <p className="dos-year">{ev.year_label}</p>
        <h2 className="dos-title">{ev.title}</h2>
        <p className="dos-en" lang="en">{ev.title_en}</p>
        {major && <span className="seal-stamp">重大事件</span>}
      </header>
      <ul className="dos-tags">
        {ev.category && <li className="cat">{ev.category}</li>}
        <li>{ev.sub_era ? `${ev.era}・${ev.sub_era}` : ev.era}</li>
        <li>{ev.location}</li>
      </ul>
      <div className="dos-body">
        <p>{ev.summary}</p>
        {ev.aka.length > 0 && <p className="dos-aka">也稱作{ev.aka.join("、")}</p>}
      </div>

      {casualtiesOf(ev.id) && <CasualtyPanel data={casualtiesOf(ev.id)!} />}

      {diorama && (
        <button className="clay-callout" onClick={() => onDiorama(diorama.id)}>
          <span className="clay-callout-blob" aria-hidden="true" />
          <span><b>到地圖上看「{diorama.name}」</b><small>{diorama.description}</small></span>
        </button>
      )}

      {ev.reflection && (
        <aside className="dos-think">
          <h3>想一想</h3>
          <p>{ev.reflection}</p>
        </aside>
      )}
      <WorldTable year={ev.year} onOpen={onOpenWorld} />
      {ev.photos.map((ph) => (
        <figure key={ph.url} className="dos-photo">
          {/* 外連 Wikimedia Commons，不下載進 repo；懶載入 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ph.url} alt={`${ev.title}：${ph.attribution}`} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
          <figcaption>
            {ph.imagined && <b>後人想像畫，非當時紀錄。</b>} {ph.attribution}。授權：
            <a href={ph.license_url} target="_blank" rel="noopener noreferrer">{ph.license}</a>，
            <a href={ph.file_page} target="_blank" rel="noopener noreferrer">Commons 檔案頁</a>
          </figcaption>
        </figure>
      ))}
      <details className="dos-more">
        <summary>英文摘要與資料來源</summary>
        <p lang="en">{ev.summary_en}</p>
        {ev.sources.length > 0 && <ul>{ev.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></li>)}</ul>}
      </details>
    </article>
  );
}
