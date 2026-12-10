"use client";
import { useEffect } from "react";
import type { IndigenousGroup } from "@/lib/indigenous";
import { countGroups, GROUP_CATEGORY_LABEL } from "@/lib/filters";

type Props = { groups: IndigenousGroup[]; selectedId: string | null; onPick: (id: string) => void; onClose: () => void };

/** 族群總覽：列出全部族群（名稱、族語名、類別、傳統領域顏色）；點一族會標亮領域、鏡頭置中並打開族群卡片。手機是底部抽屜 */
export default function GroupsPanel({ groups, selectedId, onPick, onClose }: Props) {
  const n = countGroups(groups);
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [onClose]);
  const section = (cat: "recognized" | "pingpu") => {
    const list = groups.filter((g) => g.category === cat);
    return (
      <section>
        <h3>{GROUP_CATEGORY_LABEL[cat]}（{list.length}）</h3>
        <ul>
          {list.map((g) => (
            <li key={g.id}>
              <button className={g.id === selectedId ? "on" : ""} aria-pressed={g.id === selectedId} onClick={() => onPick(g.id)}>
                <span className="gp-chip" style={{ "--c": g.territory_color } as React.CSSProperties} aria-hidden="true" />
                <span className="gp-name">{g.name}</span>
                <small lang="en">{g.name_native}</small>
                <em>{GROUP_CATEGORY_LABEL[g.category]}</em>
              </button>
            </li>
          ))}
        </ul>
      </section>
    );
  };
  return (
    <aside className="gp" role="dialog" aria-label="原住民族群總覽">
      <div className="gp-head">
        <h2>原住民族群<small>{n.total ? `共 ${n.total} 族` : "載入中"}</small></h2>
        <button className="np-close" onClick={onClose} aria-label="關閉族群面板">×</button>
      </div>
      <div className="gp-body">
        {n.total === 0 ? <p className="gp-hint">族群資料載入中…</p> : (
          <>
            <p className="gp-hint">點一族，地圖會標出傳統領域（色塊是大致分布，不是精確界線）。</p>
            {section("recognized")}
            {section("pingpu")}
          </>
        )}
      </div>
    </aside>
  );
}
