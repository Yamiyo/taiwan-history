"use client";
import { inventionsNear, regionName } from "@/lib/inventions";
import { formatYear } from "@/lib/timeline";

/** 事件卡「同一時間的世界」下方一行：該年前後約 30 年內的世界新發明，最多 3 項 */
export default function NewInventions({ year }: { year: number }) {
  const list = inventionsNear(year, 30, 3);
  if (list.length === 0) return null;
  return (
    <p className="world-inv">
      <b>當時世界的新發明：</b>
      {list.map((i, n) => (
        <span key={i.id}>{n ? "、" : ""}<span aria-hidden="true">{i.emoji}</span>{i.name}（{i.approx ? "約" : ""}{formatYear(i.year)}・{regionName(i)}）</span>
      ))}
    </p>
  );
}
