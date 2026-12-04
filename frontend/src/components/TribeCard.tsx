"use client";
import type { Tribe, IndigenousGroup } from "@/lib/indigenous";
import { SourceList } from "./TerritoryCard";

/** 卷宗：部落 */
export default function TribeCard({ tribe, group, onViewGroup }: { tribe: Tribe; group: IndigenousGroup; onViewGroup: () => void }) {
  return (
    <article className="dos" style={{ "--era": group.territory_color } as React.CSSProperties}>
      <header className="dos-head">
        <p className="dos-year">{group.name}</p>
        <h2 className="dos-title">{tribe.name}</h2>
        <p className="dos-en" lang="en">{tribe.name_native}</p>
      </header>
      <dl className="dos-facts">
        <div><dt>族群</dt><dd><button className="link" onClick={onViewGroup}>{group.name}</button></dd></div>
        <div><dt>位置</dt><dd>{tribe.region}</dd></div>
        <div><dt>現況</dt><dd>{tribe.still_exists ? "部落仍在" : "已無同名部落"}</dd></div>
      </dl>
      <div className="dos-body"><p>{tribe.description}</p></div>

      {tribe.name_historic && tribe.name_historic.length > 0 && (
        <section className="dos-section"><h3>文獻中的寫法</h3><p>{tribe.name_historic.join("、")}</p></section>
      )}
      {tribe.notable_events && tribe.notable_events.length > 0 && (
        <section className="dos-section">
          <h3>大事</h3>
          <ol className="dos-chron">
            {tribe.notable_events.map((e) => <li key={e.year + e.event}><b>{e.year}</b><span>{e.event}。{e.description}</span></li>)}
          </ol>
        </section>
      )}
      {tribe.migration_history && <section className="dos-section"><h3>遷徙</h3><p>{tribe.migration_history}</p></section>}
      {tribe.migrations && tribe.migrations.length > 0 && (
        <section className="dos-section">
          <h3>遷徙路線</h3>
          <ol className="dos-chron">
            {tribe.migrations.map((m, i) => (
              <li key={i}>
                <b>{m.period}{m.approximate ? "（約）" : ""}</b>
                <span>{m.from.name} → {m.to.name}。{m.reason}</span>
              </li>
            ))}
          </ol>
        </section>
      )}
      {tribe.location_note && <p className="dos-note"><small>{tribe.location_note}</small></p>}
      {(tribe.notable_practices?.length || tribe.cultural_sites?.length) ? (
        <section className="dos-section">
          <h3>文化與地點</h3>
          <p>{[...(tribe.notable_practices ?? []), ...(tribe.cultural_sites ?? [])].join("、")}</p>
        </section>
      ) : null}
      <SourceList list={tribe.sources} />
    </article>
  );
}
