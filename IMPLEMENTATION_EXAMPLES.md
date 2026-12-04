# 實作範例與程式碼參考

> 完整的程式碼範例，展示如何實作地區劃分和原住民部落系統

---

## 📁 資料檔案範例

### 1. territories.json（地區劃分完整範例）

```json
{
  "territories": [
    {
      "id": "dutch-formosa-south",
      "era_id": "dutch-spanish",
      "year_start": 1624,
      "year_end": 1662,
      "name": "荷蘭福爾摩沙",
      "name_local": "Nederlands Formosa",
      "name_en": "Dutch Formosa",
      "type": "colonial",
      "ruler": "荷蘭東印度公司",
      "ruler_en": "Dutch East India Company",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[
          [120.1, 22.6],
          [120.5, 22.6],
          [120.8, 23.5],
          [120.5, 24.0],
          [120.1, 23.8],
          [119.9, 23.0],
          [120.1, 22.6]
        ]]
      },
      "center": [120.2, 23.0],
      "color": "#C85A54",
      "description": "荷蘭東印度公司控制的南台灣地區，以大員（今台南）為統治中心，勢力範圍包括嘉南平原和西南沿海，與西拉雅族、馬卡道族等原住民部落建立貿易和政治關係。",
      "capital": "大員（熱蘭遮城）",
      "population": "約 2,000 荷蘭人 + 10,000 漢人移民",
      "events": ["dutch-arrival-1624", "zeelandia-fort", "fort-provintia"],
      "sources": [
        {
          "title": "《荷蘭聯合東印度公司與福爾摩沙》",
          "author": "江樹生譯",
          "url": "https://example.com"
        }
      ]
    },
    {
      "id": "spanish-formosa-north",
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
        "coordinates": [[
          [121.4, 24.8],
          [121.9, 25.2],
          [121.8, 25.3],
          [121.5, 25.2],
          [121.4, 24.8]
        ]]
      },
      "center": [121.75, 25.15],
      "color": "#8E4A49",
      "description": "西班牙在北台灣建立的殖民據點，主要城堡為聖薩爾瓦多城（基隆）和聖多明哥城（淡水），1642年被荷蘭人攻佔。",
      "capital": "聖薩爾瓦多城（基隆）",
      "population": "約 500 西班牙人 + 傳教士",
      "events": ["spanish-arrival-1626", "san-salvador-fort", "santo-domingo-fort"],
      "sources": [
        {
          "title": "《西班牙人在台灣》",
          "author": "鮑曉鷗",
          "url": "https://example.com"
        }
      ]
    },
    {
      "id": "qing-taiwan-fu-1684",
      "era_id": "qing-early",
      "year_start": 1684,
      "year_end": 1727,
      "name": "台灣府",
      "name_en": "Taiwan Prefecture",
      "type": "prefecture",
      "ruler": "清朝",
      "ruler_en": "Qing Dynasty",
      "parent": "fujian-province",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[
          [120.0, 22.5],
          [121.0, 22.5],
          [121.0, 24.5],
          [120.0, 24.5],
          [120.0, 22.5]
        ]]
      },
      "center": [120.2, 23.0],
      "color": "#D4A574",
      "description": "清朝統治初期設立的台灣府，隸屬福建省，下轄台灣縣、鳳山縣、諸羅縣三縣，治所設於台灣縣（今台南）。",
      "capital": "台灣縣城（台南）",
      "population": "約 20 萬人（1680s）",
      "subdivisions": [
        {
          "id": "taiwan-county",
          "name": "台灣縣",
          "center": [120.2, 23.0]
        },
        {
          "id": "fengshan-county",
          "name": "鳳山縣",
          "center": [120.3, 22.6]
        },
        {
          "id": "zhuluo-county",
          "name": "諸羅縣",
          "center": [120.4, 23.5]
        }
      ],
      "events": ["qing-annexation-1683", "zhu-yigui-rebellion"],
      "sources": []
    }
  ]
}
```

---

### 2. indigenous-groups.json（原住民族群完整範例）

