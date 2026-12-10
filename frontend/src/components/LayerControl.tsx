"use client";
import { useEffect, useRef } from "react";
import type { Territory } from "@/lib/territories";
import type { IndigenousGroup } from "@/lib/indigenous";
import { TERRITORY_TYPES } from "@/lib/filters";

export interface LayerState {
  events: boolean;
  territories: boolean;
  groups: boolean;   // 政府認定的原住民族
  pingpu: boolean;   // 平埔族群
  tribes: boolean;
  routes: boolean;   // 部落遷徙路線
}

type Props = {
  layers: LayerState;
  onLayer: (k: keyof LayerState, on: boolean) => void;
  opacity: number;
  onOpacity: (v: number) => void;
  eraLabel: string;
  territories: Territory[];         // 目前時代的勢力範圍
  groups: IndigenousGroup[];
  selectedTerritoryId: string | null;
  selectedGroupId: string | null;
  onTerritory: (id: string) => void;
  onGroup: (id: string) => void;
  onClose: () => void;
  /** 篩選（空陣列 = 不篩） */
  tribeGroups: string[];
  onTribeGroup: (id: string) => void;
  territoryTypes: string[];
  onTerritoryType: (type: string) => void;
  /** 目前時代各類型地區的數量 */
  typeCounts: Record<string, number>;
  onClearFilters: () => void;
};

/** 圖層彈出面板：每一列同時是開關與色票說明；勢力範圍與族群可直接點選。Esc 關閉 */
export default function LayerControl({ layers, onLayer, opacity, onOpacity, eraLabel, territories, groups, selectedTerritoryId, selectedGroupId, onTerritory, onGroup, onClose, tribeGroups, onTribeGroup, territoryTypes, onTerritoryType, typeCounts, onClearFilters }: Props) {
  const recognizedN = groups.filter((g) => g.category === "recognized").length;
  const box = useRef<HTMLElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  // 只在打開時聚焦一次（onClose 是父層的行內函式，放進依賴會每次重繪都搶焦點）
  useEffect(() => {
    box.current?.querySelector<HTMLInputElement>("input")?.focus();
    const on = (e: KeyboardEvent) => { if (e.key === "Escape") close.current(); };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  // 用函式呼叫而非巢狀元件，避免每次重繪都重新掛載而失去鍵盤焦點
  const toggle = (k: keyof LayerState, label: string, swatch: string) => (
    <label className="key-toggle">
      <span className={`key-swatch ${swatch}`} aria-hidden="true" />
      <span className="key-label">{label}</span>
      <input type="checkbox" role="switch" checked={layers[k]} onChange={(e) => onLayer(k, e.target.checked)} />
    </label>
  );

  const groupList = (list: IndigenousGroup[]) => (
    <ul className="key-list">
      {list.map((g) => (
        <li key={g.id}>
          <button className={g.id === selectedGroupId ? "on" : ""} aria-pressed={g.id === selectedGroupId} onClick={() => onGroup(g.id)}>
            <span className="key-chip soft" style={{ "--c": g.territory_color } as React.CSSProperties} aria-hidden="true" />
            {g.name}<small lang="en">{g.name_native}</small>
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <section ref={box} className="key" aria-label="地圖圖層">
      <header className="key-head">
        <h2>圖層</h2>
        <button className="icon-btn" aria-label="關閉圖層" onClick={onClose}>×</button>
      </header>
      {toggle("events", "歷史事件", "sw-event")}
      {toggle("territories", `勢力範圍（${eraLabel}）`, "sw-territory")}
      {layers.territories && (
        territories.length ? (
          <ul className="key-list">
            {territories.map((t) => (
              <li key={t.id}>
                <button className={t.id === selectedTerritoryId ? "on" : ""} aria-pressed={t.id === selectedTerritoryId} onClick={() => onTerritory(t.id)}>
                  <span className={`key-chip${t.type === "uncontrolled" ? " hatch" : ""}`} style={{ "--c": t.color } as React.CSSProperties} aria-hidden="true" />
                  {t.name}<small>{t.year_start}–{t.year_end}</small>
                </button>
              </li>
            ))}
          </ul>
        ) : Object.values(typeCounts).some(Boolean) ? <p className="key-empty">這個時代沒有符合篩選的地區。</p>
        : <p className="key-empty">這個時代的勢力範圍還沒建立（目前有荷西、鄭氏、清治初期、日治時期）。</p>
      )}
      {toggle("groups", `原住民族（政府認定${recognizedN ? ` ${recognizedN} ` : ""}族）`, "sw-group")}
      {layers.groups && groupList(groups.filter((g) => g.category === "recognized"))}
      {toggle("pingpu", "平埔族群", "sw-group")}
      {layers.pingpu && groupList(groups.filter((g) => g.category === "pingpu"))}
      {toggle("tribes", "部落", "sw-tribe")}
      {toggle("routes", "遷徙路線（跟著時間軸年份）", "sw-route")}
      <details className="key-filter" open={tribeGroups.length + territoryTypes.length > 0}>
        <summary>篩選{tribeGroups.length + territoryTypes.length > 0 ? `（已選 ${tribeGroups.length + territoryTypes.length}）` : ""}</summary>
        <h3>依類型篩地區（目前時代）</h3>
        <div className="key-chips" role="group" aria-label="依類型篩地區">
          {TERRITORY_TYPES.map((t) => (
            <button key={t.type} className={territoryTypes.includes(t.type) ? "on" : ""} aria-pressed={territoryTypes.includes(t.type)} onClick={() => onTerritoryType(t.type)}>
              {t.label}<small>{typeCounts[t.type] ?? 0}</small>
            </button>
          ))}
        </div>
        <h3>依族群篩部落</h3>
        <div className="key-chips" role="group" aria-label="依族群篩部落">
          {groups.map((g) => (
            <button key={g.id} className={tribeGroups.includes(g.id) ? "on" : ""} aria-pressed={tribeGroups.includes(g.id)} onClick={() => onTribeGroup(g.id)}>
              <span className="key-chip soft" style={{ "--c": g.territory_color } as React.CSSProperties} aria-hidden="true" />{g.name}
            </button>
          ))}
        </div>
        {tribeGroups.length + territoryTypes.length > 0 && <button className="key-clear" onClick={onClearFilters}>清除全部篩選</button>}
      </details>
      <label className="key-range">
        <span>疊印濃度</span>
        <input type="range" min={0.2} max={1} step={0.05} value={opacity} onChange={(e) => onOpacity(parseFloat(e.target.value))} />
      </label>
    </section>
  );
}
