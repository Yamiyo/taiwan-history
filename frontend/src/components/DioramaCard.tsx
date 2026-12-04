"use client";
import type { Diorama } from "@/lib/dioramas";

/** 卡片：黏土場景本身的說明（沒有直接對應事件的場景，例如億載金城） */
export default function DioramaCard({ d, onEvent }: { d: Diorama; onEvent?: () => void }) {
  return (
    <article className="dos">
      <header className="dos-head">
        <p className="dos-year">{d.year_label}</p>
        <h2 className="dos-title">{d.name}</h2>
      </header>
      <div className="dos-body"><p>{d.description}</p></div>
      {onEvent && <button className="btn-soft" onClick={onEvent}>看相關事件</button>}
      <p className="dos-note">黏土場景是為了好懂而做的示意，比例與細節並非真實。</p>
    </article>
  );
}
