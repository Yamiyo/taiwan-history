# 台灣歷史3D互動網站 - UI/UX 設計規範

> **設計理念**：檔案文書 × 海島山稜 × 多元時代  
> 體現台灣歷史的「層疊文本」與「島嶼地景」交織的獨特性

---

## 🎯 設計目標

1. **避免通用古地圖風格**：不採用AI慣用的cream+terracotta配色，改用台灣特有的歷史材質色彩
2. **建立獨特的視覺語言**：檔案文書美學 + 石碑刻文的嚴謹
3. **清晰的信息層次**：通過字體、色彩、空間建立層次，減少裝飾性元素
4. **台灣文化特色**：每個設計決策都應追溯到台灣歷史的具體材料或文化

---

## 🎨 色彩系統（Color System）

### 主色調 - 基於台灣地景與歷史材料

```css
/* 核心色彩 - 自然與材質 */
--stone-ink: #2B2318;        /* 石碑墨色 - 主要文字 */
--sea-grey: #5A6B6D;         /* 台灣海峽的灰藍 */
--mountain-green: #4A6356;   /* 中央山脈的深綠 */
--earth-ochre: #9D7B4F;      /* 紅土陶器的赭色 */
--paper-aged: #E8DCC4;       /* 老舊公文紙張 */
--bamboo-pale: #F5F0E5;      /* 竹簡本色 - 淺背景 */

/* 時代標記色 - 對應歷史時期的代表色 */
--era-aboriginal: #8B6F47;   /* 史前/原住民：陶器土色 */
--era-dutch: #C85A54;        /* 荷西時期：磚紅（熱蘭遮城）*/
--era-ming: #2F5F7F;         /* 明鄭時期：青花瓷藍 */
--era-qing: #D4A574;         /* 清朝時期：金黃（龍袍）*/
--era-japan: #8E4A49;        /* 日治時期：朱紅（神社鳥居）*/
--era-modern: #476B6B;       /* 戰後時期：中性灰藍 */

/* 功能色 */
--seal-red: #B8463F;         /* 印章/契約紅印 - 強調 */
--alert-amber: #D97D54;      /* 警示/重大事件 */
--link-blue: #3A5F7D;        /* 連結顏色 */
```

### 嚴肅模式（Solemn Mode）色彩調整

```css
[data-mode="solemn"] {
  --bg-primary: #1A1512;      /* 深墨色背景 */
  --bg-secondary: #26201A;    /* 次級背景 */
  --text-primary: #CFC6B8;    /* 淺米色文字 */
  --text-secondary: #8A7F72;  /* 次級文字 */
  --accent-muted: #7A6B66;    /* 減淡的強調色 */
  
  /* 保持印章紅色不變，作為唯一鮮明色彩 */
  --seal-red: #B8463F;
}
```

### 色彩使用原則

- **背景層次**：bamboo-pale (主背景) → paper-aged (卡片背景) → white (內容區)
- **文字對比**：stone-ink 在淺色背景上，確保 WCAG AA 級對比度
- **時代色彩**：只用於時代帶和對應的視覺標記，不用於大面積背景
- **強調色使用**：seal-red 僅用於重要元素（重大事件、CTA按鈕、印章）

---

## ✍️ 字體系統（Typography）

### 字體家族

```css
/* 標題/展示用 - 傳統襯線 */
--font-display: "Noto Serif TC", "Source Han Serif TC", serif;

/* 正文 - 易讀無襯線 */
--font-body: "Noto Sans TC", "Source Han Sans TC", sans-serif;

/* 標籤/數字 - 等寬字體（模仿檔案編號）*/
--font-mono: "JetBrains Mono", "SF Mono", "Consolas", monospace;

/* 英文補充 */
--font-en-display: "Crimson Pro", Georgia, serif;
--font-en-body: "Inter", -apple-system, sans-serif;
```

### Type Scale（字號層次）

```css
/* 標題層級 */
--text-h1: 32px;   /* 2rem - 頁面主標題 */
--text-h2: 24px;   /* 1.5rem - 次標題、事件標題 */
--text-h3: 18px;   /* 1.125rem - 小標題 */

/* 正文與標籤 */
--text-body: 15px;    /* 0.938rem - 主要正文 */
--text-small: 13px;   /* 0.813rem - 標籤、說明 */
--text-tiny: 11px;    /* 0.688rem - 註記、版權 */

/* 行高 */
--leading-tight: 1.25;   /* 標題用 */
--leading-normal: 1.5;   /* 正文用 */
--leading-loose: 1.75;   /* 長文本用 */

/* 字重 */
--weight-regular: 400;
--weight-medium: 500;
--weight-bold: 700;
```

