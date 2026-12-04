import { WORLD, worldAt } from "@/lib/world";
import dynamic from "next/dynamic";
import { formatYear } from "@/lib/timeline";

const NewInventions = dynamic(() => import("./NewInventions"), { ssr: false }); // 懶載入發明資料

/** 事件卡上的「同一時間的世界」小表：同一年份的中國、日本、歐洲、美洲 */
export default function WorldTable({ year, onOpen }: { year: number; onOpen?: () => void }) {
  return (
    <details className="world" open>
      <summary>同一時間的世界（{formatYear(year)}前後）</summary>
      <table>
        <tbody>
          {worldAt(year).map((r) => (
            <tr key={r.id}>
              <th scope="row">{r.name}</th>
              <td>
                <b>{r.seg.label}</b>
                <span className="yrs">{formatYear(r.seg.start)}–{r.seg.end >= 2030 ? "今" : formatYear(r.seg.end)}</span>
                {r.seg.note && <div className="note">{r.seg.note}</div>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <NewInventions year={year} />
      {onOpen && <button type="button" className="world-more" onClick={onOpen}>看完整對照（各時代 × 九個地區）→</button>}
      <div className="note">年代為概略分期，僅供對照。資料來源：{WORLD.sources.map((s, i) => <span key={s.url}>{i ? "、" : ""}<a href={s.url} target="_blank" rel="noopener noreferrer">{s.title.split("（")[0]}</a></span>)}</div>
    </details>
  );
}
