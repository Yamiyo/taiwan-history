# 歷史地區劃分與原住民部落系統設計

> 讓使用者了解：不同時代台灣的勢力範圍劃分、原住民族群分布、部落位置與歷史事件

---

## 🎯 設計目標

1. **歷史地區劃分**：清楚呈現不同時代的行政區域和勢力範圍
   - 荷西時期：荷蘭 vs 西班牙的勢力範圍
   - 明鄭時期：承天府、天興縣、萬年縣
   - 清代：逐步擴張的行政區域
   - 日治時期：五州三廳制度
   - 戰後：現代縣市演變

2. **原住民族群系統**：展示台灣原住民族的完整面貌
   - 16族原住民（政府承認）+ 平埔族群
   - 傳統領域分布
   - 部落位置與名稱
   - 重要歷史事件
   - 族群遷徙與互動

---

## 📊 資料結構設計

### 1. 歷史地區劃分（Territorial Divisions）

#### 資料結構

```typescript
// frontend/src/data/territories.json

interface Territory {
  id: string;                    // 唯一識別碼
  era_id: string;                // 對應時代 ID
  year_start: number;            // 生效年份
  year_end: number;              // 結束年份
  
  // 基本資訊
  name: string;                  // 地區名稱（中文）
  name_local?: string;           // 當地語言名稱
  name_en: string;               // 英文名稱
  type: TerritoryType;           // 地區類型
  
  // 統治資訊
  ruler: string;                 // 統治者/政權
  ruler_en: string;              // 統治者英文
  parent?: string;               // 上級行政區 ID
  
  // 地理資訊
  geometry: GeoJSON;             // 邊界多邊形
  center: [number, number];      // 中心點座標 [lng, lat]
  color: string;                 // 顯示顏色
  
  // 說明
  description: string;           // 簡介
  capital?: string;              // 首府/治所
  population?: string;           // 人口（若有資料）
  
  // 相關資料
  events: string[];              // 相關事件 ID
  sources: Source[];             // 資料來源
}

type TerritoryType = 
  | "colonial"      // 殖民勢力範圍
  | "prefecture"    // 府
  | "county"        // 縣
  | "subprefecture" // 廳
  | "district"      // 堡/支廳
  | "indigenous"    // 原住民領域
  | "disputed"      // 爭議地區
  | "uncontrolled"; // 未納入管轄
```

#### 範例資料：荷西時期

```json
{
  "id": "dutch-formosa-1624",
  "era_id": "dutch-spanish",
  "year_start": 1624,
  "year_end": 1662,
  "name": "荷蘭福爾摩沙",
  "name_local": "Nederlands Formosa",
  "name_en": "Dutch Formosa",
  "type": "colonial",
  "ruler": "荷蘭東印度公司",
  "ruler_en": "Dutch East India Company (VOC)",
  "geometry": {
    "type": "Polygon",
    "coordinates": [[[/* 南部台灣海岸線座標 */]]]
  },
  "center": [120.1875, 23.0],
  "color": "#C85A54",
  "description": "荷蘭東印度公司控制的南台灣地區，以大員（台南）為中心，勢力範圍主要在嘉南平原和西南沿海。",
  "capital": "大員（熱蘭遮城）",
  "events": ["dutch-arrival-1624", "zeelandia-fort"],
  "sources": [
    {
      "title": "荷蘭聯合東印度公司與福爾摩沙",
      "url": "https://..."
    }
  ]
}
```

```json
{
  "id": "spanish-formosa-1626",
  "era_id": "dutch-spanish",
  "year_start": 1626,
  "year_end": 1642,
  "name": "西班牙福爾摩沙",
  "name_local": "Gobernación Española de Formosa",
  "name_en": "Spanish Formosa",
  "type": "colonial",
  "ruler": "西班牙帝國",
  "ruler_en": "Spanish Empire",
  "geometry": {
    "type": "Polygon",
    "coordinates": [[[/* 北部台灣座標 */]]]
  },
  "center": [121.75, 25.15],
  "color": "#8E4A49",
  "description": "西班牙在北台灣建立的殖民據點，以基隆和淡水為主要據點，1642年被荷蘭人驅逐。",
  "capital": "聖薩爾瓦多城（基隆）",
  "events": ["spanish-arrival-1626", "san-salvador-fort"],
  "sources": [...]
}
```

#### 範例資料：清代行政區