```json
{
  "groups": [
    {
      "id": "amis",
      "name": "阿美族",
      "name_native": "Pangcah",
      "name_en": "Amis",
      "category": "recognized",
      "recognized_year": 1945,
      "language_family": "南島語系 - 東台灣南島語群",
      "language_status": "spoken",
      "dialects": ["南勢阿美", "秀姑巒阿美", "海岸阿美", "馬蘭阿美", "恆春阿美"],
      "traditional_territory": {
        "type": "MultiPolygon",
        "coordinates": [
          [[
            [121.3, 23.8],
            [121.6, 23.8],
            [121.6, 24.2],
            [121.3, 24.2],
            [121.3, 23.8]
          ]],
          [[
            [121.1, 22.8],
            [121.0, 23.2],
            [120.9, 23.1],
            [121.1, 22.8]
          ]]
        ]
      },
      "territory_color": "#4A8B6F",
      "population_historic": "約 50,000-60,000（日治初期）",
      "population_current": 216000,
      "culture": {
        "social_structure": "母系社會、年齡階級制度（sral）",
        "subsistence": ["水稻農耕", "漁獵", "採集", "畜牧"],
        "notable_customs": [
          "豐年祭 (Ilisin/Malalikid)",
          "捕魚祭 (Miladis)",
          "海祭 (Misacepo')",
          "播種祭 (Mifoting)"
        ],
        "housing": "干欄式建築",
        "clothing": "傳統織布，以紅、黃、綠為主色"
      },
      "description": "阿美族是台灣原住民中人口最多的族群，主要分布於花蓮、台東的縱谷和海岸地區。阿美族以母系社會和嚴密的年齡階級制度著稱，年齡階級不僅是社會組織的基礎，也是文化傳承的重要機制。傳統上以農耕和漁獵為主要生計，發展出精緻的捕魚技術和豐富的海洋文化。",
      "description_en": "The Amis are the largest indigenous group in Taiwan, mainly distributed in Hualien and Taitung. Known for their matrilineal society and age-grade system.",
      "migration_history": "約在數千年前從台灣東部海岸向南遷徙，部分族人在清末遷移至恆春半島。",
      "notable_figures": [
        "古義人（作家）",
        "張惠妹（歌手）",
        "高慧君（演員）"
      ],
      "events": [
        "karewan-incident-1878",
        "amis-migration",
        "ilisin-revival-2000s"
      ],
      "tribes": [
        "tafalong-tribe",
        "makotaay-tribe",
        "lidaw-tribe",
        "fata_an-tribe"
      ],
      "sources": [
        {
          "title": "《阿美族的社會組織》",
          "author": "李亦園",
          "year": 1982
        }
      ]
    },
    {
      "id": "siraya",
      "name": "西拉雅族",
      "name_native": "Siraya",
      "name_en": "Siraya",
      "category": "pingpu",
      "language_family": "南島語系 - 西部平原南島語群",
      "language_status": "reviving",
      "traditional_territory": {
        "type": "Polygon",
        "coordinates": [[
          [120.1, 22.9],
          [120.5, 22.9],
          [120.5, 23.3],
          [120.1, 23.3],
          [120.1, 22.9]
        ]]
      },
      "territory_color": "#A67C52",
      "population_historic": "約 10,000-15,000（17世紀）",
      "population_current": 15000,
      "culture": {
        "social_structure": "部落聯盟制、女性祭司（尪姨）主導宗教儀式",
        "subsistence": ["水稻與旱稻農耕", "漁獵", "貿易"],
        "notable_customs": [
          "夜祭（Kuva/Kuba）",
          "阿立祖信仰",
          "牽手祭（牽戲）"
        ],
        "housing": "茅草屋、公廨（祭祀空間）",
        "language_note": "新港文書（以羅馬字書寫的西拉雅語）是台灣最早的文字系統之一"
      },
      "description": "西拉雅族是平埔族群中與荷蘭人接觸最早、關係最密切的族群，主要分布於嘉南平原。荷蘭時期，西拉雅族四大社（新港社、蕭壟社、麻豆社、目加溜灣社）與荷蘭東印度公司建立政治和貿易聯盟。西拉雅族發展出「新港文書」，是台灣最早使用拼音文字的族群。清代之後受漢化影響深遠，但仍保留獨特的夜祭和阿立祖信仰。",
      "description_en": "The Siraya are a Pingpu indigenous people who had extensive contact with the Dutch in the 17th century. They developed the Sinckan Manuscripts, an early writing system using romanized Siraya language.",
      "migration_history": "部分族人在清代遷移至高雄內門、旗山一帶；日治時期有族人遷至花蓮。",
      "notable_figures": [
        "潘朝成（文史工作者）",
        "段洪坤（夜祭保存者）"
      ],
      "events": [
        "dutch-siraya-alliance-1636",
        "sinkan-school-1636",
        "tavocan-treaty-1640",
        "siraya-han-conflict-1652",
        "siraya-revival-2000s"
      ],
      "tribes": [
        "sinkan-tribe",
        "soulang-tribe",
        "mattau-tribe",
        "tavocan-tribe"
      ],
      "sources": [
        {
          "title": "《西拉雅族史篇》",
          "author": "石萬壽",
          "year": 1990
        },
        {
          "title": "《新港文書研究》",
          "author": "李壬癸",
          "year": 2010
        }
      ]
    },
    {
      "id": "sediq",
      "name": "賽德克族",
      "name_native": "Seediq",
      "name_en": "Seediq",
      "category": "recognized",
      "recognized_year": 2008,
      "parent_group": "atayal",
      "subgroups": ["Toda", "Truku", "Tkdaya"],
      "language_family": "南島語系 - 泰雅語群",
      "language_status": "endangered",
      "traditional_territory": {
        "type": "Polygon",
        "coordinates": [[
          [121.0, 24.0],
          [121.3, 24.0],
          [121.3, 24.3],
          [121.0, 24.3],
          [121.0, 24.0]
        ]]
      },
      "territory_color": "#8B4A4A",
      "population_historic": "約 10,000（日治時期）",
      "population_current": 10000,
      "culture": {
        "social_structure": "Gaya（祖訓）為核心的社會規範",
        "subsistence": ["山田燒墾", "狩獵", "採集"],
        "notable_customs": [
          "文面（Ptasan）",
          "Gaya 祖訓",
          "出草（Mgay）",
          "播種祭（Smratuc）"
        ],
        "housing": "半穴居式建築",
        "spiritual_belief": "彩虹橋信仰（Hakaw Utux）"
      },
      "description": "賽德克族原屬泰雅族，2008年獨立為第14個官方承認的原住民族。主要分布於南投縣仁愛鄉、花蓮縣秀林鄉一帶的中央山脈地區。賽德克族以嚴格的 Gaya（祖訓）規範社會生活，文面（Ptasan）是重要的成年禮儀式。1930年的霧社事件是賽德克族反抗日本殖民統治的重要歷史事件。",
      "description_en": "The Seediq people, recognized as a distinct tribe in 2008, are known for the Wushe Incident of 1930, one of the most significant indigenous uprisings against Japanese rule.",
      "migration_history": "傳說祖先來自Pusu Qhuni（白石山），逐漸遷移至濁水溪上游、立霧溪流域。",
      "notable_figures": [
        "莫那魯道（霧社事件領袖）",
        "瓦歷斯諾幹（作家）"
      ],
      "events": [
        "wushe-incident-1930",
        "mhebu-incident-1931",
        "seediq-recognition-2008"
      ],
      "tribes": [
        "mahebo-tribe",
        "paran-tribe",
        "gungu-tribe"
      ],
      "sources": [
        {
          "title": "《霧社事件：台灣人的集體記憶》",
          "author": "鄧相揚",
          "year": 1998
        }
      ]
    }
  ]
}
```

