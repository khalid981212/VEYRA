import type { Favorite } from './types';

// تحديث متفائل لقائمة المعرفات (القلوب) - بلا تكرار
export function toggleId(ids: readonly number[], id: number, on: boolean): number[] {
  const rest = ids.filter((x) => x !== id);
  return on ? [id, ...rest] : rest;
}

export const removeFavorite = (list: readonly Favorite[], id: number): Favorite[] => list.filter((f) => f.vehicle.id !== id);

export const setAlert = (list: readonly Favorite[], id: number, enabled: boolean): Favorite[] =>
  list.map((f) => (f.vehicle.id === id ? { ...f, priceAlert: enabled } : f));
