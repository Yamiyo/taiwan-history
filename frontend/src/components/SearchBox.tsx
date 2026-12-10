"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { buildIndex, search, KIND_LABEL, type Hit, type IndexInput } from "@/lib/search";

type Props = {
  /** 第一次打開搜尋時才用這份資料建索引 */
  data: IndexInput;
  onPick: (hit: Hit) => void;
};

/** 頂列搜尋：事件、地區、部落、族群，結果分組。↑↓選、Enter 開、Esc 關；輸入法組字中不搜尋。手機是一顆按鈕，打開後才出現輸入框 */
export default function SearchBox({ data, onPick }: Props) {
  const [open, setOpen] = useState(false);       // 手機：輸入框是否展開
  const [armed, setArmed] = useState(false);     // 是否已經第一次打開過（才建索引）
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");        // 真正拿去搜的字：組字結束才更新
  const [cursor, setCursor] = useState(0);
  const [listOpen, setListOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const composing = useRef(false);

  const index = useMemo(() => (armed ? buildIndex(data) : null), [armed, data]);
  const groups = useMemo(() => (index ? search(index, query) : []), [index, query]);
  const flat = useMemo(() => groups.flatMap((g) => g.hits), [groups]);
  useEffect(() => setCursor(0), [query]);

  const arm = () => { setArmed(true); setListOpen(true); };
  const close = () => { setListOpen(false); setOpen(false); input.current?.blur(); };
  const pick = (h: Hit) => { onPick(h); setText(h.title); close(); };

  useEffect(() => {
    if (!listOpen) return;
    const on = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setListOpen(false); };
    window.addEventListener("pointerdown", on);
    return () => window.removeEventListener("pointerdown", on);
  }, [listOpen]);
  useEffect(() => { if (open) input.current?.focus(); }, [open]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.nativeEvent.isComposing || composing.current || e.keyCode === 229) return; // 組字中的按鍵留給輸入法
    if (e.key === "ArrowDown") { e.preventDefault(); setListOpen(true); setCursor((c) => Math.min(flat.length - 1, c + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setCursor((c) => Math.max(0, c - 1)); }
    else if (e.key === "Enter") { if (listOpen && flat[cursor]) { e.preventDefault(); pick(flat[cursor]); } }
    else if (e.key === "Escape") { e.preventDefault(); close(); }
  };

  let n = -1;
  return (
    <div ref={box} className={`sr${open ? " open" : ""}`} role="search">
      <button className="sr-btn" aria-label="搜尋" aria-expanded={open} onClick={() => { setOpen(true); arm(); }}>搜尋</button>
      <input
        ref={input}
        className="sr-input"
        type="text"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        placeholder="搜尋事件、地區、部落、族群"
        aria-label="搜尋事件、地區、部落、族群"
        role="combobox"
        aria-expanded={listOpen && query.trim() !== ""}
        aria-controls="sr-list"
        aria-activedescendant={flat[cursor] ? `sr-${cursor}` : undefined}
        value={text}
        onFocus={arm}
        onChange={(e) => { setText(e.target.value); setListOpen(true); if (!composing.current && !(e.nativeEvent as InputEvent).isComposing) setQuery(e.target.value); }}
        onCompositionStart={() => { composing.current = true; }}
        onCompositionEnd={(e) => { composing.current = false; setQuery(e.currentTarget.value); }}
        onKeyDown={onKey}
      />
      {open && <button className="sr-x" aria-label="關閉搜尋" onClick={() => { setText(""); setQuery(""); close(); }}>×</button>}
      {listOpen && query.trim() !== "" && (
        <div className="sr-list" id="sr-list" role="listbox" aria-label="搜尋結果">
          {groups.length === 0 && <p className="sr-empty">找不到「{query.trim()}」。可以試試較短的字，例如地名或族名。</p>}
          {groups.map((g) => (
            <section key={g.kind} aria-label={KIND_LABEL[g.kind]}>
              <h3>{KIND_LABEL[g.kind]}</h3>
              {g.hits.map((h) => {
                n++;
                const i = n;
                return (
                  <div key={`${h.kind}:${h.id}`} id={`sr-${i}`} role="option" aria-selected={i === cursor} className={i === cursor ? "on" : ""} onPointerEnter={() => setCursor(i)} onClick={() => pick(h)}>
                    <b>{h.title}</b><small>{h.sub}</small>
                  </div>
                );
              })}
              {g.more > 0 && <p className="sr-more">還有 {g.more} 筆，輸入更多字可以縮小範圍</p>}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
