"use client";
import type { Tribe, IndigenousGroup, Migration } from "@/lib/indigenous";
import type { TribeEra } from "@/lib/tribeEra";
import { SourceList } from "./TerritoryCard";

export type EraInfo = { label: string; year: number; state: TribeEra; linked: { id: string; title: string; year_label: string }[] };
const PHASE = {
  fixed: "資料沒有帶年份的遷徙，標記維持原座標",
  before: "還沒有遷徙記載，標記在遷徙前的所在地",
  moving: "正在遷徙期間（位置只是起訖點之間的示意，不是史料路線）",
  after: "已完成這段遷徙，標記在遷入的地點",
} as const;

/** 卷宗：部落 */
export default function TribeCard({ tribe, group, onViewGroup, era, onEvent, routeIdx, onRoute }: { tribe: Tribe; group: IndigenousGroup; onViewGroup: () => void; era?: EraInfo; onEvent?: (id: string) => void; routeIdx?: number | null; onRoute?: (idx: number) => void }) {
  const picked = routeIdx != null ? tribe.migrations?.[routeIdx] : undefined;
  /** 這一段在地圖上的狀態：年代不詳的只在選到部落時畫（虛線）；還沒開始的（時間軸年份在起始年之前）不畫 */
  const stateOf = (m: Migration) => (m.year_start == null || m.year_end == null ? "年代不詳，地圖上以虛線畫出" : era && m.year_start > era.year ? `約 ${m.year_start} 年才開始，時間軸走到那年才會畫出` : m.approximate ? "地圖上以虛線畫出（年代或位置為約略）" : "地圖上以實線畫出");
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
      {era && (
        <section className="dos-section dos-era" aria-label="這個時代">
          <h3>這個時代：{era.label}</h3>
          {era.state.noData ? <p>資料不足：這個時代沒有這個部落的遷徙、大事或相關事件記載。</p> : (
            <ul className="dos-era-list">
              {era.state.notable.map((e) => <li key={e.year + e.event}><b>{e.year}</b> {e.event}</li>)}
              {era.state.migrationsInEra.map((m, i) => <li key={i}><b>{m.period}{m.approximate ? "（約）" : ""}</b> {m.from.name} → {m.to.name}</li>)}
              {era.state.linkedEventIds.map((id) => {
                const e = era.linked.find((x) => x.id === id);
                return e ? <li key={id}><b>{e.year_label}</b> <button className="link" onClick={() => onEvent?.(id)}>{e.title}</button></li> : null;
              })}
            </ul>
          )}
          <p className="dos-note"><small>時間軸目前在 {era.year} 年：{PHASE[era.state.phase]}。{era.state.undated > 0 ? `另有 ${era.state.undated} 段遷徙資料沒有年份（資料不足），不放上時間軸。` : ""}</small></p>
          {!tribe.still_exists && <p className="dos-note"><small>現況：已無同名部落（資料沒有記載確切消失的年份）。</small></p>}
        </section>
      )}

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
          {picked && (
            <div className="dos-route" role="status">
              <p><b>{picked.period}{picked.approximate ? "（約）" : ""}</b>　{picked.from.name} → {picked.to.name}</p>
              <p>{picked.reason}</p>
              <p className="dos-note"><small>{stateOf(picked)}。{picked.source.url ? <a href={picked.source.url} target="_blank" rel="noopener noreferrer">{picked.source.title}</a> : picked.source.title}</small></p>
            </div>
          )}
          <ol className="dos-chron">
            {tribe.migrations.map((m, i) => (
              <li key={i} className={i === routeIdx ? "on" : ""}>
                <b>{m.period}{m.approximate ? "（約）" : ""}</b>
                <span>{onRoute ? <button className="link" aria-pressed={i === routeIdx} onClick={() => onRoute(i)}>{m.from.name} → {m.to.name}</button> : <>{m.from.name} → {m.to.name}</>}。{m.reason}</span>
              </li>
            ))}
          </ol>
          <p className="dos-note"><small>地圖上的線是起點到終點的示意弧線，不是史料記載的實際路徑。實線表示年代明確，虛線表示年代或位置為約略（或年代不詳）。</small></p>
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