```json
{
  "id": "qing-tainan-fu-1684",
  "era_id": "qing",
  "year_start": 1684,
  "year_end": 1887,
  "name": "台灣府",
  "name_en": "Taiwan Prefecture",
  "type": "prefecture",
  "ruler": "清朝",
  "ruler_en": "Qing Dynasty",
  "geometry": {
    "type": "Polygon",
    "coordinates": [[[/* 台灣府轄區 */]]]
  },
  "center": [120.2, 23.0],
  "color": "#D4A574",
  "description": "清朝統治初期設立的台灣府，隸屬福建省，轄區包含台南、嘉義、彰化等地。",
  "capital": "台灣縣城（台南）",
  "events": ["qing-annexation-1683"],
  "sources": [...]
}
```

---

### 2. 原住民族群系統（Indigenous Peoples）

#### 族群資料結構

```typescript
// frontend/src/data/indigenous-groups.json

interface IndigenousGroup {
  id: string;                    // 族群 ID
  name: string;                  // 族名（中文）
  name_native: string;           // 族名（原住民語）
  name_en: string;               // 英文名稱
  
  // 分類
  category: "recognized" | "pingpu" | "subgroup";
  recognized_year?: number;      // 政府承認年份（若適用）
  parent_group?: string;         // 所屬大族（若為支群）
  
  // 語言
  language_family: string;       // 語系
  language_status: "spoken" | "endangered" | "reviving" | "extinct";
  
  // 傳統領域
  traditional_territory: GeoJSON; // 傳統領域範圍
  territory_color: string;        // 顯示顏色
  
  // 人口
  population_historic?: string;   // 歷史人口估計
  population_current?: number;    // 當前人口
  
  // 文化特徵
  culture: {
    social_structure: string;     // 社會組織
    subsistence: string[];        // 生計方式
    notable_customs: string[];    // 重要習俗
  };
  
  // 說明
  description: string;
  description_en: string;
  
  // 相關資料
  events: string[];               // 相關歷史事件
  tribes: string[];               // 部落 ID 列表
  sources: Source[];
}
```

#### 部落資料結構

```typescript
// frontend/src/data/indigenous-tribes.json

interface Tribe {
  id: string;
  group_id: string;              // 所屬族群
  
  // 名稱
  name: string;                  // 中文名
  name_native: string;           // 原住民語名稱
  name_historic?: string[];      // 歷史上的不同稱呼
  name_en: string;
  
  // 位置
  location: {
    lat: number;
    lng: number;
  };
  region: string;                // 所在地區
  
  // 時間
  year_established?: number;     // 建立年份
  year_relocated?: number;       // 遷移年份
  still_exists: boolean;         // 是否仍存在
  
  // 說明
  description: string;
  migration_history?: string;    // 遷徙史
  
  // 相關資料
  events: string[];              // 相關事件
  related_tribes: string[];      // 相關部落
  sources: Source[];
}
```

#### 範例資料：族群

```json
{
  "id": "amis",
  "name": "阿美族",
  "name_native": "Pangcah",
  "name_en": "Amis",
  "category": "recognized",
  "recognized_year": 1945,
  "language_family": "南島語系 - 台灣南島語族 - 東台灣南島語群",
  "language_status": "spoken",
  "traditional_territory": {
    "type": "Polygon",
    "coordinates": [[[/* 花東縱谷和海岸 */]]]
  },
  "territory_color": "#4A8B6F",
  "population_current": 216000,
  "culture": {
    "social_structure": "母系社會、年齡階級制度",
    "subsistence": ["農耕", "漁獵", "採集"],
    "notable_customs": ["豐年祭 (Ilisin)", "捕魚祭", "海祭"]
  },
  "description": "台灣原住民中人口最多的族群，主要分布於花蓮、台東的縱谷和海岸地區，以母系社會和年齡階級制度著稱。",
  "description_en": "The largest indigenous group in Taiwan, mainly distributed in Hualien and Taitung...",
  "events": ["amis-settlement", "karewan-incident"],
  "tribes": ["taloma-tribe", "makotaay-tribe"],
  "sources": [...]
}
```

