"use client";
import { useEffect } from "react";

// 各字型分開載入：其中一個失敗時不影響其他。離線時退回系統字型（PingFang TC、微軟正黑體）
const FONTS = [
  "https://fonts.googleapis.com/css2?family=Huninn&display=swap", // 粉圓：圓潤的標題字，配合黏土風
  "https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;900&display=swap",
];

/**
 * 網頁字型延後載入：等 3D 島出現（island-state = ready / failed）後，再等瀏覽器閒下來才加上字型樣式表。
 * 首頁先用系統字型畫出來（原本 display=swap 也是先用系統字型），只是換字型的時間點往後移，最後外觀相同。
 * shortcut: 最多等 8 秒就載入；若之後改成自架字型並預先切字，可回到 <head> 直接載入。
 */
export default function DeferredFonts() {
  useEffect(() => {
    let done = false;
    const add = () => {
      if (done) return;
      done = true;
      for (const href of FONTS) {
        const l = document.createElement("link");
        l.rel = "stylesheet"; l.href = href;
        document.head.appendChild(l);
      }
    };
    const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(add, { timeout: 2000 }) : setTimeout(add, 200));
    const on = () => idle();
    window.addEventListener("island-state", on, { once: true });
    const t = setTimeout(add, 8000);
    return () => { window.removeEventListener("island-state", on); clearTimeout(t); };
  }, []);
  return null;
}
