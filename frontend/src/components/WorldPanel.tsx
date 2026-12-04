"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { WORLD_ERAS, cellSources, currentRow, type EraCell, type EraRow } from "@/lib/worldEras";
import { ERAS } from "@/lib/timeline";

const InventionsView = dynamic(() => import("./InventionsView"), { ssr: false, loading: () => <p className="wp-hint">載入發明資料…</p> }); // 懶載入：切到發明分頁才下載

const eraColor = (id: string) => ERAS.find((e) => e.id === id)?.color ?? ERAS[0].color;

type Props = { eraId: string; year: number; onClose: () => void };
type Pick = { row: EraRow; regionId: string };

/** 「世界對照」：台灣各時代（列）× 世界各地區（欄）。桌機為可橫向捲動、首欄固定的大表；窄螢幕改為「選時代 → 地區卡片」。 */
export default function WorldPanel({ eraId, year, onClose }: Props) {
  const { rows, regions, cells } = WORLD_ERAS;
  const cur = currentRow(eraId, year);
  const [shown, setShown] = useState<string[]>(() => regions.map((r) => r.id));
  const [pick, setPick] = useState<Pick | null>(null);
  const [view, setView] = useState<"table" | "cards" | "tech" | "gap">(() => (typeof window !== "undefined" && window.matchMedia("(max-width: 820px)").matches ? "cards" : "table"));
  const [cardRow, setCardRow] = useState<string>(cur?.id ?? rows[0].id);
  const scroller = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const cols = useMemo(() => regions.filter((r) => shown.includes(r.id)), [regions, shown]);

  useEffect(() => { closeBtn.current?.focus(); }, []);
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [onClose]);
  // 所選時代改變：高亮列自動捲到中央；卡片版同步換列
  useEffect(() => {
    if (!cur) return;
    setCardRow(cur.id);
    const box = scroller.current, tr = box?.querySelector<HTMLElement>(`[data-row="${cur.id}"]`);
    if (!box || !tr) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({ top: tr.offsetTop - box.clientHeight / 2 + tr.clientHeight / 2, behavior: reduce ? "auto" : "smooth" });
  }, [cur?.id, view]); // eslint-disable-line react-hooks/exhaustive-deps

  // 卡片版：目前選的時代標籤捲到可見處
  useEffect(() => {
    if (view === "cards") document.querySelector<HTMLElement>(".wp-eras .on")?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [view, cardRow]);

  const toggle = (id: string) => {
    const next = regions.filter((r) => (r.id === id ? !shown.includes(id) : shown.includes(r.id))).map((r) => r.id);
    if (next.length) setShown(next); // 至少留一個地區
  };
  const detail = pick ? { cell: cells[pick.row.id][pick.regionId], region: regions.find((r) => r.id === pick.regionId)!, row: pick.row } : null;

  const Detail = ({ cell, title }: { cell: EraCell; title: string }) => (
    <div className="wp-detail" role="region" aria-label="對照詳情">
      <h3>{title}：{cell.name}</h3>
      <div className="wp-yrs">{cell.years}・{cell.lead}</div>
      <p>{cell.event}</p>
      <ul>{cellSources(cell).map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></li>)}</ul>
    </div>
  );

  return (
    <aside className="wp" role="dialog" aria-label="世界對照">
      <div className="wp-head">
        <h2>世界對照<small>台灣各時代，同時期的世界</small></h2>
        <div className="wp-views" role="tablist" aria-label="檢視方式">
          <button role="tab" aria-selected={view === "table"} className={view === "table" ? "on" : ""} onClick={() => setView("table")}>大表</button>
          <button role="tab" aria-selected={view === "cards"} className={view === "cards" ? "on" : ""} onClick={() => setView("cards")}>卡片</button>
          <button role="tab" aria-selected={view === "tech"} className={view === "tech" ? "on" : ""} onClick={() => setView("tech")}>發明與科技</button>
          <button role="tab" aria-selected={view === "gap"} className={view === "gap" ? "on" : ""} onClick={() => setView("gap")}>先進與落後</button>
        </div>
        <button ref={closeBtn} className="np-close" onClick={onClose} aria-label="關閉世界對照">×</button>
      </div>
      {(view === "tech" || view === "gap") && <InventionsView mode={view} eraId={eraId} year={year} />}
      <fieldset className="wp-regions" hidden={view === "tech" || view === "gap"}>
        <legend>顯示地區</legend>
        {regions.map((r) => (
          <label key={r.id}><input type="checkbox" checked={shown.includes(r.id)} onChange={() => toggle(r.id)} />{r.name}</label>
        ))}
      </fieldset>

      {view === "tech" || view === "gap" ? null : view === "table" ? (
        <>
          <div className="wp-scroll" ref={scroller} tabIndex={0} aria-label="世界對照表，可上下左右捲動">
            <table className="wp-table">
              <thead>
                <tr><th scope="col" className="wp-corner">台灣時代</th>{cols.map((r) => <th scope="col" key={r.id}>{r.name}</th>)}</tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} data-row={row.id} className={cur?.id === row.id ? "cur" : ""} aria-current={cur?.id === row.id ? "true" : undefined}>
                    <th scope="row" style={{ borderLeftColor: eraColor(row.eraId) }}>
                      <b>{row.label}</b><span>{row.years}</span>
                    </th>
                    {cols.map((r) => {
                      const c = cells[row.id][r.id];
                      const on = pick?.row.id === row.id && pick.regionId === r.id;
                      return (
                        <td key={r.id}>
                          <button className={on ? "on" : ""} aria-pressed={on} onClick={() => setPick(on ? null : { row, regionId: r.id })}>
                            <b>{c.name}</b>
                            <span>{c.years}</span>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {detail ? <Detail cell={detail.cell} title={`${detail.row.label}・${detail.region.name}`} /> : <p className="wp-hint">點任一格，看同時期的領導人、大事與來源。</p>}
        </>
      ) : (
        <div className="wp-cards">
          <div className="wp-eras" role="tablist" aria-label="選擇台灣時代">
            {rows.map((row) => (
              <button key={row.id} role="tab" aria-selected={cardRow === row.id} className={cardRow === row.id ? "on" : ""} style={{ borderBottomColor: eraColor(row.eraId) }} onClick={() => setCardRow(row.id)}>
                {row.label}<small>{row.years}</small>
              </button>
            ))}
          </div>
          <ul className="wp-list">
            {cols.map((r) => {
              const c = cells[cardRow][r.id];
              return (
                <li key={r.id}>
                  <details>
                    <summary><b>{r.name}</b>　{c.name}<small>{c.years}</small></summary>
                    <div className="wp-yrs">{c.lead}</div>
                    <p>{c.event}</p>
                    <ul>{cellSources(c).map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></li>)}</ul>
                  </details>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      <p className="wp-note">年代多為概略分期，「約」表示說法不一；來源皆為維基百科條目，僅供對照入門。「發明與科技」「先進與落後」的來源見各項詳情。</p>
    </aside>
  );
}
