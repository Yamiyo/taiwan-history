"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Timeline from "@/components/Timeline";
import NamesPanel from "@/components/NamesPanel";
import LayerControl, { type LayerState } from "@/components/LayerControl";
import EventCard from "@/components/EventCard";
import TerritoryCard from "@/components/TerritoryCard";
import TribeCard from "@/components/TribeCard";
import GroupCard from "@/components/GroupCard";
import GroupsPanel from "@/components/GroupsPanel";
import SearchBox from "@/components/SearchBox";
import type { EraInfo } from "@/components/TribeCard";
import DioramaCard from "@/components/DioramaCard";
import EraPanel from "@/components/EraPanel";
import type { CameraCmd } from "@/components/Taiwan";
import { PLACES } from "@/lib/names";
import { EVENTS } from "@/lib/events";
import { ALL, ERAS, eraById, eraIdForEvent, eventsInEra, formatYear, topEraOf, ROC_SUBS } from "@/lib/timeline";
import { getTerritoriesAt, type Territory } from "@/lib/territories";
import type { MapData } from "@/lib/mapData";
import { getTribesByGroup, type Tribe, type IndigenousGroup } from "@/lib/indigenous";
import { DIORAMAS, dioramaOfEvent, dioramasInEra, type DioramaKind } from "@/lib/dioramas";
import { inGeometry } from "@/lib/overlay";
import { boundsOf, countByType, filterTerritoriesByType, filterTribesByGroup, toggleIn } from "@/lib/filters";
import { tribeAtYear, type TribeEra } from "@/lib/tribeEra";
import type { Hit, IndexInput } from "@/lib/search";
import { routeSegments, parseSegId, segId, type RouteSeg } from "@/lib/migrationRoutes";

const WorldPanel = dynamic(() => import("@/components/WorldPanel"), { ssr: false }); // 懶載入：開啟面板才下載對照資料
// 角色圖鑑有自己的 3D 畫面，打開時才下載
const FigureGallery = dynamic(() => import("@/components/FigureGallery"), { ssr: false });
const Taiwan = dynamic(() => import("@/components/Taiwan"), { ssr: false });

const NO_DATA: MapData = { TERRITORIES: [] as Territory[], GROUPS: [] as IndigenousGroup[], TRIBES: [] as Tribe[], GROUP_COLORS: {} };
const NONE: never[] = [];
/** 有黏土場景的事件（時間軸上會多一個小點提示） */
const CLAY_EVENT_IDS = DIORAMAS.flatMap((d) => (d.event_id ? [d.event_id] : []));

type Island = "loading" | "ready" | "failed";
/** 卡片目前顯示什麼 */
type View = { kind: "event" } | { kind: "territory" | "tribe" | "group" | "diorama"; id: string };