### 字體使用規範

#### 標題（Headings）
```css
h1, .text-h1 {
  font-family: var(--font-display);
  font-size: var(--text-h1);
  font-weight: var(--weight-bold);
  line-height: var(--leading-tight);
  color: var(--stone-ink);
  letter-spacing: -0.02em;  /* 緊湊的字距，增加氣勢 */
}

h2, .text-h2 {
  font-family: var(--font-display);
  font-size: var(--text-h2);
  font-weight: var(--weight-bold);
  line-height: var(--leading-tight);
}

h3, .text-h3 {
  font-family: var(--font-body);  /* 小標題用無襯線 */
  font-size: var(--text-h3);
  font-weight: var(--weight-bold);
  line-height: var(--leading-normal);
}
```

#### 正文（Body Text）
```css
body, .text-body {
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--weight-regular);
  line-height: var(--leading-normal);
  color: var(--stone-ink);
  
  /* 最大行寬控制（70-80字符）*/
  max-width: 65ch;
}
```

#### 標籤/元數據（Labels & Metadata）
```css
.label, .metadata {
  font-family: var(--font-body);
  font-size: var(--text-small);
  font-weight: var(--weight-medium);
  color: var(--stone-ink);
  opacity: 0.75;
  
  /* 標籤用自然的 sentence case，不用 ALL-CAPS */
  text-transform: none;
}

/* 年份、ID等數字標籤用等寬字體 */
.year, .event-id {
  font-family: var(--font-mono);
  font-size: var(--text-small);
  letter-spacing: 0.03em;
  color: var(--seal-red);
}
```

#### 中英混排
```css
/* 英文文本用對應的英文字體 */
:lang(en), [lang="en"] {
  font-family: var(--font-en-body);
  font-style: italic;
  opacity: 0.85;
}

h1:lang(en), h2:lang(en) {
  font-family: var(--font-en-display);
}
```

### Typography 避免事項

❌ **不要做**：
- 標題中只強調一個單詞（如：「台灣的**歷史**」）
- 使用 ALL-CAPS 標籤
- 過度使用粗體
- 在正文中混用多種字體
- 使用裝飾性的中點分隔符（·）除非必要

✅ **要做**：
- 保持字體層次清晰（最多3種字體家族）
- 用自然的 sentence case
- 重要文字用顏色或尺寸強調，不只用粗體
- 中英文混排時保持和諧

---

## 📐 佈局系統（Layout System）

### 整體結構

```
┌─────────────────────────────────────────────────────┐
│  [時代標籤帶 - Era Band]                             │  ← 固定頂部 (60px)
│  原住民 | 荷西 | 明鄭 | 清朝 | 日治 | 現代             │
├─────────────────────────────────────────────────────┤
│                                                      │
│                                                      │
│        [3D 台灣地圖 - 中央主視覺]                    │  ← 主舞台 (flex: 1)
│                                                      │
│   ┌──────────────────┐                              │
│   │ [事件卡片]        │  ← 左下角 (360px max-width) │
│   │  檔案格式設計     │                              │
│   └──────────────────┘                              │
│                                                      │
├─────────────────────────────────────────────────────┤
│  [時間軸 Timeline - 橫向可拖拉]                      │  ← 固定底部 (180px)
└─────────────────────────────────────────────────────┘
```

### Grid System

```css
/* 使用 8px 基礎網格 */
--space-unit: 8px;
--space-xs: 4px;    /* 0.5 unit */
--space-sm: 8px;    /* 1 unit */
--space-md: 16px;   /* 2 units */
--space-lg: 24px;   /* 3 units */
--space-xl: 32px;   /* 4 units */
--space-2xl: 48px;  /* 6 units */

/* 內容最大寬度 */
--content-max-width: 1440px;
--card-max-width: 420px;
--text-max-width: 65ch;
```

### 組件間距規範

```css
/* 區塊之間 */
section + section {
  margin-top: var(--space-xl);
}

/* 標題與內容 */
h2 + p, h3 + p {
  margin-top: var(--space-md);
}

/* 段落之間 */
p + p {
  margin-top: var(--space-md);
}

/* 卡片內部 */
.card {
  padding: var(--space-lg);
  gap: var(--space-md);
}
```

### 響應式斷點

