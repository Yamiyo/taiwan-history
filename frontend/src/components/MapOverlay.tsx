"use client";
// 地圖螢幕層：勢力名稱、族群名稱、舊地名、離島名稱、「重」字牌、圖釘數字泡泡，全部放在同一層 DOM。
// - MapOverlayDom（Canvas 外）：用 React 依資料畫出元素，之後不再因鏡頭移動而重繪。
// - OverlayProjector（Canvas 內）：每幀把 3D 位置投影到螢幕，做聚合與避讓，直接改元素的 transform／class。
//   只有鏡頭動了、資料變了或介面面板變了才重新排版。
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { createPortal } from "react-dom";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { centerBox, clusterPins, grow, placeLabels, type Box, type LabelCand } from "@/lib/screenLayout";

export type OverlayKind = "territory" | "group" | "place" | "island" | "seal";
export type OverlayItem = {
  key: string; kind: OverlayKind; pos: [number, number, number];
  title: string; sub?: string; color?: string; on: boolean;
  prio: number;
  /** 「重」字牌所屬的圖釘 */
  pinId?: string;
  /** 鏡頭距離超過這個值就不顯示（拉遠時隱藏小地名） */
  maxDist?: number;
};
export type OverlayPin = { id: string; pos: [number, number, number]; lat: number; lng: number; major: boolean; on: boolean; title: string; year: string };
export type OverlayBlocker = { pos: [number, number, number]; r: number };
export type ClusterHit = { lat: number; lng: number; n: number; ids: string[]; x: number; y: number };

export type OverlayReg = {
  items: OverlayItem[];
  pins: OverlayPin[];
  blockers: OverlayBlocker[];
  els: Map<string, HTMLElement>;
  sizes: Map<string, [number, number]>;
  clusterEls: (HTMLButtonElement | null)[];
  clusters: ClusterHit[];
  /** 被併進數字泡泡的圖釘（Marker 每幀讀這個決定要不要畫） */
  hiddenPins: Set<string>;
  dirty: boolean;
  /** 每次重新排版後通知（事件清單跟著泡泡走；泡泡消失就關掉） */
  onLayout?: () => void;
};
export const newOverlayReg = (): OverlayReg => ({ items: [], pins: [], blockers: [], els: new Map(), sizes: new Map(), clusterEls: [], clusters: [], hiddenPins: new Set(), dirty: true });

export const CLUSTER_POOL = 40;
const CLUSTER_R = 28; // 像素：圖釘距離小於這個就合併
const PIN_HEAD = 0.24; // 圖釘頭的高度（場景單位）
/** 會擋住地圖的介面元素 */
const UI_SELECTORS = [".topbar .brand", ".topbar .pills", ".hero-years", ".hero-title", ".hero-guide", ".cast", ".sheet", ".tl", ".map-tools", ".key", ".np", ".wp", ".eg", ".fg"];

/**
 * Canvas 外的 DOM：React 只在資料變動時重繪。
 * 點數字泡泡：打開事件清單（直接選，或「放大這一區」）。台北這種事件密集、放到最大也分不開的地方，靠清單選。
 */
