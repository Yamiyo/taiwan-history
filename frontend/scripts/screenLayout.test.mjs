// node --test scripts/screenLayout.test.mjs（需 Node 22.18+ 直接載入 .ts）
// 地圖螢幕層的版面演算法：圖釘聚合、標籤避讓、對焦可視區
import test from "node:test";
import assert from "node:assert/strict";
import { clusterPins, placeLabels, freeAreaOffset, centerBox, clusterListPos } from "../src/lib/screenLayout.ts";

test("太近的圖釘合併成泡泡，遠的保持單獨", () => {
  const { clusters, hidden } = clusterPins([
    { id: "a", x: 100, y: 100, major: false, fixed: false },
    { id: "b", x: 110, y: 105, major: false, fixed: false },
    { id: "c", x: 300, y: 300, major: false, fixed: false },
  ], 28);
  assert.equal(clusters.length, 1);
  assert.deepEqual(clusters[0].ids.sort(), ["a", "b"]);
  assert.ok(hidden.has("a") && hidden.has("b") && !hidden.has("c"));
  assert.equal(clusters[0].x, 105);
});

test("選中的圖釘永遠單獨顯示，不併入泡泡", () => {
  const { clusters, hidden } = clusterPins([
    { id: "sel", x: 100, y: 100, major: false, fixed: true },
    { id: "b", x: 104, y: 100, major: false, fixed: false },
  ], 28);
  assert.equal(clusters.length, 0, "只剩一根非選中圖釘，不成泡泡");
  assert.ok(!hidden.has("sel") && !hidden.has("b"));
});

test("泡泡含重大事件時標為 major", () => {
  const { clusters } = clusterPins([
    { id: "a", x: 0, y: 0, major: false, fixed: false },
    { id: "m", x: 10, y: 0, major: true, fixed: false },
  ], 28);
  assert.equal(clusters.length, 1);
  assert.ok(clusters[0].major);
});

const view = { x0: 0, y0: 0, x1: 1000, y1: 800 };

test("標籤依優先順序擺放，後擺的撞到就隱藏", () => {
  const shown = placeLabels([
    { key: "low", box: centerBox(100, 100, 80, 20), prio: 5 },
    { key: "high", box: centerBox(110, 100, 80, 20), prio: 1 },
    { key: "far", box: centerBox(500, 500, 80, 20), prio: 9 },
  ], [], [], view);
  assert.ok(shown.has("high") && shown.has("far") && !shown.has("low"));
});

test("壓到介面卡片或圖釘的標籤隱藏；「重」字牌可以貼在圖釘上", () => {
  const sheet = { x0: 600, y0: 0, x1: 1000, y1: 800 };
  const pin = { x0: 190, y0: 190, x1: 210, y1: 230 };
  const shown = placeLabels([
    { key: "underSheet", box: centerBox(700, 300, 60, 20), prio: 1 },
    { key: "onPin", box: centerBox(200, 200, 60, 20), prio: 1 },
    { key: "seal", box: centerBox(200, 200, 20, 20), prio: 0, ignorePins: true },
    { key: "offscreen", box: centerBox(-10, 300, 60, 20), prio: 1 },
  ], [sheet], [pin], view);
  assert.ok(!shown.has("underSheet"), "在卡片下方");
  assert.ok(!shown.has("offscreen"), "超出畫面");
  assert.ok(shown.has("seal"), "字牌可壓自己的圖釘");
  assert.ok(!shown.has("onPin"), "一般標籤讓開圖釘（也被字牌佔位）");
});

test("對焦：右側卡片與底部時間軸遮住時，目標往左上的可視區中央移", () => {
  const W = 1400, H = 900;
  const { ox, oy } = freeAreaOffset(W, H, [
    { x0: 980, y0: 76, x1: 1380, y1: 680 },  // 右側卡片
    { x0: 20, y0: 700, x1: 1380, y1: 884 },  // 時間軸
    { x0: 20, y0: 16, x1: 1380, y1: 66 },    // 頂列
  ]);
  assert.equal(ox, 980 / 2 - W / 2);       // 可視區 0~980
  assert.equal(oy, (66 + 700) / 2 - H / 2); // 可視區 66~700
  assert.ok(ox < 0 && oy < 0);
});

test("對焦：沒有遮擋時不偏移；可視區太窄時也不偏移", () => {
  assert.deepEqual(freeAreaOffset(1000, 800, []), { ox: 0, oy: 0 });
  const r = freeAreaOffset(1000, 800, [{ x0: 460, y0: 0, x1: 1000, y1: 800 }, { x0: 0, y0: 0, x1: 50, y1: 800 }]);
  assert.equal(r.ox, 460 / 2 - 500); // 左邊的窄條不算右側面板
});

test("泡泡事件清單：上方放得下放上方，否則放下方；左右不超出畫面", () => {
  assert.deepEqual(clusterListPos(500, 600, 300, 320, 1440), { x: 500, y: 560, above: true });
  assert.deepEqual(clusterListPos(500, 200, 300, 320, 1440), { x: 500, y: 216, above: false });
  assert.equal(clusterListPos(20, 600, 300, 320, 1440).x, 158, "靠左時夾到 w/2 + 8");
  assert.equal(clusterListPos(1430, 600, 300, 320, 1440).x, 1282, "靠右時夾到 W - w/2 - 8");
});

test("可視區：手機底部抽屜與時間軸、頂列都扣掉；抽屜太高（可視區 < 15%）才放棄偏移", async () => {
  const { freeArea } = await import("../src/lib/screenLayout.ts");
  const W = 390, H = 844;
  const top = { x0: 10, y0: 10, x1: 380, y1: 56 }, sheet = { x0: 10, y0: 346, x1: 380, y1: 650 }, tl = { x0: 10, y0: 664, x1: 380, y1: 836 };
  const a = freeArea(W, H, [top, sheet, tl]);
  assert.deepEqual(a, { x0: 0, y0: 56, x1: 390, y1: 346 });
  assert.deepEqual(freeArea(W, H, [top, { ...sheet, y0: 120 }, tl]), { x0: 0, y0: 0, x1: 390, y1: 844 });
  // 抽屜收起（只剩一條標題列）時，可視區到標題列上緣
  assert.equal(freeArea(W, H, [top, { x0: 10, y0: 560, x1: 380, y1: 650 }, tl]).y1, 560);
});
