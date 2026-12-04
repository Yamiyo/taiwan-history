"use client";
import type { IndigenousGroup, Tribe } from "@/lib/indigenous";
import { SourceList } from "./TerritoryCard";

const CATEGORY = { recognized: "政府認定的原住民族", pingpu: "平埔族群", subgroup: "支系" } as const;
const LANG = { spoken: "仍在使用", endangered: "瀕危", reviving: "復振中", extinct: "已無母語使用者" } as const;

/** 卷宗：原住民族群（分布、文化、所屬部落） */
export default function GroupCard({ group: g, tribes, onSelectTribe }: { group: IndigenousGroup; tribes: Tribe[]; onSelectTribe: (id: string) => void }) {
  return (
    <article className="dos" style={{ "--era": g.territory_color } as React.CSSProperties}>
      <header className="dos-head">
        <p className="dos-year">{CATEGORY[g.category]}</p>
        <h2 className="dos-title">{g.name}</h2>
        <p className="dos-en" lang="en">{g.name_native}</p>
      </header>
      <dl className="dos-facts">
        {g.category === "recognized" && g.recognized_year && (
          <div><dt>政府認定</dt><dd>{g.recognized_year <= 1954 ? "1954 年前後（最早的九族）" : `${g.recognized_year} 年正名`}</dd></div>
        )}
        {g.category === "pingpu" && <div><dt>認定</dt><dd>尚未獲中央政府認定</dd></div>}
        <div><dt>族語</dt><dd>{LANG[g.language_status]}</dd></div>
        <div><dt>社會</dt><dd>{g.culture.social_structure}</dd></div>
      </dl>
      <div className="dos-body"><p>{g.description}</p></div>
      <section className="dos-section">
        <h3>祭儀與生活</h3>
        <p>{[...g.culture.notable_customs, ...g.culture.subsistence].join("、")}</p>
        {g.culture.language_note && <p>{g.culture.language_note}</p>}
      </section>
      {g.dialects && <section className="dos-section"><h3>方言群</h3><p>{g.dialects.join("、")}</p></section>}
      <section className="dos-section">
        <h3>部落</h3>
        {tribes.length ? (
          <ul className="dos-links">{tribes.map((t) => <li key={t.id}><button className="link" onClick={() => onSelectTribe(t.id)}>{t.name}</button><span className="dos-muted">{t.region}</span></li>)}</ul>
        ) : <p className="dos-muted">這個族群的部落資料還沒建立。</p>}
      </section>
      <p className="dos-note">地圖上的色暈表示大致分布，傳統領域並沒有單一精確界線。</p>
      <SourceList list={g.sources} />
    </article>
  );
}