export function MapOverlayDom({ reg, items, onZoom, onPick }: { reg: MutableRefObject<OverlayReg>; items: OverlayItem[]; onZoom: (c: ClusterHit) => void; onPick: (id: string) => void }) {
  // 字型延後載入：字型到了以後尺寸會變，清掉量好的尺寸重新排版
  useEffect(() => {
    const f = document.fonts;
    if (!f) return;
    const on = () => { reg.current.sizes.clear(); reg.current.dirty = true; };
    f.addEventListener("loadingdone", on);
    return () => f.removeEventListener("loadingdone", on);
  }, [reg]);
  const pool = useMemo(() => Array.from({ length: CLUSTER_POOL }, (_, i) => i), []);
  const [open, setOpen] = useState<ClusterHit | null>(null);
  const listEl = useRef<HTMLDivElement>(null);
  const ovEl = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  // 桌機：清單貼在泡泡上方；手機由 CSS 固定在畫面下方（忽略 transform）
  const place = () => {
    const r = ovEl.current?.getBoundingClientRect();
    const el = listEl.current;
    if (!el || !r) return;
    // 上方放得下就放泡泡上方，否則放下方；左右夾在畫面內
    const w = el.offsetWidth, h = el.offsetHeight;
    const x = Math.min(Math.max(r.left + pos.current.x, w / 2 + 8), window.innerWidth - w / 2 - 8);
    const y = r.top + pos.current.y;
    const above = y - 40 - h >= 8;
    el.style.transform = `translate3d(${x.toFixed(0)}px, ${(above ? y - 40 : y + 16).toFixed(0)}px, 0) translate(-50%, ${above ? "-100%" : "0"})`;
  };
  useEffect(() => {
    // 鏡頭還在滑動時也能點：清單跟著泡泡走，不會自己關掉
    const share = (a: string[], b: string[]) => a.some((id) => b.includes(id));
    reg.current.onLayout = () => {
      if (!open) return;
      // 重新分組時，跟著含有最多同一批事件的泡泡；找不到（移出畫面）就留在原處，由使用者自己關
      let c: ClusterHit | undefined, best = 0;
      for (const k of reg.current.clusters) { const n = k ? k.ids.filter((id) => open.ids.includes(id)).length : 0; if (n > best) { best = n; c = k; } }
      if (!c || !share(c.ids, open.ids)) return;
      if (c.x !== pos.current.x || c.y !== pos.current.y) { pos.current = { x: c.x, y: c.y }; place(); }
    };
    return () => { reg.current.onLayout = undefined; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reg, open]);
  useEffect(() => {
    if (!open) return;
    pos.current = { x: open.x, y: open.y };
    place();
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    // 點清單與泡泡以外的地方就關閉
    const away = (e: PointerEvent) => { const t = e.target as Element | null; if (!t?.closest(".map-cluster-list, .map-cluster")) setOpen(null); };
    window.addEventListener("keydown", esc);
    window.addEventListener("pointerdown", away);
    return () => { window.removeEventListener("keydown", esc); window.removeEventListener("pointerdown", away); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  const list = open ? open.ids.map((id) => reg.current.pins.find((p) => p.id === id)).filter((p): p is OverlayPin => !!p) : [];
  return (
    <>
    <div className="map-overlay" aria-hidden="false" ref={ovEl}>
      {items.map((it) => (
        <div
          key={it.key}
          ref={(el) => { if (el) reg.current.els.set(it.key, el); else { reg.current.els.delete(it.key); reg.current.sizes.delete(it.key); } }}
          className={`map-label ${it.kind}${it.on ? " on" : ""} off`}
          style={it.color ? ({ "--c": it.color } as React.CSSProperties) : undefined}
        >
          {it.kind === "seal" ? "重" : (
            <>
              {it.kind === "place" && <i aria-hidden="true" />}
              <b>{it.title}</b>
              {it.sub && <small>{it.sub}</small>}
            </>
          )}
        </div>
      ))}
      {pool.map((i) => (
        <button
          key={`c${i}`}
          ref={(el) => { reg.current.clusterEls[i] = el; }}
          className="map-cluster off"
          tabIndex={-1}
          onClick={() => { const c = reg.current.clusters[i]; if (c) setOpen((o) => (o && o.x === c.x && o.y === c.y ? null : c)); }}
        />
      ))}
    </div>
    {open && createPortal(
      // 放在 body：不被地圖層裁切，也不會被事件卡蓋住
      <div ref={listEl} className="map-cluster-list" role="dialog" aria-label={`這裡有 ${list.length} 個事件`}>
        <div className="mcl-head">
          <p>這裡有 {list.length} 個事件</p>
          <button className="mcl-close" aria-label="關閉清單" onClick={() => setOpen(null)}>✕</button>
        </div>
        <ul>
          {list.map((p) => (
            <li key={p.id}><button className={p.major ? "major" : ""} onClick={() => { setOpen(null); onPick(p.id); }}><span>{p.year}</span><b>{p.title}</b></button></li>
          ))}
        </ul>
        <button className="zoom" onClick={() => { setOpen(null); onZoom(open); }}>放大這一區</button>
      </div>,
      document.body,
    )}
    </>
  );
}

/** Canvas 內：投影、聚合、避讓 */
export function OverlayProjector({ reg }: { reg: MutableRefObject<OverlayReg> }) {
  const { camera, gl } = useThree();
  const st = useRef({ frame: 0, m: new THREE.Matrix4(), p: new THREE.Matrix4(), ui: [] as Box[], uiKey: "", W: 0, H: 0 });
  const v = useMemo(() => new THREE.Vector3(), []);
  const v2 = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    const R = reg.current, S = st.current;
    S.frame++;
    const rect = gl.domElement.getBoundingClientRect();
    const W = rect.width, H = rect.height;
    // 介面面板位置：每 20 幀取一次（面板會開合、捲動）
    let uiChanged = false;
    if (S.frame % 20 === 1 || W !== S.W || H !== S.H) {
      const ui: Box[] = [];
      for (const sel of UI_SELECTORS) document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) ui.push({ x0: r.left - rect.left, y0: r.top - rect.top, x1: r.right - rect.left, y1: r.bottom - rect.top });
      });
      const key = ui.map((b) => `${b.x0 | 0},${b.y0 | 0},${b.x1 | 0},${b.y1 | 0}`).join(";");
      if (key !== S.uiKey) { S.uiKey = key; S.ui = ui; uiChanged = true; }
    }
    camera.updateMatrixWorld();
    const moved = !S.m.equals(camera.matrixWorld) || !S.p.equals(camera.projectionMatrix) || W !== S.W || H !== S.H;
    if (!moved && !uiChanged && !R.dirty) return;
    S.m.copy(camera.matrixWorld); S.p.copy(camera.projectionMatrix); S.W = W; S.H = H;
    R.dirty = false;

    const proj = (p: readonly number[], lift = 0) => {
      v.set(p[0], p[1] + lift, p[2]).project(camera);
      return { x: ((v.x + 1) / 2) * W, y: ((1 - v.y) / 2) * H, ok: v.z < 1 && v.z > -1 };
    };
    // 鏡頭到地面的距離（俯角固定，以高度換算），用來決定小地名要不要顯示
    const dist = camera.position.y / 0.84;
    const view: Box = { x0: 0, y0: 0, x1: W, y1: H };

    // 1. 圖釘聚合
    const pinPts = R.pins.map((p) => ({ p, s: proj(p.pos) })).filter(({ s }) => s.ok && s.x > -40 && s.x < W + 40 && s.y > -40 && s.y < H + 40);
    const { clusters, hidden } = clusterPins(pinPts.map(({ p, s }) => ({ id: p.id, x: s.x, y: s.y, major: p.major, fixed: p.on })), CLUSTER_R);
    R.hiddenPins = hidden;
    const obstacles: Box[] = [...S.ui];
    R.clusters = [];
    for (let i = 0; i < CLUSTER_POOL; i++) {
      const el = R.clusterEls[i];
      if (!el) continue;
      const c = clusters[i];
      if (!c) { el.classList.add("off"); continue; }
      const members = pinPts.filter(({ p }) => c.ids.includes(p.id)).map(({ p }) => p);
      R.clusters[i] = { lat: members.reduce((s, m) => s + m.lat, 0) / members.length, lng: members.reduce((s, m) => s + m.lng, 0) / members.length, n: members.length, ids: c.ids, x: c.x, y: c.y };
      el.textContent = String(c.ids.length);
      el.classList.toggle("major", c.major);
      el.classList.remove("off");
      el.style.transform = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
      el.setAttribute("aria-label", `${c.ids.length} 個事件，點一下放大`);
      obstacles.push({ x0: c.x - 18, y0: c.y - 36, x1: c.x + 18, y1: c.y });
    }
    // 2. 單獨顯示的圖釘（標籤要讓開）
    const pinBoxes: Box[] = [];
    const pinHead = new Map<string, { x: number; y: number }>();
    for (const { p, s } of pinPts) {
      if (hidden.has(p.id)) continue;
      const h = proj(p.pos, PIN_HEAD + (p.on ? 0.1 : 0));
      pinHead.set(p.id, h);
      pinBoxes.push({ x0: Math.min(s.x, h.x) - 10, y0: h.y - 10, x1: Math.max(s.x, h.x) + 10, y1: s.y + 2 });
    }
    // 3. 黏土場景
    for (const b of R.blockers) {
      const c = proj(b.pos, 0.08);
      if (!c.ok) continue;
      v2.set(b.pos[0] + b.r, b.pos[1], b.pos[2]).project(camera);
      const rx = Math.abs(((v2.x + 1) / 2) * W - c.x);
      obstacles.push(centerBox(c.x, c.y, rx * 2, rx * 1.6));
    }
    // 4. 標籤
    const cands: LabelCand[] = [];
    const anchor = new Map<string, { x: number; y: number }>();
    for (const it of R.items) {
      const el = R.els.get(it.key);
      if (!el) continue;
      if (it.maxDist && dist > it.maxDist && !it.on) continue;
      let a: { x: number; y: number; ok: boolean };
      if (it.kind === "seal") {
        const h = it.pinId ? pinHead.get(it.pinId) : undefined;
        if (!h) continue; // 圖釘被併進泡泡或在畫面外
        a = { x: h.x, y: h.y - 6, ok: true };
      } else a = proj(it.pos);
      if (!a.ok) continue;
      let sz = R.sizes.get(it.key);
      if (!sz || sz[0] === 0) { sz = [el.offsetWidth, el.offsetHeight]; R.sizes.set(it.key, sz); }
      const [w, h] = sz;
      const box: Box = it.kind === "seal" ? { x0: a.x - w / 2, y0: a.y - h, x1: a.x + w / 2, y1: a.y }
        : it.kind === "place" ? { x0: a.x - 7, y0: a.y - h / 2, x1: a.x - 7 + w, y1: a.y + h / 2 }
        : centerBox(a.x, a.y, w, h);
      anchor.set(it.key, a);
      cands.push({ key: it.key, box: grow(box, 3), prio: it.on ? -1 : it.prio, ignorePins: it.kind === "seal" });
    }
    const shown = placeLabels(cands, obstacles, pinBoxes, view);
    for (const it of R.items) {
      const el = R.els.get(it.key);
      if (!el) continue;
      const a = anchor.get(it.key);
      if (!a || !shown.has(it.key)) { el.classList.add("off"); continue; }
      const t = it.kind === "seal" ? "translate(-50%, -100%)" : it.kind === "place" ? "translate(-7px, -50%)" : "translate(-50%, -50%)";
      el.style.transform = `translate3d(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px, 0) ${t}`;
      el.classList.remove("off");
    }
    R.onLayout?.();
  });
  return null;
}