---

### 3. indigenous-tribes.json（部落資料範例）

```json
{
  "tribes": [
    {
      "id": "sinkan-tribe",
      "group_id": "siraya",
      "name": "新港社",
      "name_native": "Sinkan",
      "name_historic": ["新港番", "新港仔", "Sinckan"],
      "name_en": "Sinkan Village",
      "location": {
        "lat": 23.055,
        "lng": 120.308
      },
      "region": "台南新市",
      "modern_location": "台南市新市區社內里",
      "year_established": -1000,
      "still_exists": true,
      "description": "新港社是西拉雅族四大社之一，位於今台南市新市區，是荷蘭時期最重要的原住民聚落之一。1636年荷蘭傳教士干治士（Georgius Candidius）在此設立學校，教授羅馬字母，發展出著名的「新港文書」，是台灣最早使用拼音文字系統的部落。新港社與荷蘭東印度公司關係密切，參與許多貿易和軍事行動。",
      "migration_history": "清代部分族人遷移至高雄內門、旗山一帶；日治時期有族人遷至花蓮豐濱。現今新市區社內里仍有族人居住，持續舉行夜祭。",
      "population_historic": "約 1,500-2,000人（荷蘭時期）",
      "population_current": "約 500 人認同西拉雅身份",
      "cultural_sites": [
        "社內公廨",
        "新港社教育園區",
        "太祖夜祭場"
      ],
      "notable_events": [
        {
          "year": 1636,
          "event": "荷蘭人設立新港學校",
          "description": "干治士牧師設立學校，教授羅馬字母，開創新港文書"
        },
        {
          "year": 1650,
          "event": "新港文書契約盛行",
          "description": "族人開始使用羅馬字書寫土地契約，留下珍貴文獻"
        }
      ],
      "events": [
        "sinkan-school-1636",
        "sinkan-language-development"
      ],
      "related_tribes": [
        "soulang-tribe",
        "mattau-tribe",
        "tavocan-tribe"
      ],
      "sources": [
        {
          "title": "《新港文書研究》",
          "author": "李壬癸、土田滋",
          "url": "https://example.com"
        }
      ]
    },
    {
      "id": "mahebo-tribe",
      "group_id": "sediq",
      "name": "馬赫坡社",
      "name_native": "Mhebu",
      "name_historic": ["Mahebo", "馬海保社"],
      "name_en": "Mhebu Village",
      "location": {
        "lat": 24.015,
        "lng": 121.117
      },
      "region": "南投仁愛",
      "modern_location": "南投縣仁愛鄉春陽村",
      "year_established": -500,
      "year_relocated": 1931,
      "still_exists": false,
      "description": "馬赫坡社是賽德克族德克達雅群的重要部落，位於今南投縣仁愛鄉霧社地區。1930年10月27日，頭目莫那魯道率領馬赫坡社及鄰近部落族人，發動霧社事件，襲擊霧社公學校運動會，抗議日本理番政策的壓迫。事件後，日軍動用飛機和毒氣鎮壓，馬赫坡社幾近滅社。",
      "migration_history": "霧社事件後，倖存族人被強制遷移至川中島（今清流部落）。",
      "population_historic": "約 300人（1930）",
      "population_current": "後代散居於清流部落等地",
      "cultural_sites": [
        "莫那魯道紀念碑（霧社）",
        "霧社事件紀念公園",
        "清流部落（川中島）"
      ],
      "notable_events": [
        {
          "year": 1930,
          "event": "霧社事件",
          "description": "莫那魯道率領族人起義，攻擊霧社公學校運動會"
        },
        {
          "year": 1931,
          "event": "第二次霧社事件",
          "description": "保護蕃襲擊霧社事件倖存者，史稱「第二次霧社事件」"
        }
      ],
      "events": [
        "wushe-incident-1930",
        "mhebu-relocation-1931"
      ],
      "related_tribes": [
        "paran-tribe",
        "gungu-tribe"
      ],
      "sources": [
        {
          "title": "《霧社事件》",
          "author": "鄧相揚",
          "url": "https://example.com"
        }
      ]
    },
    {
      "id": "makotaay-tribe",
      "group_id": "amis",
      "name": "馬太鞍部落",
      "name_native": "Fata_an",
      "name_historic": ["馬佛淡社", "馬武蘭社"],
      "name_en": "Fata'an Tribe",
      "location": {
        "lat": 23.683,
        "lng": 121.479
      },
      "region": "花蓮光復",
      "modern_location": "花蓮縣光復鄉大全村、大富村",
      "year_established": -1000,
      "still_exists": true,
      "description": "馬太鞍部落是阿美族最大的部落之一，位於花蓮縣光復鄉，以豐富的濕地生態和獨特的「Palakaw」（巴拉告）捕魚法聞名。部落保留完整的年齡階級制度和傳統文化，每年舉辦盛大的豐年祭（Ilisin）。",
      "migration_history": "約在數百年前從海岸山脈東側遷移至此，日治時期曾短暫遷移，戰後回到原居地。",
      "population_current": "約 3,000人",
      "cultural_sites": [
        "馬太鞍濕地生態園區",
        "阿美族文化館",
        "太巴塱祖屋"
      ],
      "notable_practices": [
        "Palakaw（巴拉告）生態捕魚",
        "野菜文化",
        "傳統歌舞"
      ],
      "notable_events": [
        {
          "year": 1878,
          "event": "加禮宛事件牽連",
          "description": "部分族人參與加禮宛事件反抗清軍"
        },
        {
          "year": 2000,
          "event": "馬太鞍濕地復育",
          "description": "開始推動濕地生態保育與文化復振"
        }
      ],
      "events": [],
      "related_tribes": [
        "tafalong-tribe",
        "lidaw-tribe"
      ],
      "sources": []
    }
  ]
}
```