```json
{
  "id": "siraya",
  "name": "西拉雅族",
  "name_native": "Siraya",
  "name_en": "Siraya",
  "category": "pingpu",
  "language_family": "南島語系 - 台灣南島語族 - 西部平原南島語群",
  "language_status": "reviving",
  "traditional_territory": {
    "type": "Polygon",
    "coordinates": [[[/* 台南平原 */]]]
  },
  "territory_color": "#A67C52",
  "population_historic": "約 10,000-15,000（17世紀）",
  "population_current": 15000,
  "culture": {
    "social_structure": "部落聯盟、女性祭司（尪姨）",
    "subsistence": ["農耕（水稻、旱稻）", "漁獵", "貿易"],
    "notable_customs": ["夜祭", "阿立祖信仰"]
  },
  "description": "西拉雅族是平埔族群中最早與荷蘭人接觸的族群，主要分布於嘉南平原，與荷蘭東印度公司有密切的貿易和政治關係。現今正努力復振語言和文化。",
  "events": ["dutch-siraya-alliance", "tavocan-agreement"],
  "tribes": ["sinkan-tribe", "soulang-tribe", "mattau-tribe", "tavocan-tribe"],
  "sources": [...]
}
```

#### 範例資料：部落

```json
{
  "id": "sinkan-tribe",
  "group_id": "siraya",
  "name": "新港社",
  "name_native": "Sinkan",
  "name_historic": ["新港番", "新港仔"],
  "name_en": "Sinkan Village",
  "location": {
    "lat": 23.055,
    "lng": 120.308
  },
  "region": "台南新市",
  "year_established": -1000,
  "still_exists": true,
  "description": "西拉雅族四大社之一，位於今台南市新市區，是荷蘭時期最重要的原住民聚落之一。荷蘭傳教士在此創立學校，發展出「新港文書」（以羅馬字母書寫的西拉雅語）。",
  "migration_history": "部分族人在清代遷移至高雄內門、旗山一帶。",
  "events": ["sinkan-school-1636", "sinkan-language"],
  "related_tribes": ["soulang-tribe", "mattau-tribe"],
  "sources": [...]
}
```

---

### 3. 原住民歷史事件擴充

在現有的 `events.json` 中新增欄位：

```typescript
interface HistoryEvent {
  // ... 現有欄位
  
  // 新增：原住民相關
  indigenous_groups?: string[];   // 相關族群 ID
  tribes?: string[];              // 相關部落 ID
  event_type?: EventType;         // 事件類型
  
  // 新增：地區相關
  territories?: string[];         // 相關地區 ID
}

type EventType = 
  | "battle"           // 戰役
  | "alliance"         // 結盟
  | "migration"        // 遷徙
  | "resistance"       // 抗爭
  | "trade"            // 貿易
  | "cultural"         // 文化事件
  | "treaty"           // 條約
  | "colonization"     // 殖民
  | "administrative";  // 行政變革
```

#### 範例：原住民歷史事件

```json
{
  "id": "mudan-incident-1871",
  "era": "清朝",
  "year": 1871,
  "year_label": "1871年",
  "title": "牡丹社事件",
  "title_en": "Mudan Incident",
  "event_type": "resistance",
  "indigenous_groups": ["paiwan"],
  "tribes": ["mudan-tribe"],
  "territories": ["qing-taiwan-uncontrolled"],
  "summary": "琉球王國船民漂流至恆春半島，遭牡丹社排灣族人殺害，引發清朝與日本的外交衝突，最終導致日本出兵台灣，史稱「牡丹社事件」或「台灣出兵」。",
  "summary_en": "Ryukyuan sailors were killed by Paiwan people of Mudan tribe, leading to diplomatic conflict between Qing and Japan, and eventually the Japanese expedition to Taiwan.",
  "severity": "major",
  "lat": 22.14,
  "lng": 120.78,
  "location": "恆春半島牡丹社",
  "reflection": "這個事件顯示了清朝對台灣原住民地區控制力的不足，也成為日本介入台灣事務的契機。",
  "sources": [...]
}
```

```json
{
  "id": "wushe-incident-1930",
  "era": "日治時期",
  "year": 1930,
  "year_label": "1930年",
  "title": "霧社事件",
  "title_en": "Wushe Incident",
  "event_type": "resistance",
  "indigenous_groups": ["sediq"],
  "tribes": ["mahebo-tribe"],
  "territories": ["japanese-taiwan-taichung"],
  "summary": "賽德克族馬赫坡社頭目莫那魯道率領族人，在霧社公學校運動會上起義，殺害134名日本人。日軍動用飛機、毒氣鎮壓，造成六個部落近千人死亡，是日治時期最慘烈的原住民抗暴事件。",
  "summary_en": "Mona Rudao led Seediq warriors in an uprising at Wushe Public School, resulting in Japan's brutal suppression using aircraft and poison gas.",
  "severity": "major",
  "lat": 24.015,
  "lng": 121.117,
  "location": "南投霧社",
  "aka": ["霧社抗日事件", "霧社起義"],
  "reflection": "霧社事件反映了日本理番政策的失敗與原住民族的尊嚴與反抗精神。",
  "sources": [...]
}
```

