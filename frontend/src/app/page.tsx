"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import Timeline from "@/components/Timeline";
import NamesPanel from "@/components/NamesPanel";
import WorldTable from "@/components/WorldTable";
import { PLACES } from "@/lib/names";
import { EVENTS } from "@/lib/events";
import { ALL, ERAS, eraById, eventsInEra } from "@/lib/timeline";

const WorldPanel = dynamic(() => import("@/components/WorldPanel"), { ssr: false }); // 懶載入：開啟面板才下載對照資料
const Taiwan = dynamic(() => import("@/components/Taiwan"), { ssr: false });

type Island = "loading" | "ready" | "failed";

/** 島出現前的載入提示；失敗時改顯示靜態地圖與說明。role=status 供讀屏朗讀 */
function IslandLoading() {
  const [state, setState] = useState<Island>("loading");
  // 狀態只存在這個小元件內：Home 不因島出現而重繪（重繪整個時間軸會拉高 TBT）
  useEffect(() => {
    const on = (e: Event) => setState((s) => (s === "ready" ? s : (e as CustomEvent<"ready" | "failed">).detail));
    window.addEventListener("island-state", on);
    const t = setTimeout(() => setState((s) => (s === "loading" ? "failed" : s)), 60000); // 保底：60 秒仍未出現就顯示備援圖，不永遠轉圈
    return () => { window.removeEventListener("island-state", on); clearTimeout(t); };
  }, []);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (state !== "ready") return;
    const t = setTimeout(() => setGone(true), 700); // 等淡出結束再移除
    return () => clearTimeout(t);
  }, [state]);
  if (gone) return null;
  return (
    <div className={`island-loading${state === "ready" ? " done" : ""}${state === "failed" ? " failed" : ""}`} role="status" aria-live="polite">
      {state === "failed" ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="fallback-map" src="/terrain/map.png" alt="台灣地形靜態地圖 Static terrain map of Taiwan" width={256} height={457} />
          <p>無法顯示 3D 地圖，請改用支援 WebGL 的瀏覽器。<br /><small>3D map unavailable; showing a static map.</small></p>
        </>
      ) : (
        <>
          <svg className="spin" viewBox="-50 -50 100 100" width="72" height="72" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="1.2">
              <circle r="36" /><path d="M0-46 6-6 46 0 6 6 0 46-6 6-46 0-6-6Z" fill="currentColor" fillOpacity=".35" />
            </g>
          </svg>
          <p>島嶼繪製中...<br /><small>Loading map...</small></p>
        </>
      )}
    </div>
  );
}