---

## 🖥️ React 組件實作範例

### 1. LayerControl.tsx（圖層控制面板）

```typescript
// frontend/src/components/LayerControl.tsx

"use client";
import { useState } from "react";

export interface LayerState {
  territories: boolean;
  indigenous: boolean;
  tribes: boolean;
  events: boolean;
  modernBorders: boolean;
}

interface LayerControlProps {
  layers: LayerState;
  onLayerChange: (layer: keyof LayerState, enabled: boolean) => void;
  opacity: number;
  onOpacityChange: (opacity: number) => void;
}

export default function LayerControl({
  layers,
  onLayerChange,
  opacity,
  onOpacityChange
}: LayerControlProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside 
      className={`layer-control${collapsed ? " collapsed" : ""}`}
      aria-label="地圖圖層控制"
    >
      <header className="layer-control-header">
        <h3>圖層控制</h3>
        <button 
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "展開" : "收合"}
        >
          {collapsed ? "▶" : "◀"}
        </button>
      </header>

      {!collapsed && (
        <div className="layer-control-body">
          <div className="layer-control-items">
            <label className="layer-control-item">
              <input
                type="checkbox"
                checked={layers.events}
                onChange={(e) => onLayerChange("events", e.target.checked)}
              />
              <span>歷史事件</span>
            </label>

            <label className="layer-control-item">
              <input
                type="checkbox"
                checked={layers.territories}
                onChange={(e) => onLayerChange("territories", e.target.checked)}
              />
              <span>地區邊界</span>
            </label>

            <label className="layer-control-item">
              <input
                type="checkbox"
                checked={layers.indigenous}
                onChange={(e) => onLayerChange("indigenous", e.target.checked)}
              />
              <span>原住民領域</span>
            </label>

            <label className="layer-control-item">
              <input
                type="checkbox"
                checked={layers.tribes}
                onChange={(e) => onLayerChange("tribes", e.target.checked)}
              />
              <span>部落位置</span>
            </label>

            <label className="layer-control-item">
              <input
                type="checkbox"
                checked={layers.modernBorders}
                onChange={(e) => onLayerChange("modernBorders", e.target.checked)}
              />
              <span>現代縣市（參考）</span>
            </label>
          </div>

          <div className="layer-control-opacity">
            <label>
              透明度
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={opacity}
                onChange={(e) => onOpacityChange(parseFloat(e.target.value))}
              />
              <span>{Math.round(opacity * 100)}%</span>
            </label>
          </div>
        </div>
      )}
    </aside>
  );
}
```