---

## 🎨 視覺化設計

### 1. 地圖圖層系統

#### 圖層類型

```typescript
type MapLayer = 
  | "territories"      // 地區邊界層
  | "indigenous"       // 原住民領域層
  | "tribes"           // 部落位置層
  | "events"           // 事件標記層（現有）
  | "modern-borders";  // 現代縣市邊界（參考用）

interface LayerState {
  territories: boolean;
  indigenous: boolean;
  tribes: boolean;
  events: boolean;
  modern_borders: boolean;
}
```

#### 3D 地圖上的視覺呈現

**地區邊界（Territories）**
```javascript
// 使用 Three.js Line2 或 TubeGeometry 繪製邊界線
const territoryBorder = {
  geometry: new THREE.TubeGeometry(path, segments, 0.015, 8, false),
  material: new THREE.MeshBasicMaterial({
    color: territory.color,
    transparent: true,
    opacity: 0.8
  })
};

// 半透明色塊填充（可選）
const territoryFill = {
  geometry: new THREE.ShapeGeometry(shape),
  material: new THREE.MeshBasicMaterial({
    color: territory.color,
    transparent: true,
    opacity: 0.15,
    side: THREE.DoubleSide
  })
};
```

**原住民傳統領域**
```javascript
// 使用更淡的色塊 + 虛線邊界
const indigenousBorder = {
  material: new THREE.LineDashedMaterial({
    color: group.territory_color,
    dashSize: 0.05,
    gapSize: 0.02,
    transparent: true,
    opacity: 0.6
  })
};
```

**部落標記**
```javascript
// 與事件標記區分：使用不同的形狀
const tribeMarker = {
  // 使用圓柱 + 圓盤（像傳統家屋）
  pole: new THREE.CylinderGeometry(0.02, 0.02, 0.15, 8),
  roof: new THREE.ConeGeometry(0.08, 0.06, 8),
  color: group.territory_color
};
```

---

### 2. UI 組件設計

#### A. 圖層控制面板

**位置**：右側側邊欄（可收合）

```
┌─────────────────────┐
│ 圖層控制            │
├─────────────────────┤
│ ☑ 歷史事件         │
│ ☑ 地區邊界         │
│ ☑ 原住民領域       │
│ ☑ 部落位置         │
│ ☐ 現代縣市（參考） │
├─────────────────────┤
│ 透明度：▬▬▬▬○▬▬  │
└─────────────────────┘
```

**CSS 設計**

```css
.layer-control {
  position: absolute;
  right: 16px;
  top: 80px; /* 在時代帶下方 */
  
  width: 220px;
  padding: var(--space-md);
  
  background: var(--paper-aged);
  border: 2px solid var(--stone-ink);
  border-radius: 2px;
  
  /* 檔案風格 */
  border-left: 4px solid var(--mountain-green);
}

.layer-control-item {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-xs) 0;
  
  font-family: var(--font-body);
  font-size: var(--text-small);
  cursor: pointer;
}

.layer-control-item input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: var(--mountain-green);
}
```

---

#### B. 地區資訊卡片

當點擊地圖上的地區邊界時，顯示該地區詳情：

```
┌─────────────────────────────┐
│ ■ [色彩標籤]                │
│ [1626-1642] 西班牙福爾摩沙   │
│ ───────────────────────────  │
│ Spanish Formosa             │
│                             │
│ 統治者：西班牙帝國           │
│ 首府：聖薩爾瓦多城（基隆）   │
│                             │
│ 西班牙在北台灣建立的殖民... │
│                             │
│ 相關事件：                  │
│ • 西班牙人抵達（1626）      │
│ • 聖薩爾瓦多城建立          │
│                             │
│ 資料來源：...               │
└─────────────────────────────┘
```

---

#### C. 部落資訊面板

點擊部落標記時顯示：