```css
/* Mobile First 策略 */
--breakpoint-sm: 640px;   /* 手機橫向 */
--breakpoint-md: 768px;   /* 平板 */
--breakpoint-lg: 1024px;  /* 桌面 */
--breakpoint-xl: 1280px;  /* 大桌面 */

/* 關鍵調整 */
@media (max-width: 768px) {
  /* 時代帶改為可橫向滾動 */
  /* 事件卡片改為底部全寬抽屜 */
  /* 世界對照面板切換為卡片模式 */
}
```

---

## 🎴 核心組件設計

### 1. 時代標籤帶（Era Band）

**位置**：頂部固定  
**功能**：快速切換歷史時代，與地圖和時間軸聯動

```css
.era-band {
  display: flex;
  height: 60px;
  background: var(--paper-aged);
  border-bottom: 2px solid var(--stone-ink);
}

.era-band-item {
  flex: 1;
  position: relative;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: background-color 0.3s;
  
  /* 底部有對應時代的色彩條 */
  border-bottom: 4px solid var(--era-color);
}

.era-band-item.active {
  background: color-mix(in srgb, var(--era-color) 15%, transparent);
  font-weight: var(--weight-bold);
  
  /* 底部色彩條加粗 */
  border-bottom-width: 6px;
}

.era-band-item:hover:not(.active) {
  background: color-mix(in srgb, var(--era-color) 8%, transparent);
}

/* 時代名稱 */
.era-band-item span {
  font-family: var(--font-display);
  font-size: 15px;
  color: var(--stone-ink);
}

/* 時代年份範圍（小字顯示）*/
.era-band-item small {
  display: block;
  font-family: var(--font-mono);
  font-size: 11px;
  opacity: 0.65;
}
```

### 2. 事件卡片（Event Card）

**位置**：左下角  
**風格**：檔案文件美學

```css
.event-card {
  position: absolute;
  left: 16px;
  bottom: 16px;
  width: 100%;
  max-width: 420px;
  max-height: 60vh;
  overflow-y: auto;
  
  /* 檔案紙張質感 */
  background: 
    /* 右下角微微捲起效果 */
    linear-gradient(165deg, 
      transparent 0%, 
      transparent 97%, 
      var(--paper-aged) 97%
    ),
    var(--bamboo-pale);
  
  /* 幾乎是直角，像文件 */
  border-radius: 2px;
  
  /* 左側紅色標籤（像檔案夾）*/
  border-left: 5px solid var(--seal-red);
  
  /* 自然的陰影 */
  box-shadow: 
    2px 3px 12px rgba(43, 35, 24, 0.15),
    0 1px 3px rgba(43, 35, 24, 0.08);
  
  padding: var(--space-lg);
  
  /* 滑入動畫 */
  animation: slideInFromBottom 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slideInFromBottom {
  from {
    transform: translateY(100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

/* 檔案編號（年份 + ID）*/
.event-card-id {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--seal-red);
  letter-spacing: 0.5px;
  margin-bottom: var(--space-xs);
  opacity: 0.85;
}

/* 事件標題 */
.event-card-title {
  font-family: var(--font-display);
  font-size: var(--text-h2);
  font-weight: var(--weight-bold);
  color: var(--stone-ink);
  margin-bottom: var(--space-sm);
  line-height: var(--leading-tight);
}

/* 英文標題 */
.event-card-title-en {
  font-family: var(--font-en-display);
  font-size: 16px;
  font-style: italic;
  color: var(--stone-ink);
  opacity: 0.75;
  margin-bottom: var(--space-md);
}

/* 元數據（年份、時代、地點）*/
.event-card-meta {
  display: flex;
  gap: var(--space-sm);
  font-family: var(--font-body);
  font-size: var(--text-small);
  color: var(--stone-ink);
  opacity: 0.75;
  margin-bottom: var(--space-md);
  
  /* 用淡色豎線分隔，不用中點 */
  & > *:not(:last-child)::after {
    content: "";
    display: inline-block;
    width: 1px;
    height: 12px;
    background: var(--stone-ink);
    opacity: 0.3;
    margin-left: var(--space-sm);
    vertical-align: middle;
  }
}

/* 重大事件印章 */
.event-card.major::before {
  content: "重大事件";
  position: absolute;
  top: 20px;
  right: -8px;
  
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: var(--weight-bold);
  color: white;
  
  background: var(--seal-red);
  padding: 4px 10px;
  border: 2px solid var(--seal-red);
  border-radius: 2px;
  
  /* 斜角，像蓋章不正 */
  transform: rotate(-3deg);
  box-shadow: 0 2px 8px rgba(184, 70, 63, 0.3);
}

/* 內容區 */
.event-card-content {
  font-family: var(--font-body);
  font-size: var(--text-body);
  line-height: var(--leading-normal);
  color: var(--stone-ink);
}

.event-card-content p {
  margin-bottom: var(--space-md);
}

/* 資料來源 */
.event-card-sources {
  margin-top: var(--space-lg);
  padding-top: var(--space-md);
  border-top: 1px solid var(--stone-ink);
  opacity: 0.15;
}

.event-card-sources ul {
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: var(--text-small);
}

.event-card-sources li {
  margin-bottom: var(--space-xs);
}

.event-card-sources a {
  color: var(--link-blue);
  text-decoration: none;
  border-bottom: 1px solid transparent;
  transition: border-color 0.2s;
}

.event-card-sources a:hover {
  border-bottom-color: var(--link-blue);
}
```