**CSS**

```css
/* frontend/src/app/globals.css */

.layer-control {
  position: absolute;
  right: 16px;
  top: 80px;
  width: 240px;
  
  background: var(--paper-aged);
  border: 2px solid var(--stone-ink);
  border-left: 4px solid var(--mountain-green);
  border-radius: 2px;
  
  box-shadow: 2px 3px 12px rgba(43, 35, 24, 0.15);
  
  transition: transform 0.3s ease;
}

.layer-control.collapsed {
  transform: translateX(calc(100% - 48px));
}

.layer-control-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-md);
  border-bottom: 1px solid var(--stone-ink);
  opacity: 0.3;
}

.layer-control-header h3 {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--text-h3);
  font-weight: var(--weight-bold);
}

.layer-control-header button {
  border: none;
  background: none;
  font-size: 18px;
  cursor: pointer;
  color: var(--stone-ink);
}

.layer-control-body {
  padding: var(--space-md);
}

.layer-control-items {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.layer-control-item {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  
  font-family: var(--font-body);
  font-size: var(--text-small);
  cursor: pointer;
  
  padding: var(--space-xs);
  border-radius: 2px;
  transition: background-color 0.2s;
}

.layer-control-item:hover {
  background: rgba(74, 99, 86, 0.08);
}

.layer-control-item input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: var(--mountain-green);
}

.layer-control-opacity {
  margin-top: var(--space-md);
  padding-top: var(--space-md);
  border-top: 1px solid var(--stone-ink);
  opacity: 0.3;
}

.layer-control-opacity label {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  
  font-family: var(--font-body);
  font-size: var(--text-small);
}

.layer-control-opacity input[type="range"] {
  width: 100%;
  accent-color: var(--mountain-green);
}

.layer-control-opacity span {
  font-family: var(--font-mono);
  font-size: var(--text-tiny);
  opacity: 0.75;
}
```