```
┌─────────────────────────────┐
│ ● [族群色彩]                │
│ 新港社 Sinkan               │
│ ───────────────────────────  │
│ 族群：西拉雅族（平埔族）     │
│ 位置：台南新市               │
│                             │
│ 西拉雅族四大社之一，是荷蘭... │
│                             │
│ 歷史稱呼：                  │
│ • 新港番、新港仔            │
│                             │
│ 相關事件：                  │
│ • 新港文書的發展            │
│ • 荷蘭東印度公司結盟        │
│                             │
│ [查看族群完整資訊 →]        │
└─────────────────────────────┘
```

---

#### D. 族群總覽面板

新增一個「原住民族」按鈕，打開族群總覽：

```
┌──────────────────────────────────────┐
│ 台灣原住民族                          │
│ [政府承認16族] [平埔族群] [分布圖]   │
├──────────────────────────────────────┤
│ 【東部】                             │
│ • 阿美族 Amis - 21.6萬人            │
│   主要分布：花蓮、台東               │
│   [查看部落] [在地圖上顯示]          │
│                                      │
│ • 卑南族 Puyuma - 1.4萬人           │
│   主要分布：台東                     │
│   [查看部落] [在地圖上顯示]          │
│                                      │
│ 【中部】                             │
│ • 泰雅族 Atayal - 9.1萬人           │
│ • 賽德克族 Seediq - 1.0萬人         │
│ • 太魯閣族 Truku - 3.2萬人          │
│ • 布農族 Bunun - 6.1萬人            │
│ • 鄒族 Tsou - 0.7萬人               │
│ • 賽夏族 Saisiyat - 0.7萬人         │
│                                      │
│ 【南部】                             │
│ • 排灣族 Paiwan - 10.2萬人          │
│ • 魯凱族 Rukai - 1.4萬人            │
│ • 卡那卡那富族 - 0.4千人            │
│ • 拉阿魯哇族 - 0.4千人              │
│                                      │
│ 【北部】                             │
│ • 噶瑪蘭族 Kavalan - 1.5萬人        │
│                                      │
│ 【離島】                             │
│ • 達悟族 Tao - 0.5萬人（蘭嶼）      │
│ • 撒奇萊雅族 Sakizaya - 1.1萬人     │
│                                      │
│ 【平埔族群】                         │
│ • 西拉雅族 Siraya                    │
│ • 凱達格蘭族 Ketagalan               │
│ • 巴宰族 Pazeh                       │
│ • 噶哈巫族 Kaxabu                    │
│ • 道卡斯族 Taokas                    │
│ ... 等多個族群                       │
└──────────────────────────────────────┘
```

---

### 3. 互動流程

#### 時間軸聯動

```
使用者選擇時代 → 自動切換對應的地區劃分
  
例如：
- 選擇「荷西時期」
  → 顯示荷蘭、西班牙勢力範圍
  → 顯示當時的西拉雅族、凱達格蘭族等領域
  → 顯示相關部落位置

- 選擇「日治時期」
  → 顯示五州三廳
  → 顯示「理番」政策下的原住民保留地
  → 高亮霧社事件等相關事件
```

#### 圖層切換動畫

```javascript
// 地區邊界淡入/淡出
const fadeInTerritory = (territory) => {
  gsap.to(territory.material, {
    opacity: 0.15,
    duration: 0.6,
    ease: "power2.out"
  });
};

// 部落標記升起動畫
const showTribe = (marker) => {
  marker.position.y = -0.5; // 從地下開始
  gsap.to(marker.position, {
    y: 0.3, // 升起到地面上
    duration: 0.5,
    ease: "back.out(1.5)"
  });
};
```

---

## 📊 資料範例集

### 完整時代地區劃分

```json
{
  "eras": [
    {
      "era_id": "dutch-spanish",
      "era_name": "荷西時期",
      "year_range": [1624, 1662],
      "territories": [
        {
          "id": "dutch-formosa-1624",
          "name": "荷蘭福爾摩沙",
          "ruler": "荷蘭東印度公司",
          "color": "#C85A54",
          "description": "控制南台灣，以大員為中心"
        },
        {
          "id": "spanish-formosa-1626",
          "name": "西班牙福爾摩沙",
          "ruler": "西班牙帝國",
          "color": "#8E4A49",
          "description": "控制北台灣，1642年被荷蘭驅逐"
        },
        {
          "id": "uncontrolled-mountains",
          "name": "原住民自治區域",
          "type": "uncontrolled",
          "color": "#8B6F47",
          "description": "山區及中北部大部分地區"
        }
      ]
    },
    {
      "era_id": "qing-early",
      "era_name": "清朝前期",
      "year_range": [1684, 1760],
      "territories": [
        {
          "id": "taiwan-fu",
          "name": "台灣府",
          "type": "prefecture",
          "subdivisions": [
            "台灣縣", "鳳山縣", "諸羅縣"
          ]
        }
      ]
    },
    {
      "era_id": "japanese",
      "era_name": "日治時期",
      "year_range": [1895, 1945],
      "territories": [
        {
          "id": "taipei-shu",
          "name": "台北州",
          "type": "prefecture"
        },
        {
          "id": "taichung-shu",
          "name": "台中州"
        },
        {
          "id": "tainan-shu",
          "name": "台南州"
        },
        {
          "id": "takao-shu",
          "name": "高雄州"
        },
        {
          "id": "karenko-cho",
          "name": "花蓮港廳"
        }
        // ... 五州三廳
      ]
    }
  ]
}
```

