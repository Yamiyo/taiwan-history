"use client";
import type { Source, Territory } from "@/lib/territories";

export function SourceList({ list }: { list: Source[] }) {
  if (!list.length) return null;
  return (
    <section className="dos-sources">
      <h3>資料來源</h3>
      <ul>
        {list.map((s, i) => (
          <li key={s.url ?? i}>
            {s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a> : s.title}
            {s.author && <span className="dos-muted">，{s.author}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** 卷宗：某時代的勢力範圍（統治者、據點與當時地名） */
export default function TerritoryCard({ territory: t }: { territory: Territory }) {
  return (
    <article className="dos" style={{ "--era": t.color } as React.CSSProperties}>
      <header className="dos-head">
        <p className="dos-year">{t.year_start}–{t.year_end}</p>
        <h2 className="dos-title">{t.name}</h2>
        <p className="dos-en" lang={t.name_local ? undefined : "en"}>{t.name_local ?? t.name_en}</p>
      </header>
      <dl className="dos-facts">
        <div><dt>統治者</dt><dd>{t.ruler}</dd></div>
        {t.capital && <div><dt>治所</dt><dd>{t.capital}</dd></div>}
      </dl>
      <div className="dos-body"><p>{t.description}</p></div>

      {t.places && t.places.length > 0 && (
        <section className="dos-section">
          <h3>當時的地名</h3>
          <table className="dos-places">
            <thead><tr><th scope="col">當時</th><th scope="col">今日</th></tr></thead>
            <tbody>
              {t.places.map((p) => (
                <tr key={p.name}>
                  <th scope="row">{p.name}{p.name_local && <small lang="en">{p.name_local}</small>}</th>
                  <td>{p.modern}{p.note && <small>{p.note}</small>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {t.subdivisions && t.subdivisions.length > 0 && (
        <section className="dos-section">
          <h3>下轄區域</h3>
          <p>{t.subdivisions.map((s) => s.name).join("、")}</p>
        </section>
      )}

      {t.approximate && <p className="dos-note">地圖上的範圍為示意，不是精確邊界。</p>}
      <SourceList list={t.sources} />
    </article>
  );
}
