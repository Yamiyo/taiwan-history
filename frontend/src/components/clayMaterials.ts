// 黏土場景與 Q 版公仔共用的材質。全部登記在同一張表，嚴肅模式時由 inkClay() 一起褪成冷灰。
import * as THREE from "three";

type Inkable = THREE.Material & { color: THREE.Color };
const MATS = new Map<string, { m: Inkable; base: THREE.Color }>();
const GREY = new THREE.Color("#878d92"); // 嚴肅模式的冷灰

function remember<T extends Inkable>(key: string, make: () => T): T {
  let e = MATS.get(key);
  if (!e) {
    const m = make();
    e = { m, base: m.color.clone() };
    MATS.set(key, e);
  }
  return e.m as T;
}

/** 霧面黏土（場景的建築、地面、船） */
export function clay(hex: string) {
  return remember(`clay:${hex}`, () => new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.72, metalness: 0, sheen: 0.6, sheenRoughness: 0.85, sheenColor: new THREE.Color("#fff6ea") }));
}

/**
 * 公仔的 PVC 質感：
 * skin 皮膚（柔光）、hair 頭髮（亮面，像上了光的塑膠）、cloth 衣服（半霧面）、metal 金屬（盔甲、槍管）、gloss 亮面小物件。
 */
export type Finish = "skin" | "hair" | "cloth" | "metal" | "gloss";
const FINISH: Record<Finish, THREE.MeshPhysicalMaterialParameters> = {
  skin: { roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.45, sheen: 0.4, sheenRoughness: 0.6, sheenColor: new THREE.Color("#ffd9c9") },
  hair: { roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.18 },
  cloth: { roughness: 0.55, clearcoat: 0.2, clearcoatRoughness: 0.55 },
  metal: { roughness: 0.3, metalness: 0.7, clearcoat: 0.5, clearcoatRoughness: 0.25 },
  gloss: { roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.12 },
};
export function pvc(hex: string, f: Finish = "cloth") {
  return remember(`pvc:${f}:${hex}`, () => new THREE.MeshPhysicalMaterial({ color: hex, ...FINISH[f] }));
}

/** 其他也要跟著褪色的材質（例如臉部貼圖） */
export function inkable<T extends Inkable>(key: string, make: () => T): T {
  return remember(`x:${key}`, make);
}

/** 嚴肅模式：所有登記的材質褪成灰色（k: 0 原色 ~ 1 灰） */
export function inkClay(k: number) {
  for (const { m, base } of MATS.values()) m.color.copy(base).lerp(GREY, k * 0.85);
}
