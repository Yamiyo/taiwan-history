"use client";
import { useState } from "react";
import { NAMES, PLACES, type Src } from "@/lib/names";

type Props = { placeId: string | null; onPlace: (id: string | null) => void; onClose: () => void };

const Sources = ({ list }: { list: Src[] }) => (
  <ul className="np-src">
    {list.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></li>)}
  </ul>
);

/** 「名稱的故事」：台灣之名的演進，與主要地名的新舊對照（點地名會在地圖上標出位置） */
export default function NamesPanel({ placeId, onPlace, onClose }: Props) {
  const [tab, setTab] = useState<"names" | "places">(placeId ? "places" : "names");
  const place = PLACES.find((p) => p.id === placeId);
  return (
    <aside className="np" role="dialog" aria-label="名稱的故事">
      <div className="np-head">
        <h2>名稱的故事</h2>
        <button className="np-close" onClick={onClose} aria-label="關閉名稱面板">×</button>
      </div>
      <div className="np-tabs" role="tablist">
        <button role="tab" aria-selected={tab === "names"} className={tab === "names" ? "on" : ""} onClick={() => { setTab("names"); onPlace(null); }}>台灣之名</button>
        <button role="tab" aria-selected={tab === "places"} className={tab === "places" ? "on" : ""} onClick={() => setTab("places")}>地名演進（{PLACES.length}）</button>
      </div>
      <div className="np-body">
        {tab === "names" ? (
          <ol className="np-list">
            {NAMES.map((n) => (
              <li key={n.id}>
                <div className="np-year">{n.year_label}</div>
                <h3>{n.name}{n.name_en && <small lang="en"> {n.name_en}</small>}</h3>
                <p>{n.summary}</p>
                <Sources list={n.sources} />
              </li>
            ))}
          </ol>
        ) : (
          <>
            <p className="np-hint">點一個地名，地圖會標出它的位置。</p>
            <ul className="np-places">
              {PLACES.map((p) => (
                <li key={p.id}>
                  <button className={p.id === placeId ? "on" : ""} aria-pressed={p.id === placeId} onClick={() => onPlace(p.id === placeId ? null : p.id)}>
                    <span className="old">{p.old_name}</span> → <span className="new">{p.new_name}</span>
                    <small>{p.year_label}</small>
                  </button>
                </li>
              ))}
            </ul>
            {place && (
              <div className="np-detail">
                <h3>{place.old_name} → {place.new_name}</h3>
                <div className="np-year">{place.year_label}・{place.location}</div>
                <p>{place.reason}</p>
                <Sources list={place.sources} />
              </div>
            )}
          </>
        )}
      </div>
    </aside>
  );
}