---

## 🔧 技術實作建議

### 1. 資料檔案結構

```
frontend/src/data/
├── events.json              (現有，需擴充欄位)
├── territories.json         (新增：地區劃分)
├── indigenous-groups.json   (新增：族群資料)
├── indigenous-tribes.json   (新增：部落資料)
└── borders/                 (新增：邊界 GeoJSON)
    ├── dutch-formosa.json
    ├── spanish-formosa.json
    ├── qing-taiwan-fu.json
    ├── amis-territory.json
    └── ...
```

### 2. 3D 地圖組件擴充

```typescript
// frontend/src/components/Taiwan.tsx

// 新增 props
interface TaiwanProps {
  // ... 現有 props
  showTerritories: boolean;
  showIndigenous: boolean;
  showTribes: boolean;
  selectedEra: string;
  onTerritoryClick: (id: string) => void;
  onTribeClick: (id: string) => void;
}

// 新增組件
function TerritoryBorders({ era, visible, opacity }) {
  const territories = useMemo(() => 
    TERRITORIES.filter(t => t.era_id === era)
  , [era]);
  
  return (
    <group visible={visible}>
      {territories.map(t => (
        <TerritoryBorder 
          key={t.id} 
          territory={t}
          opacity={opacity}
        />
      ))}
    </group>
  );
}

function TribeMarkers({ tribes, visible }) {
  return (
    <group visible={visible}>
      {tribes.map(tribe => (
        <TribeMarker 
          key={tribe.id}
          tribe={tribe}
        />
      ))}
    </group>
  );
}
```

### 3. 狀態管理

```typescript
// 新增全局狀態
const [layers, setLayers] = useState<LayerState>({
  territories: true,
  indigenous: true,
  tribes: false,
  events: true,
  modern_borders: false
});

const [selectedTerritory, setSelectedTerritory] = useState<string | null>(null);
const [selectedTribe, setSelectedTribe] = useState<string | null>(null);
```

---

## 🎓 教育價值

這套系統的教育意義：

1. **多元史觀**：呈現不同政權對台灣的認知和控制
2. **原住民主體性**：還原原住民族在台灣歷史中的主動角色
3. **空間理解**：透過地圖視覺化，理解歷史事件的地理背景
4. **時代對比**：看見不同時代的領土變遷和族群互動
5. **文化保存**：記錄部落名稱、族語、傳統領域等文化資產

---

## 📋 實作優先順序

### Phase 1: 資料準備（1週）
1. 建立 territories.json 基本架構
2. 整理荷西、明鄭、清代的地區資料
3. 收集主要原住民族群和部落資料

### Phase 2: 地圖視覺化（1-2週）
1. 實作地區邊界繪製
2. 實作部落標記
3. 加入圖層切換功能

### Phase 3: UI 組件（1週）
1. 圖層控制面板
2. 地區資訊卡片
3. 部落資訊面板
4. 族群總覽面板

### Phase 4: 資料擴充（持續）
1. 補充更多歷史時期
2. 新增更多部落資料
3. 新增原住民歷史事件

---

## 🌟 未來擴充可能

1. **族群遷徙路線**：動態顯示部落遷移軌跡
2. **語言地圖**：顯示不同區域的語言分布
3. **貿易路線**：原住民族與外來政權的貿易網絡
4. **抗爭地圖**：標記重要的原住民抗爭地點
5. **文化資產**：連結部落的文化遺產、傳說故事

---

> **設計理念**：  
> 讓使用者不只看到「漢人」和「政權」的歷史，  
> 更看到台灣原本就存在的多元族群，  
> 以及這些族群如何與土地、彼此、外來勢力互動。