---

### 2. TerritoryBorder.tsx（3D 地區邊界）

```typescript
// frontend/src/components/TerritoryBorder.tsx

"use client";
import { useMemo, useRef } from "react";
import { Line2 } from "three/examples/jsm/lines/Line2.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { LineGeometry } from "three/examples/jsm/lines/LineGeometry.js";
import * as THREE from "three";
import type { Territory } from "@/lib/territories";
import { latLngToScene } from "@/lib/geo";

interface TerritoryBorderProps {
  territory: Territory;
  opacity: number;
  onClick?: () => void;
}

export default function TerritoryBorder({
  territory,
  opacity,
  onClick
}: TerritoryBorderProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const lineRef = useRef<Line2>(null);

  // 將經緯度座標轉換為 3D 場景座標
  const { borderPoints, shape } = useMemo(() => {
    const coords = territory.geometry.coordinates[0];
    const points: number[] = [];
    const shapePoints: THREE.Vector2[] = [];

    coords.forEach(([lng, lat]) => {
      const [x, y, z] = latLngToScene(lat, lng);
      points.push(x, y, z);
      shapePoints.push(new THREE.Vector2(x, z));
    });

    const shape = new THREE.Shape(shapePoints);
    return { borderPoints: points, shape };
  }, [territory]);

  // 邊界線幾何
  const lineGeometry = useMemo(() => {
    const geometry = new LineGeometry();
    geometry.setPositions(borderPoints);
    return geometry;
  }, [borderPoints]);

  // 邊界線材質
  const lineMaterial = useMemo(() => {
    return new LineMaterial({
      color: new THREE.Color(territory.color),
      linewidth: 3, // pixels
      transparent: true,
      opacity: opacity * 0.8
    });
  }, [territory.color, opacity]);

  // 填充區域幾何
  const fillGeometry = useMemo(() => {
    const geometry = new THREE.ShapeGeometry(shape);
    geometry.rotateX(-Math.PI / 2);
    return geometry;
  }, [shape]);

  return (
    <group>
      {/* 半透明填充 */}
      <mesh
        ref={meshRef}
        geometry={fillGeometry}
        position={[0, 0.05, 0]} // 略高於地面
        onClick={onClick}
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "")}
      >
        <meshBasicMaterial
          color={territory.color}
          transparent
          opacity={opacity * 0.15}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* 邊界線 */}
      <primitive
        ref={lineRef}
        object={new Line2(lineGeometry, lineMaterial)}
        position={[0, 0.08, 0]}
      />
    </group>
  );
}
```

---

### 3. TribeMarker.tsx（部落標記）