/** 島出現前的載入提示；失敗時改顯示靜態地圖與說明 */
function IslandLoading() {
  const [state, setState] = useState<Island>("loading");
  useEffect(() => {
    const on = (e: Event) => setState((s) => (s === "ready" ? s : (e as CustomEvent<"ready" | "failed">).detail));
    window.addEventListener("island-state", on);
    const t = setTimeout(() => setState((s) => (s === "loading" ? "failed" : s)), 60000);
    return () => { window.removeEventListener("island-state", on); clearTimeout(t); };
  }, []);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (state !== "ready") return;
    const t = setTimeout(() => setGone(true), 700);
    return () => clearTimeout(t);
  }, [state]);
  if (gone) return null;
  return (
    <div className={`island-loading${state === "ready" ? " done" : ""}${state === "failed" ? " failed" : ""}`} role="status" aria-live="polite">
      {state === "failed" ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="fallback-map" src="/terrain/map.png" alt="台灣地形靜態地圖" width={256} height={457} />
          <p>這個瀏覽器無法顯示 3D 地圖，請改用支援 WebGL 的瀏覽器。</p>
        </>
      ) : (
        <p><span className="loading-blob" aria-hidden="true" />正在捏島嶼</p>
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
  // 行政區劃、族群、部落資料：首頁畫出來、瀏覽器閒下來後才載入（地圖疊印與圖層在載入前先是空的）
  const [{ TERRITORIES, GROUPS, TRIBES, GROUP_COLORS }, setMapData] = useState<MapData>(NO_DATA);
  useEffect(() => {
    let live = true;
    const load = () => import("@/lib/mapData").then((m) => live && setMapData(m.default));
    const id = window.setTimeout(load, 1500); // shortcut: 固定延後 1.5 秒；若要依 requestIdleCallback 或事件載入再改
    return () => { live = false; clearTimeout(id); };
  }, []);
  const [selectedId, setSelectedId] = useState(EVENTS[0].id);
  const [mode, setMode] = useState<"normal" | "solemn">("normal");
  const [eraId, setEraId] = useState<string>(() => ERAS.find((e) => e.name === EVENTS[0].era)?.id ?? ALL);
  const [namesOpen, setNamesOpen] = useState(false);
  const [worldOpen, setWorldOpen] = useState(false);
  const [layersOpen, setLayersOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [groupsOpen, setGroupsOpen] = useState(false);
  const [tribeFilter, setTribeFilter] = useState<string[]>([]);   // 圖層篩選：族群（複選）
  const [typeFilter, setTypeFilter] = useState<string[]>([]);     // 圖層篩選：地區類型（複選）
  /** 搜尋選到某個地區時，把地圖年份釘在該地區的起始年（選別的事件或時代就解除） */
  const [yearPin, setYearPin] = useState<number | null>(null);
  const [sheetOpen, setSheetOpen] = useState(true);
  // 手機抽屜：預設約 36% 高；上滑拉高（約 54%），下滑縮回、再下滑收起
  const [sheetTall, setSheetTall] = useState(false);
  const grip = useRef<{ y: number } | null>(null);
  // 第一個畫面先只畫標題與地圖底色；時間軸與卡片稍後才畫（見 globals.css 的 .chrome-wait）
  const [chromeReady, setChromeReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setChromeReady(true), 400); return () => clearTimeout(t); }, []);
  const [placeId, setPlaceId] = useState<string | null>(null);
  const [focus, setFocus] = useState<{ key: string; lat: number; lng: number; zoom?: number } | null>(null);
  const [cmd, setCmd] = useState<CameraCmd>({ kind: "home", n: 0 });
  const [view, setView] = useState<View>({ kind: "event" });
  const [layers, setLayers] = useState<LayerState>({ events: true, territories: true, groups: false, pingpu: false, tribes: false, routes: false });
  const [routeId, setRouteId] = useState<string | null>(null); // 選到的遷徙段落：`部落 id#序號`
  const [opacity, setOpacity] = useState(0.8);
  const [pulse, setPulse] = useState<{ id: DioramaKind | null; n: number }>({ id: null, n: 0 });

  const ev = EVENTS.find((e) => e.id === selectedId)!;
  useEffect(() => { document.documentElement.dataset.mode = mode; }, [mode]);
  // 手機預設先收起卡片，讓地圖露出來
  useEffect(() => { if (window.matchMedia("(max-width: 820px)").matches) setSheetOpen(false); }, []);

  /** 抽屜高度變了：把目前的對焦點重新放到露出來的地圖中間 */
  const refocus = () => setFocus((f) => (f ? { ...f, key: `${f.key.split("#")[0]}#${Date.now()}` } : f));
  const resizeSheet = (tall: boolean) => { setSheetTall(tall); refocus(); };
  const onGripUp = (e: React.PointerEvent) => {
    const g = grip.current; grip.current = null;
    if (!g) return;
    const dy = e.clientY - g.y;
    if (Math.abs(dy) < 10) { setSheetOpen((o) => !o); return; } // 點一下：展開／收起
    if (dy < 0) { if (!sheetOpen) setSheetOpen(true); else if (!sheetTall) resizeSheet(true); }
    else if (sheetTall) resizeSheet(false);
    else setSheetOpen(false);
  };

  const bump = (id: DioramaKind) => setPulse((p) => ({ id, n: p.n + 1 }));

  // 選事件：切模式、移鏡頭；有黏土場景的話讓它跳一下（鄭成功艦隊會重新出航）
  const select = (id: string) => {
    setSelectedId(id);
    setYearPin(null);
    setView({ kind: "event" });
    const t = EVENTS.find((x) => x.id === id);
    if (t) setFocus({ key: id, lat: t.lat, lng: t.lng });
    if (t) setEraId((cur) => eraIdForEvent(t, cur));
    setMode(t?.severity === "major" ? "solemn" : "normal");
    const d = dioramaOfEvent(id);
    if (d) bump(d.id);
  };
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const id = q.get("e");
    if (id && EVENTS.some((x) => x.id === id)) { select(id); setSheetOpen(true); } // 手機預設收起的抽屜，用 ?e= 進來時要打開
    if (q.get("panel") === "names") setNamesOpen(true);
    if (q.get("panel") === "world") setWorldOpen(true);
    const era = q.get("era");
    if (era === ALL || eraById(era ?? "")) {
      // 網址同時指定事件與時代，且事件在該時代內：只設篩選，不要跳到時代第一件
      const pick = EVENTS.find((x) => x.id === id);
      if (pick && era !== ALL && eventsInEra(EVENTS, era!).includes(pick)) setEraId(era!);
      else onEra(era!, "click");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const onEra = (id: string, source: "click" | "scroll") => {
    setEraId(id);
    setYearPin(null);
    if (id === ALL) return;
    const inEra = eventsInEra(EVENTS, id);
    if (inEra.length && !inEra.some((x) => x.id === selectedId) && source === "click") select(inEra[0].id);
  };
  useEffect(() => {
    if (eraId === ALL || eventsInEra(EVENTS, eraId).some((x) => x.id === selectedId)) return;
    const t = setTimeout(() => select(eventsInEra(EVENTS, eraId)[0].id), 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eraId, selectedId]);

  const era = eraById(eraId);
  const shownEra = era ?? ERAS.find((e) => e.name === ev.era) ?? ERAS[0];
  // 子時期（中華民國時期內）共用所屬時代的資料：勢力範圍、黏土場景、世界對照都用時代 id
  const shownTop = topEraOf(shownEra.id) ?? ERAS[0];
  // 同一時代內依年份切換地區劃分：選中的事件屬於此時代就用事件年份，否則用時代起點
  const mapYear = yearPin ?? (ev.era === shownTop.name ? ev.year : shownEra.start);
  const eraTerritories = useMemo(() => getTerritoriesAt(TERRITORIES, shownTop.id, mapYear), [TERRITORIES, shownTop.id, mapYear]);
  const eraDioramas = useMemo(() => dioramasInEra(shownTop.id), [shownTop.id]);
  const hiddenEventIds = useMemo(() => eraDioramas.flatMap((d) => (d.hides_marker && d.event_id ? [d.event_id] : [])), [eraDioramas]);
  const typeCounts = useMemo(() => countByType(eraTerritories), [eraTerritories]);
  const shownTerritories = useMemo(() => filterTerritoriesByType(eraTerritories, typeFilter), [eraTerritories, typeFilter]);
  const mapTerritories = layers.territories ? shownTerritories : NONE;
  // 依圖層開關挑出要疊印的族群（記憶化：陣列不變就不重畫貼圖）
  const mapGroups = useMemo(() => GROUPS.filter((g) => (g.category === "pingpu" ? layers.pingpu : layers.groups)), [GROUPS, layers.groups, layers.pingpu]);
  // 時間軸聯動：每個部落在「目前時間軸年份」的位置與狀態（只用資料裡的遷徙年份、大事、相關事件）
  const eventYear = useMemo(() => new Map(EVENTS.map((e) => [e.id, e.year])), []);
  const tribeStates = useMemo(() => {
    const m = new Map<string, TribeEra>();
    for (const t of TRIBES) m.set(t.id, tribeAtYear(t, mapYear, { start: shownEra.start, end: shownEra.end }, (id) => eventYear.get(id)));
    return m;
  }, [TRIBES, mapYear, shownEra.start, shownEra.end, eventYear]);
  const mapTribes = useMemo(
    () => (layers.tribes ? filterTribesByGroup(TRIBES, tribeFilter).map((t) => { const p = tribeStates.get(t.id)!.pos; return p === t.location ? t : { ...t, location: p }; }) : NONE),
    [layers.tribes, TRIBES, tribeFilter, tribeStates],
  );
  const activeTribeIds = useMemo(() => new Set(mapTribes.filter((t) => tribeStates.get(t.id)?.active).map((t) => t.id)), [mapTribes, tribeStates]);

  // 遷徙路線：圖層打開時畫全部（依族群篩選），選到部落時一律畫該部落；只畫時間軸年份以前已開始的段
  const viewTribeObj = view.kind === "tribe" ? TRIBES.find((t) => t.id === view.id) : undefined;
  const routes = useMemo<RouteSeg[]>(() => {
    if (!layers.routes && !viewTribeObj) return NONE;
    const base = layers.routes ? filterTribesByGroup(TRIBES, tribeFilter) : NONE;
    const list = viewTribeObj && !base.includes(viewTribeObj) ? [...base, viewTribeObj] : base;
    return routeSegments(list, mapYear, layers.routes, viewTribeObj?.id ?? null);
  }, [layers.routes, viewTribeObj, TRIBES, tribeFilter, mapYear]);
  const pickedRoute = routeId && viewTribeObj && parseSegId(routeId).tribeId === viewTribeObj.id ? parseSegId(routeId).index : null;

  useEffect(() => {
    if (view.kind === "territory" && !eraTerritories.some((t) => t.id === view.id)) setView({ kind: "event" });
    if (view.kind === "diorama" && !eraDioramas.some((d) => d.id === view.id)) setView({ kind: "event" });
  }, [eraTerritories, eraDioramas, view]);

  const show = (v: View) => { setView(v); setSheetOpen(true); setNamesOpen(false); };
  const pickPlace = (id: string | null) => {
    setPlaceId(id);
    const p = PLACES.find((x) => x.id === id);
    if (p) setFocus({ key: `place:${id}`, lat: p.lat, lng: p.lng });
  };
  const openTerritory = (id: string, move: boolean) => {
    show({ kind: "territory", id });
    const t = TERRITORIES.find((x) => x.id === id);
    if (t && move && t.type !== "uncontrolled") setFocus({ key: `territory:${id}`, lat: t.center[1], lng: t.center[0], zoom: 7.5 });
  };
  /** move：鏡頭把整個傳統領域放在可見區正中間 */
  const openGroup = (id: string, move = false) => {
    show({ kind: "group", id });
    const g = GROUPS.find((x) => x.id === id);
    setLayers((l) => (g?.category === "pingpu" ? { ...l, pingpu: true } : { ...l, groups: true }));
    const b = g && boundsOf(g.traditional_territory);
    if (b && move) setFocus({ key: `group:${id}:${Date.now()}`, lat: b.lat, lng: b.lng, zoom: Math.min(9, Math.max(4.5, 3 + b.span * 4)) });
  };
  const pickGroup = (id: string) => {
    openGroup(id, true);
    if (window.matchMedia("(max-width: 820px)").matches) setGroupsOpen(false); // 手機：抽屜讓位給族群卡片
  };
  const openTribe = (id: string) => {
    show({ kind: "tribe", id });
    setRouteId(null);
    setLayers((l) => ({ ...l, tribes: true }));
    setTribeFilter((f) => (f.length && !f.includes(TRIBES.find((x) => x.id === id)?.group_id ?? "") ? [] : f));
    const t = TRIBES.find((x) => x.id === id);
    const p = tribeStates.get(id)?.pos ?? t?.location;
    if (t && p) setFocus({ key: `tribe:${id}`, lat: p.lat, lng: p.lng });
  };
  /** 選一段遷徙路線：打開該部落的卡片（顯示這一段的年份與說明），鏡頭移到這一段的中間 */
  const openRoute = (tribeId: string, index: number) => {
    openTribe(tribeId);
    setRouteId(segId(tribeId, index));
    const m = TRIBES.find((t) => t.id === tribeId)?.migrations?.[index];
    if (m) setFocus({ key: `route:${tribeId}#${index}:${Date.now()}`, lat: (m.from.lat + m.to.lat) / 2, lng: (m.from.lng + m.to.lng) / 2, zoom: 7 });
  };
  /** 搜尋結果：切到對應時代、鏡頭置中、打開對應的卡片 */
  const pickHit = (h: Hit) => {
    setGroupsOpen(false); setGuideOpen(false); setWorldOpen(false); setGalleryOpen(false); setNamesOpen(false);
    if (h.kind === "event") { select(h.id); setSheetOpen(true); }
    else if (h.kind === "territory") {
      const t = TERRITORIES.find((x) => x.id === h.id);
      if (!t) return;
      const near = eventsInEra(EVENTS, t.era_id).reduce<typeof EVENTS[number] | null>((b, e) => (!b || Math.abs(e.year - t.year_start) < Math.abs(b.year - t.year_start) ? e : b), null);
      if (near) select(near.id);
      setEraId(t.era_id);
      setYearPin(t.year_start);
      setLayers((l) => ({ ...l, territories: true }));
      setTypeFilter((f) => (f.includes(t.type) ? f : []));
      openTerritory(t.id, true);
    }
    else if (h.kind === "tribe") openTribe(h.id);
    else openGroup(h.id, true);
  };
  const searchData = useMemo<IndexInput>(() => ({ events: EVENTS, territories: TERRITORIES, tribes: TRIBES, groups: GROUPS, eraNameOf: (id) => eraById(id)?.name }), [TERRITORIES, TRIBES, GROUPS]);
  /** 點黏土場景：有對應事件就打開事件，部落打開族群，其他打開場景說明；鏡頭靠近並讓場景跳一下 */
  const openDiorama = (id: DioramaKind) => {
    const d = DIORAMAS.find((x) => x.id === id);
    if (!d) return;
    // 只有事件屬於目前時代才跳到事件（例：鄭氏時期點熱蘭遮城，不應把時代切回荷西時期）
    const evt = d.event_id ? EVENTS.find((e) => e.id === d.event_id) : undefined;
    if (evt && evt.era === shownTop.name) { select(evt.id); setSheetOpen(true); }
    else if (d.group_id) { openGroup(d.group_id); bump(id); }
    else { show({ kind: "diorama", id }); bump(id); }
    setFocus({ key: `diorama:${id}:${Date.now()}`, lat: d.lat, lng: d.lng, zoom: 4.2 });
  };
  const pickArea = (lat: number, lng: number) => {
    const t = mapTerritories.find((x) => inGeometry(x.geometry, lng, lat));
    if (t) return openTerritory(t.id, false);
    const g = mapGroups.find((x) => inGeometry(x.traditional_territory, lng, lat));
    if (g) openGroup(g.id);
  };

  const viewTerritory = view.kind === "territory" ? TERRITORIES.find((t) => t.id === view.id) : undefined;
  const viewTribe = view.kind === "tribe" ? TRIBES.find((t) => t.id === view.id) : undefined;
  const viewGroup = view.kind === "group" ? GROUPS.find((g) => g.id === view.id) : view.kind === "tribe" && viewTribe ? GROUPS.find((g) => g.id === viewTribe.group_id) : undefined;
  const viewDiorama = view.kind === "diorama" ? DIORAMAS.find((d) => d.id === view.id) : undefined;
  const evDiorama = dioramaOfEvent(ev.id);
  const selectedDiorama: DioramaKind | null = viewDiorama?.id ?? (view.kind === "event" && evDiorama && eraDioramas.includes(evDiorama) ? evDiorama.id : null);
  const eraColor = (ev.sub_era ? ROC_SUBS.find((s) => s.name === ev.sub_era)?.color : undefined) ?? ERAS.find((e) => e.name === ev.era)?.color ?? shownEra.color;
  const eraYears = `${formatYear(shownEra.start)} – ${shownEra.end >= 2030 ? "今" : formatYear(shownEra.end)}`;

  const tribeEra = (id: string): EraInfo | undefined => {
    const state = tribeStates.get(id);
    if (!state) return undefined;
    const linked = state.linkedEventIds.flatMap((i) => { const e = EVENTS.find((x) => x.id === i); return e ? [{ id: i, title: e.title, year_label: e.year_label }] : []; });
    return { label: `${shownEra.name}（${eraYears}）`, year: Math.round(mapYear), state, linked };
  };
  let card;
  let cardTitle = ev.title;
  if (viewTerritory) { card = <TerritoryCard territory={viewTerritory} />; cardTitle = viewTerritory.name; }
  else if (viewTribe && viewGroup) { card = <TribeCard tribe={viewTribe} group={viewGroup} onViewGroup={() => openGroup(viewGroup.id)} era={tribeEra(viewTribe.id)} routeIdx={pickedRoute} onRoute={(i) => openRoute(viewTribe.id, i)} onEvent={(id) => { select(id); setSheetOpen(true); }} />; cardTitle = viewTribe.name; }
  else if (view.kind === "group" && viewGroup) { card = <GroupCard group={viewGroup} tribes={getTribesByGroup(TRIBES, viewGroup.id)} onSelectTribe={openTribe} />; cardTitle = viewGroup.name; }
  else if (viewDiorama) { card = <DioramaCard d={viewDiorama} onEvent={viewDiorama.event_id ? () => select(viewDiorama.event_id!) : undefined} />; cardTitle = viewDiorama.name; }
  else card = <EventCard ev={ev} eraColor={eraColor} diorama={evDiorama && eraDioramas.includes(evDiorama) ? evDiorama : undefined} onDiorama={openDiorama} onOpenWorld={() => { setWorldOpen(true); setNamesOpen(false); setPlaceId(null); }} />;

  return (
    <main className={`app${chromeReady ? "" : " chrome-wait"}`} style={{ "--era": shownEra.color } as React.CSSProperties}>
      <section className="stage" aria-label="台灣立體地圖，可拖曳平移、滾輪縮放">
        <Taiwan
          selectedId={selectedId}
          eraId={era?.id ?? null}
          focus={focus}
          cmd={cmd}
          showEvents={layers.events && !namesOpen}
          hiddenEventIds={hiddenEventIds}
          places={namesOpen ? PLACES : NONE}
          placeId={placeId}
          onPlace={pickPlace}
          onSelect={(id) => { select(id); setSheetOpen(true); }}
          onIsland={onIsland}
          territories={mapTerritories}
          groups={mapGroups}
          groupColors={GROUP_COLORS}
          tribes={mapTribes}
          selectedTerritoryId={viewTerritory?.id ?? null}
          selectedGroupId={view.kind === "group" ? view.id : null}
          selectedTribeId={viewTribe?.id ?? null}
          activeTribeIds={activeTribeIds}
          onSelectTribe={openTribe}
          routes={routes}
          selectedRouteId={routeId}
          onPickRoute={(s) => openRoute(s.tribeId, s.index)}
          onPickArea={pickArea}
          layerOpacity={opacity}
          dioramas={eraDioramas}
          selectedDiorama={selectedDiorama}
          pulse={pulse}
          onPickDiorama={openDiorama}
        />
        <IslandLoading />
      </section>

      <header className="topbar">
        <p className="brand">台灣歷史地圖</p>
        <SearchBox data={searchData} onPick={pickHit} />
        <nav className="pills" aria-label="資料面板">
          <button className={groupsOpen ? "on" : ""} aria-pressed={groupsOpen} onClick={() => { setGroupsOpen(!groupsOpen); setGuideOpen(false); setWorldOpen(false); setNamesOpen(false); setGalleryOpen(false); }}>原住民族</button>
          <button className={guideOpen ? "on" : ""} aria-pressed={guideOpen} onClick={() => { setGuideOpen(!guideOpen); setGroupsOpen(false); setWorldOpen(false); setNamesOpen(false); setGalleryOpen(false); }}>時代重點</button>
          <button className={galleryOpen ? "on" : ""} aria-pressed={galleryOpen} onClick={() => { setGalleryOpen(!galleryOpen); setGroupsOpen(false); setGuideOpen(false); setWorldOpen(false); setNamesOpen(false); }}>角色圖鑑</button>
          <button className={namesOpen ? "on" : ""} aria-pressed={namesOpen} onClick={() => { setNamesOpen(!namesOpen); setGroupsOpen(false); setWorldOpen(false); setGuideOpen(false); if (namesOpen) setPlaceId(null); }}>名稱的故事</button>
          <button className={worldOpen ? "on" : ""} aria-pressed={worldOpen} onClick={() => { setWorldOpen(!worldOpen); setGroupsOpen(false); setNamesOpen(false); setGuideOpen(false); setPlaceId(null); }}>世界對照</button>
          <button className={`mode${mode === "solemn" ? " on" : ""}`} aria-pressed={mode === "solemn"} onClick={() => setMode(mode === "normal" ? "solemn" : "normal")}>嚴肅模式</button>
        </nav>
      </header>

      <div className="hero" aria-live="polite">
        <p className="hero-years">{eraYears}</p>
        <h1 className="hero-title">{shownEra.name}</h1>
        <button className="hero-guide" onClick={() => { setGuideOpen(true); setWorldOpen(false); setNamesOpen(false); }}>這個時代的重點整理</button>
        {eraDioramas.length > 0 && (
          <div className="cast">
            <span className="cast-label">地圖上的黏土場景</span>
            <ul>
              {eraDioramas.map((d) => (
                <li key={d.id}><button className={selectedDiorama === d.id ? "on" : ""} aria-pressed={selectedDiorama === d.id} onClick={() => openDiorama(d.id)}>{d.name}</button></li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {!namesOpen && (
        <aside className={`sheet${sheetOpen ? "" : " closed"}${sheetTall ? " tall" : ""}`} aria-label="詳細資料">
          <div className="sheet-grip" role="separator" aria-label="拖拉調整卡片高度，點一下展開或收起" onPointerDown={(e) => { grip.current = { y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerUp={onGripUp} onPointerCancel={() => { grip.current = null; }}><i /></div>
          <div className="sheet-bar">
            {view.kind !== "event" ? (
              <button className="sheet-back" onClick={() => setView({ kind: "event" })}>回到事件</button>
            ) : <span className="sheet-kicker">事件</span>}
            {!sheetOpen && <span className="sheet-peek">{cardTitle}</span>}
            <button className="sheet-toggle" aria-expanded={sheetOpen} onClick={() => setSheetOpen(!sheetOpen)}>{sheetOpen ? "收起" : "展開"}</button>
          </div>
          {sheetOpen && <div className="sheet-body">{card}</div>}
        </aside>
      )}

      <div className="map-tools" role="group" aria-label="地圖工具">
        <button aria-label="放大" onClick={() => setCmd((c) => ({ kind: "in", n: c.n + 1 }))}>＋</button>
        <button aria-label="縮小" onClick={() => setCmd((c) => ({ kind: "out", n: c.n + 1 }))}>－</button>
        <button aria-label="回到全島" onClick={() => setCmd((c) => ({ kind: "home", n: c.n + 1 }))}>全島</button>
        <button className={layersOpen ? "on" : ""} aria-expanded={layersOpen} onClick={() => { setLayersOpen(!layersOpen); setGroupsOpen(false); }}>圖層</button>
      </div>
      {layersOpen && (
        <LayerControl
          layers={layers}
          onLayer={(k, on) => setLayers((l) => ({ ...l, [k]: on }))}
          opacity={opacity}
          onOpacity={setOpacity}
          eraLabel={shownEra.name}
          territories={shownTerritories}
          groups={GROUPS}
          selectedTerritoryId={viewTerritory?.id ?? null}
          selectedGroupId={view.kind === "group" ? view.id : null}
          onTerritory={(id) => openTerritory(id, true)}
          onGroup={openGroup}
          onClose={() => setLayersOpen(false)}
          tribeGroups={tribeFilter}
          onTribeGroup={(id) => setTribeFilter((f) => toggleIn(f, id))}
          territoryTypes={typeFilter}
          onTerritoryType={(t) => setTypeFilter((f) => toggleIn(f, t))}
          typeCounts={typeCounts}
          onClearFilters={() => { setTribeFilter([]); setTypeFilter([]); }}
        />
      )}

      {groupsOpen && <GroupsPanel groups={GROUPS} selectedId={view.kind === "group" ? view.id : null} onPick={pickGroup} onClose={() => setGroupsOpen(false)} />}
      {namesOpen && <NamesPanel placeId={placeId} onPlace={pickPlace} onClose={() => { setNamesOpen(false); setPlaceId(null); }} />}
      {worldOpen && <WorldPanel eraId={shownTop.id} year={ev.year} onClose={() => setWorldOpen(false)} />}
      {galleryOpen && <FigureGallery onClose={() => setGalleryOpen(false)} onScene={(id) => openDiorama(id)} />}
      {guideOpen && <EraPanel eraId={shownEra.id} onClose={() => setGuideOpen(false)} onEra={(id) => onEra(id, "click")} />}

      <Timeline events={EVENTS} selectedId={selectedId} eraId={eraId} clayIds={CLAY_EVENT_IDS} onSelect={(id) => { select(id); setSheetOpen(true); }} onEra={onEra} />
    </main>
  );
}