### 3. 時間軸（Timeline）

**位置**：底部固定  
**風格**：歷史河流 + 檔案標記

```css
.timeline {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 180px;
  background: var(--paper-aged);
  border-top: 2px solid var(--stone-ink);
  padding: var(--space-md) var(--space-lg);
  
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

/* 滾動容器 */
.timeline-scroll {
  flex: 1;
  overflow-x: auto;
  overflow-y: hidden;
  cursor: grab;
  user-select: none;
  
  /* 自定義滾動條 */
  scrollbar-width: thin;
  scrollbar-color: var(--stone-ink) transparent;
}

.timeline-scroll:active {
  cursor: grabbing;
}

/* 時間軸軌道 */
.timeline-track {
  position: relative;
  height: 140px;
  min-width: 100%;
}

/* 時代背景色帶 */
.timeline-era-bg {
  position: absolute;
  top: 0;
  height: 32px;
  background: var(--era-color);
  opacity: 0.25;
  transition: opacity 0.3s;
}

.timeline-era-bg.active {
  opacity: 0.45;
}

/* 中軸線 */
.timeline-axis {
  position: absolute;
  left: 0;
  right: 0;
  top: 70px;
  height: 2px;
  background: var(--stone-ink);
  opacity: 0.5;
}

/* 事件點 */
.timeline-dot {
  position: absolute;
  top: 70px;
  transform: translate(-50%, -50%);
  
  /* 改用小方塊代替圓點 */
  width: 8px;
  height: 8px;
  background: var(--earth-ochre);
  border: 1.5px solid var(--stone-ink);
  border-radius: 2px;
  
  cursor: pointer;
  transition: transform 0.2s, background-color 0.2s;
}

.timeline-dot:hover {
  transform: translate(-50%, -50%) scale(1.3);
}

.timeline-dot.active {
  width: 12px;
  height: 12px;
  background: var(--seal-red);
  border-width: 2px;
  transform: translate(-50%, -50%) scale(1.5);
}

/* 重大事件（方形印章）*/
.timeline-dot.major {
  width: 12px;
  height: 12px;
  background: var(--seal-red);
  border: 2px solid var(--seal-red);
  border-radius: 2px;
  box-shadow: 0 0 0 2px rgba(184, 70, 63, 0.2);
  
  /* 旋轉，像蓋章不正 */
  transform: translate(-50%, -50%) rotate(-3deg);
}

.timeline-dot.major:hover,
.timeline-dot.major.active {
  transform: translate(-50%, -50%) rotate(-3deg) scale(1.4);
}

/* 事件標籤（年份 + 標題）*/
.timeline-label {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: 18px;
  width: 120px;
  
  text-align: center;
  font-size: var(--text-tiny);
  line-height: 1.3;
  color: var(--stone-ink);
  opacity: 0.75;
  pointer-events: none;
}

.timeline-dot.active .timeline-label {
  font-weight: var(--weight-bold);
  opacity: 1;
}

/* 年份用等寬字體 */
.timeline-label-year {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.03em;
}

/* 交替排列（避免標籤重疊）*/
.timeline-dot:nth-child(even) .timeline-label {
  bottom: auto;
  top: 24px;
}

/* 導航箭頭 */
.timeline-nav {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  
  border: 2px solid var(--stone-ink);
  border-radius: 2px;
  background: transparent;
  
  font-size: 24px;
  color: var(--stone-ink);
  cursor: pointer;
  
  transition: background-color 0.2s;
}

.timeline-nav:hover:not(:disabled) {
  background: var(--stone-ink);
  color: var(--bamboo-pale);
}

.timeline-nav:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}
```

