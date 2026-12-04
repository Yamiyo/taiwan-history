import raw from "../data/names.json" with { type: "json" };

export type Src = { title: string; url: string };
export type NameEntry = { id: string; year: number; year_label: string; name: string; name_en?: string; summary: string; sources: Src[] };
export type PlaceEntry = { id: string; old_name: string; new_name: string; old_en?: string; year: number; year_label: string; reason: string; location: string; lat: number; lng: number; sources: Src[] };
export const NAMES = (raw as unknown as { names: NameEntry[] }).names.slice().sort((a, b) => a.year - b.year);
export const PLACES = (raw as unknown as { places: PlaceEntry[] }).places;