export default function Home() {
  const onIsland = useCallback((s: "ready" | "failed") => {
    if (s === "ready") {
      performance.mark("island-ready");
      document.documentElement.dataset.islandReady = "true";
    }
    window.dispatchEvent(new CustomEvent("island-state", { detail: s }));
  }, []);
  const [selectedId, setSelectedId] = useState(EVENTS[0].id);
  const [mode, setMode] = useState<"normal" | "solemn">("normal");
  // 時代篩選：預設跟著目前事件所在的時代；"all" 顯示全部
  const [eraId, setEraId] = useState<string>(() => ERAS.find((e) => e.name === EVENTS[0].era)?.id ?? ALL);
  const [namesOpen, setNamesOpen] = useState(false);
  const [worldOpen, setWorldOpen] = useState(false);
  const [placeId, setPlaceId] = useState<string | null>(null);
  const [focus, setFocus] = useState<{ key: string; lat: number; lng: number } | null>(() => ({ key: EVENTS[0].id, lat: EVENTS[0].lat, lng: EVENTS[0].lng }));
  const ev = EVENTS.find((e) => e.id === selectedId)!;
  useEffect(() => {
    document.documentElement.dataset.mode = mode;
  }, [mode]);
  // 選事件時自動切模式；之後仍可用按鈕手動切換
  const select = (id: string) => {
    setSelectedId(id);
    const t = EVENTS.find((x) => x.id === id);
    if (t) setFocus({ key: id, lat: t.lat, lng: t.lng });
    const era = ERAS.find((e) => e.name === EVENTS.find((x) => x.id === id)?.era);
    if (era) setEraId((cur) => (cur === ALL ? cur : era.id));
    setMode(EVENTS.find((e) => e.id === id)?.severity === "major" ? "solemn" : "normal");
  };
  // 支援 ?e=事件id 直接開啟指定事件（分享連結與截圖驗證用）
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("e");
    if (id && EVENTS.some((x) => x.id === id)) select(id);
    if (new URLSearchParams(window.location.search).get("panel") === "names") setNamesOpen(true); // 截圖／分享用
    if (new URLSearchParams(window.location.search).get("panel") === "world") setWorldOpen(true);
    const era = new URLSearchParams(window.location.search).get("era"); // ?era=dutch-spanish 或 ?era=all
    if (era === ALL || eraById(era ?? "")) onEra(era!, "click");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  /** 換時代：點色帶／「全部」／拖動時間軸。選到的事件不在該時代時，改選該時代第一件（拖動則等停下來再換） */
  const onEra = (id: string, source: "click" | "scroll") => {
    setEraId(id);
    if (id === ALL) return;
    const inEra = eventsInEra(EVENTS, id);
    if (inEra.length && !inEra.some((x) => x.id === selectedId) && source === "click") select(inEra[0].id);
  };
  // 拖動停下來後，若目前事件不屬於所在時代，就改選該時代第一件
  useEffect(() => {
    if (eraId === ALL || eventsInEra(EVENTS, eraId).some((x) => x.id === selectedId)) return;
    const t = setTimeout(() => select(eventsInEra(EVENTS, eraId)[0].id), 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eraId, selectedId]);
  const era = eraById(eraId);
  // 世界對照面板要高亮的時代：篩選為「全部」時，跟著目前事件所屬時代
  const worldEra = era ?? ERAS.find((e) => e.name === ev.era);
  const pickPlace = (id: string | null) => {
    setPlaceId(id);
    const p = PLACES.find((x) => x.id === id);
    if (p) setFocus({ key: `place:${id}`, lat: p.lat, lng: p.lng });
  };
  return (
    <main className="page">
      <header className="header">
        <h1 style={{ margin: 0 }}>Q版台灣歷史</h1>
        <button className={`btn ghost${namesOpen ? " on" : ""}`} aria-pressed={namesOpen} onClick={() => { setNamesOpen(!namesOpen); setWorldOpen(false); if (namesOpen) setPlaceId(null); }}>名稱的故事</button>
        <button className={`btn ghost${worldOpen ? " on" : ""}`} aria-pressed={worldOpen} onClick={() => { setWorldOpen(!worldOpen); setNamesOpen(false); setPlaceId(null); }}>世界對照</button>
        <button className="btn" onClick={() => setMode(mode === "normal" ? "solemn" : "normal")}>
          切換模式：{mode === "normal" ? "平常" : "嚴肅"}
        </button>
      </header>
      <section className="stage">
        {/* 古地圖經緯線（SVG pattern，比 CSS repeating-gradient 省繪製） */}
        <svg className="graticule" aria-hidden="true">
          <defs><pattern id="grat" width="72" height="72" patternUnits="userSpaceOnUse"><path d="M72 0H0V72" fill="none" stroke="currentColor" strokeWidth="1" /></pattern></defs>
          <rect width="100%" height="100%" fill="url(#grat)" />
        </svg>
        {/* 古地圖羅盤玫瑰（內嵌 SVG，自繪無版權問題） */}
        <svg className="compass" viewBox="-50 -50 100 100" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth=".8">
            <circle r="36" /><circle r="28" strokeDasharray="1 2" />
            <path d="M0-48 6-6 48 0 6 6 0 48-6 6-48 0-6-6Z" fill="currentColor" fillOpacity=".35" />
            <path d="M-26-26 0-4 26-26 4 0 26 26 0 4-26 26-4 0Z" strokeWidth=".5" />
          </g>
          <text x="-3" y="-40" fontSize="8" fill="currentColor">N</text>
        </svg>
        <Taiwan selectedId={selectedId} eraName={era?.name ?? null} focus={focus} showEvents={!namesOpen} places={namesOpen ? PLACES : []} placeId={placeId} onPlace={pickPlace} onSelect={select} onIsland={onIsland} />
        <IslandLoading />
        {namesOpen && <NamesPanel placeId={placeId} onPlace={pickPlace} onClose={() => { setNamesOpen(false); setPlaceId(null); }} />}
        {worldOpen && <WorldPanel eraId={worldEra?.id ?? ERAS[0].id} year={ev.year} onClose={() => setWorldOpen(false)} />}
        <article className={`card${ev.severity === "major" ? " major" : ""}`} aria-live="polite">
          <h2>{ev.title}{ev.severity === "major" && <span className="stamp">重大事件</span>}</h2>
          <div className="sub" lang="en">{ev.title_en}</div>
          <div className="meta">{ev.year_label}・{ev.era}・{ev.location}</div>
          <p>{ev.summary}</p>
          <p className="en" lang="en">{ev.summary_en}</p>
          {ev.aka.length > 0 && <p className="aka">其他稱呼：{ev.aka.join("、")}</p>}
          <WorldTable year={ev.year} onOpen={() => { setWorldOpen(true); setNamesOpen(false); setPlaceId(null); }} />
          {ev.reflection && <p className="think"><strong>想一想：</strong>{ev.reflection}</p>}
          {ev.photos.map((ph) => (
            <figure key={ph.url}>
              {/* 外連 Wikimedia Commons，不下載進 repo；懶載入 */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ph.url} alt={`${ev.title}：${ph.attribution}`} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
              <figcaption>
                {ph.imagined && <b>後人想像畫，非當時紀錄。</b>} {ph.attribution}。授權：
                <a href={ph.license_url} target="_blank" rel="noopener noreferrer">{ph.license}</a>
                {"・"}<a href={ph.file_page} target="_blank" rel="noopener noreferrer">Commons 檔案頁</a>
              </figcaption>
            </figure>
          ))}
          <ul>
            {ev.sources.map((s) => (
              <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></li>
            ))}
          </ul>
        </article>
      </section>
      <Timeline events={EVENTS} selectedId={selectedId} eraId={eraId} onSelect={select} onEra={onEra} />
    </main>
  );
}