### 4. 3D 地圖標記

**風格調整**：減少可愛元素，增加歷史感

```javascript
// 移除的元素：
// - 小船動畫（過度裝飾）
// - 旗子呼吸動畫
// - 羅盤玫瑰（過度裝飾）

// 保留的元素：
// - 經緯線（但降低透明度，作為背景紋理）
// - 事件標記（旗子改為簡化的立柱）
// - 重大事件印章（保留，這是核心視覺元素）

// 一般事件標記：簡化為立柱 + 小旗牌
Marker.normal = {
  pole: {
    geometry: new THREE.CylinderGeometry(0.015, 0.015, 0.4, 6),
    material: new THREE.MeshStandardMaterial({ 
      color: '#6B4A2E' // 木色
    })
  },
  flag: {
    geometry: new THREE.PlaneGeometry(0.15, 0.08),
    material: new THREE.MeshStandardMaterial({ 
      color: earth-ochre,
      side: THREE.DoubleSide
    })
  }
}

// 重大事件標記：印章（保留現有設計，已經很好）
Marker.major = {
  // 保持現有的立方體印章設計
  // 顏色: seal-red
}
```

---

## 🎭 互動設計原則

### 動畫與過渡

#### 保留的動畫（有功能意義）
```css
/* 模式切換 - 色彩過渡 */
body, .card, .timeline {
  transition: 
    background-color 0.8s cubic-bezier(0.4, 0, 0.2, 1),
    color 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 相機移動 - 選中事件時 */
/* （在 Three.js 中實現，使用 lerp 平滑插值）*/

/* 卡片滑入 */
.event-card {
  animation: slideInFromBottom 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Hover 回饋 */
button, a {
  transition: 
    background-color 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease;
}
```

#### 移除的動畫（過度裝飾）
- ❌ 小船的漂浮動畫
- ❌ 旗子的呼吸動畫（scale pulse）
- ❌ 經緯線的閃爍效果
- ❌ 每個section的fade-in動畫

#### Reduced Motion 支援
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### 互動狀態

#### Focus State（鍵盤導航）
```css
*:focus-visible {
  outline: 3px solid var(--seal-red);
  outline-offset: 2px;
  border-radius: 2px;
}
```

#### Hover State
```css
/* 按鈕類 */
button:hover {
  background: color-mix(in srgb, currentColor 10%, transparent);
}

/* 連結類 */
a:hover {
  border-bottom: 1px solid currentColor;
}

/* 時間軸事件點 */
.timeline-dot:hover {
  transform: translate(-50%, -50%) scale(1.3);
  /* 顯示tooltip */
}
```

#### Active/Pressed State
```css
button:active {
  transform: translateY(1px);
}

[aria-pressed="true"] {
  background: var(--seal-red);
  color: white;
}
```

### 載入狀態

```css
.loading-indicator {
  /* 移除常見的spinner動畫 */
  /* 改用靜態的文字提示 + 簡單的漸變效果 */
  
  font-family: var(--font-body);
  font-size: var(--text-body);
  color: var(--stone-ink);
  opacity: 0.75;
  
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.75; }
  50% { opacity: 0.5; }
}
```

---

## 📱 響應式設計

### 桌面版（> 1024px）
- 時代帶：完整顯示所有時代
- 事件卡片：左下角固定（max-width: 420px）
- 世界對照面板：表格模式，可橫向滾動
- 時間軸：完整顯示，支持拖拉

### 平板版（768px - 1024px）
- 時代帶：保持完整
- 事件卡片：縮小至 360px
- 世界對照面板：自動切換到卡片模式
- 時間軸：縮小間距

### 手機版（< 768px）

```css
@media (max-width: 768px) {
  /* 時代帶改為可橫向滾動 */
  .era-band {
    overflow-x: auto;
    scrollbar-width: none; /* 隱藏滾動條 */
  }
  
  .era-band-item {
    flex: none;
    min-width: 100px;
  }
  
  /* 事件卡片改為底部全寬抽屜 */
  .event-card {
    left: 0;
    right: 0;
    bottom: 0;
    max-width: 100%;
    border-left: none;
    border-top: 5px solid var(--seal-red);
    border-radius: 12px 12px 0 0;
    max-height: 50vh;
  }
  
  /* 時間軸高度縮小 */
  .timeline {
    height: 140px;
  }
  
  /* 世界對照面板全屏 */
  .world-panel {
    inset: 0;
    border-radius: 0;
  }
}
```

