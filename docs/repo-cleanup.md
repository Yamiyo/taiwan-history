# 公開 repo 文件整理（P2-5、P2-6、P2-7）

repo 在 GitHub 是公開的，所以把本機路徑與內部工具字樣拿掉，並在 README 補資料與圖片授權說明。只改文字，沒改程式邏輯。

## 改了哪些檔

### 1. 本機絕對路徑（共 12 處，4 個檔改成暫存路徑，1 個檔改成 repo 相對路徑）
| 檔案 | 處數 | 改法 |
|---|---|---|
| docs/events-live.md | 2 | 截圖路徑改為 `$TMPDIR/…` |
| docs/loading-indicator.md | 4 | 同上 |
| docs/polish-perf-2.md | 2 | 同上 |
| docs/style-phase4.md | 2 | 同上 |
| docs/round2.md | 4 | 改為 `docs/screenshots/…`（相對 repo 根目錄） |

events-live、loading-indicator、polish-perf-2、style-phase4 的截圖是當時的暫存檔，不在 repo 內，所以只留檔名與資料夾說明。

### 2. 內部工具字樣（共 14 處，`$KIROCREW_SCRATCH` 改為 `$TMPDIR`）
browser-check.md 1、fixes-1210.md 1、inventions.md 1、perf-report.md 3、polish-perf-2.md 3、roc-era-and-perf.md 1、round3.md 1、style-phase4.md 1，以及 `frontend/scripts/gen-roc-territories.py` 2 處（只在檔頭用法註解）。`python3 -m py_compile` 通過。

### 3. README.md
新增「資料與圖片授權」一節，並明寫「本專案沒有 LICENSE 檔，程式碼授權尚未決定」。沒有新增 LICENSE，也沒有寫程式碼授權。

## 授權說明的來源（都已讀過原頁）
- Natural Earth 使用條款：https://www.naturalearthdata.com/about/terms-of-use/ ，寫明公有領域、不需許可、不需署名。
- AWS Terrain Tiles：https://registry.opendata.aws/terrain-tiles/ ，署名細節：https://github.com/tilezen/joerd/blob/master/docs/attribution.md 。後者已讀；registry 頁面只作連結，未逐字引用其授權句。
- Wikimedia Commons 再利用說明：https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia 。已讀；內容是各檔授權不同，須看檔案頁。
- 網站內照片欄位（`events.json` 的 `photos`）含 attribution、license、license_url，已抽查第一筆。

## 還沒處理
- LICENSE 檔與程式碼授權：由使用者決定。
- 未逐一核對 25 張照片的授權是否都正確；以 Commons 檔案頁為準。
- AWS Terrain Tiles 實際混用哪些資料集，沒有逐格核對。
- `git grep -i kirocrew` 只確認在我負責的檔案範圍內已清空。