```typescript
// frontend/src/components/TribeMarker.tsx

"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Tribe } from "@/lib/tribes";
import { latLngToScene } from "@/lib/geo";

interface TribeMarkerProps {
  tribe: Tribe;
  groupColor: string;
  selected: boolean;
  onClick: () => void;
}

export default function TribeMarker({
  tribe,
  groupColor,
  selected,
  onClick
}: TribeMarkerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [x, y, z] = latLngToScene(tribe.location.lat, tribe.location.lng);

  // 選中時放大動畫
  useFrame(() => {
    if (!groupRef.current) return;
    const targetScale = selected ? 1.5 : 1;
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.2
    );
  });

  return (
    <group
      ref={groupRef}
      position={[x, y, z]}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "")}
    >
      {/* 圓柱基座（像傳統家屋的柱子）*/}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.16, 8]} />
        <meshStandardMaterial color={groupColor} />
      </mesh>

      {/* 圓錐屋頂 */}
      <mesh position={[0, 0.2, 0]}>
        <coneGeometry args={[0.08, 0.08, 8]} />
        <meshStandardMaterial
          color={groupColor}
          emissive={selected ? groupColor : "#000000"}
          emissiveIntensity={selected ? 0.3 : 0}
        />
      </mesh>

      {/* 選中時的光環 */}
      {selected && (
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.12, 0.15, 16]} />
          <meshBasicMaterial
            color={groupColor}
            transparent
            opacity={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
}
```

---

### 4. TerritoryCard.tsx（地區資訊卡片）

```typescript
// frontend/src/components/TerritoryCard.tsx

"use client";
import type { Territory } from "@/lib/territories";

interface TerritoryCardProps {
  territory: Territory;
  onClose: () => void;
}

export default function TerritoryCard({ territory, onClose }: TerritoryCardProps) {
  return (
    <article className="info-card territory-card">
      <header className="info-card-header">
        <div
          className="info-card-color-tag"
          style={{ backgroundColor: territory.color }}
        />
        <div>
          <div className="info-card-id">
            [{territory.year_start}-{territory.year_end}]
          </div>
          <h2 className="info-card-title">{territory.name}</h2>
          <div className="info-card-subtitle">{territory.name_en}</div>
        </div>
        <button
          className="info-card-close"
          onClick={onClose}
          aria-label="關閉"
        >
          ×
        </button>
      </header>

      <div className="info-card-meta">
        <div className="meta-item">
          <span className="meta-label">統治者</span>
          <span className="meta-value">{territory.ruler}</span>
        </div>
        {territory.capital && (
          <div className="meta-item">
            <span className="meta-label">首府</span>
            <span className="meta-value">{territory.capital}</span>
          </div>
        )}
        {territory.population && (
          <div className="meta-item">
            <span className="meta-label">人口</span>
            <span className="meta-value">{territory.population}</span>
          </div>
        )}
      </div>

      <p className="info-card-content">{territory.description}</p>

      {territory.events && territory.events.length > 0 && (
        <div className="info-card-section">
          <h3>相關事件</h3>
          <ul>
            {territory.events.map((eventId) => (
              <li key={eventId}>
                <a href={`?e=${eventId}`}>{eventId}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {territory.sources && territory.sources.length > 0 && (
        <div className="info-card-sources">
          <h4>資料來源</h4>
          <ul>
            {territory.sources.map((source, i) => (
              <li key={i}>
                <a href={source.url} target="_blank" rel="noopener noreferrer">
                  {source.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
```

**CSS**