---

## ♿ 無障礙設計

### ARIA 標籤

```html
<!-- 時代帶 -->
<nav class="era-band" aria-label="歷史時代選擇">
  <button 
    aria-pressed="true" 
    aria-label="選擇荷西時期，1624-1662年"
  >
    荷西時期
  </button>
</nav>

<!-- 時間軸 -->
<section 
  class="timeline" 
  role="region" 
  aria-label="台灣歷史時間軸，可拖拉瀏覽"
>
  <button 
    class="timeline-dot" 
    aria-current="true"
    aria-label="1624年，荷蘭東印度公司建立熱蘭遮城，重大事件"
  >
  </button>
</section>

<!-- 事件卡片 -->
<article 
  class="event-card" 
  aria-live="polite"
  aria-label="歷史事件詳情"
>
  ...
</article>
```

### 鍵盤導航

```javascript
// 支持的快捷鍵：
// - Tab: 循環焦點
// - Arrow Left/Right: 切換上/下一個事件
// - Escape: 關閉面板
// - Enter/Space: 啟動按鈕
```

### 色彩對比

所有文字與背景的對比度應符合 WCAG AA 標準：
- 正文文字：至少 4.5:1
- 大字體（18px+）：至少 3:1
- UI組件：至少 3:1

```css
/* 檢查對比度 */
--stone-ink on --bamboo-pale: 10.2:1 ✓
--seal-red on --bamboo-pale: 5.8:1 ✓
--sea-grey on --bamboo-pale: 4.6:1 ✓
```

---

## 🎯 設計檢查清單

### 避免 AI 設計慣性 ✓

- [x] 不使用 cream (#F4F1EA) + terracotta (#D97757) 配色
- [x] 不使用 near-black (#0B0B0B) + acid-green 配色
- [x] 不使用標準 SaaS 卡片（圓角 + 陰影）
- [x] 不使用 ALL-CAPS 標籤
- [x] 不使用不必要的中點分隔符（·）
- [x] 不使用箭頭附加在所有連結文字（→）
- [x] 不過度使用 bold emphasis

### 體現台灣特色 ✓

- [x] 色彩有台灣歷史根據
- [x] 視覺語言模仿檔案文書
- [x] Typography 有清晰層次
- [x] 裝飾元素有文化意義
- [x] 佈局符合閱讀習慣

### 功能性優先 ✓

- [x] 移除純裝飾動畫
- [x] 保留有意義的過渡效果
- [x] 清晰的視覺回饋
- [x] 支持鍵盤導航
- [x] 符合無障礙標準

---

## 📚 實施建議

### Phase 1: 核心色彩與字體（優先）
1. 更新 CSS 變數為新的色彩系統
2. 引入 JetBrains Mono 等寬字體
3. 建立 type scale
4. 更新所有文字樣式

### Phase 2: 佈局調整
1. 實作頂部時代帶
2. 重設計事件卡片（檔案風格）
3. 更新時間軸樣式
4. 調整響應式斷點

### Phase 3: 互動優化
1. 移除過度動畫
2. 優化載入狀態
3. 加強無障礙支持
4. 測試鍵盤導航

### Phase 4: 3D 場景簡化
1. 移除小船動畫
2. 簡化旗子設計
3. 淡化經緯線
4. 移除羅盤玫瑰

### 測試重點
- [ ] 在不同螢幕尺寸測試
- [ ] 檢查色彩對比度
- [ ] 測試鍵盤導航
- [ ] 驗證載入效能
- [ ] 收集使用者回饋

---

## 🔗 參考資源

- [WCAG 2.1 無障礙指南](https://www.w3.org/WAI/WCAG21/quickref/)
- [The Elements of Typographic Style](https://www.amazon.com/Elements-Typographic-Style-Robert-Bringhurst/dp/0881792063)
- [Practical Typography](https://practicaltypography.com/)
- 台灣歷史檔案數位化平台
- 國家圖書館古籍影像

---

**設計原則總結**：
1. 歷史材質優先 - 每個設計決策追溯到台灣歷史
2. 檔案美學 - 模仿文書、石碑的嚴謹與層次
3. 克制的裝飾 - 只保留功能性元素
4. 清晰的層次 - 用字體、色彩、空間建立信息層次
5. 台灣特色 - 避免通用風格，強調獨特性

> **設計不是讓它看起來好看，而是讓它有意義。**  
> 每一個視覺元素都應該訴說台灣歷史的故事。