```css
/* 資訊卡片通用樣式 */
.info-card {
  position: absolute;
  left: 16px;
  bottom: 16px;
  width: 100%;
  max-width: 420px;
  max-height: 60vh;
  overflow-y: auto;
  
  background: var(--bamboo-pale);
  border-radius: 2px;
  border-left: 5px solid var(--mountain-green);
  
  box-shadow: 2px 3px 12px rgba(43, 35, 24, 0.15);
  padding: var(--space-lg);
  
  animation: slideInFromBottom 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.info-card-header {
  display: flex;
  gap: var(--space-md);
  align-items: flex-start;
  margin-bottom: var(--space-md);
}

.info-card-color-tag {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  border-radius: 2px;
  border: 2px solid var(--stone-ink);
}

.info-card-id {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--seal-red);
  letter-spacing: 0.5px;
  margin-bottom: var(--space-xs);
}

.info-card-title {
  font-family: var(--font-display);
  font-size: var(--text-h2);
  font-weight: var(--weight-bold);
  margin: 0 0 var(--space-xs);
}

.info-card-subtitle {
  font-family: var(--font-en-display);
  font-size: 16px;
  font-style: italic;
  opacity: 0.75;
}

.info-card-close {
  margin-left: auto;
  border: none;
  background: none;
  font-size: 28px;
  color: var(--stone-ink);
  cursor: pointer;
  line-height: 1;
}

.info-card-meta {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: var(--space-sm);
  padding: var(--space-md);
  background: var(--paper-aged);
  border-radius: 2px;
  margin-bottom: var(--space-md);
}

.meta-item {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.meta-label {
  font-family: var(--font-body);
  font-size: var(--text-tiny);
  color: var(--stone-ink);
  opacity: 0.65;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.meta-value {
  font-family: var(--font-body);
  font-size: var(--text-small);
  font-weight: var(--weight-medium);
}

.info-card-content {
  font-family: var(--font-body);
  font-size: var(--text-body);
  line-height: var(--leading-normal);
  margin-bottom: var(--space-lg);
}

.info-card-section {
  margin-bottom: var(--space-lg);
}

.info-card-section h3 {
  font-family: var(--font-display);
  font-size: var(--text-h3);
  font-weight: var(--weight-bold);
  margin: 0 0 var(--space-sm);
}

.info-card-sources {
  margin-top: var(--space-lg);
  padding-top: var(--space-md);
  border-top: 1px solid var(--stone-ink);
  opacity: 0.15;
}

.info-card-sources h4 {
  font-size: var(--text-small);
  font-weight: var(--weight-bold);
  margin: 0 0 var(--space-xs);
}

.info-card-sources ul,
.info-card-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.info-card-sources li,
.info-card-section li {
  margin-bottom: var(--space-xs);
  font-size: var(--text-small);
}

.info-card-sources a,
.info-card-section a {
  color: var(--link-blue);
  text-decoration: none;
  border-bottom: 1px solid transparent;
  transition: border-color 0.2s;
}

.info-card-sources a:hover,
.info-card-section a:hover {
  border-bottom-color: var(--link-blue);
}
```

---

## 🎓 完整使用流程

### 使用者故事 1: 探索荷西時期的勢力範圍

```
1. 使用者選擇時代帶上的「荷西時期」
   → 地圖自動顯示荷蘭和西班牙的勢力範圍（半透明色塊）
   → 時間軸跳到 1624-1662 年間
   
2. 使用者點擊右側「圖層控制」，開啟「原住民領域」
   → 地圖上浮現西拉雅族、凱達格蘭族等領域（虛線邊界）
   
3. 使用者點擊南部的橙紅色區域（荷蘭福爾摩沙）
   → 左下角彈出地區資訊卡片
   → 顯示：統治者、首府、人口、描述、相關事件
   
4. 使用者點擊卡片中的「相關事件」連結
   → 地圖聚焦到該事件位置
   → 顯示事件詳細資訊
```

### 使用者故事 2: 了解西拉雅族與荷蘭人的互動

```
1. 使用者點擊頂部導航列的「原住民族」按鈕
   → 右側滑出族群總覽面板
   
2. 使用者在平埔族群中找到「西拉雅族」
   → 點擊「在地圖上顯示」
   → 地圖聚焦到台南平原，高亮西拉雅傳統領域
   
3. 使用者點擊「查看部落」
   → 地圖上浮現四個部落標記（新港社、蕭壟社、麻豆社、目加溜灣社）
   
4. 使用者點擊「新港社」標記
   → 彈出部落資訊面板
   → 顯示：族語名稱、位置、歷史、新港文書的發展、相關事件
   
5. 使用者點擊「荷蘭人設立新港學校」事件
   → 地圖聚焦到該位置
   → 顯示事件卡片，說明新港文書的歷史意義
```

---

這份文檔提供了完整的實作範例，你可以直接參考這些程式碼開始開發。需要我進一步說明任何部分嗎？
