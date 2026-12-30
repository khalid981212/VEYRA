import { describe, expect, it } from 'vitest';
import { removeFavorite, setAlert, toggleId } from './rules';
import type { Favorite } from './types';

const fav = (id: number, priceAlert = false) => ({ vehicle: { id }, priceAlert, addedAt: '' }) as unknown as Favorite;

describe('favorites rules', () => {
  it('toggleId adds first without duplicates and removes', () => {
    expect(toggleId([1, 2], 3, true)).toEqual([3, 1, 2]);
    expect(toggleId([1, 2], 2, true)).toEqual([2, 1]);
    expect(toggleId([1, 2], 1, false)).toEqual([2]);
    expect(toggleId([], 5, false)).toEqual([]);
  });

  it('removeFavorite and setAlert touch only the target', () => {
    const list = [fav(1), fav(2)];
    expect(removeFavorite(list, 1).map((f) => f.vehicle.id)).toEqual([2]);
    const next = setAlert(list, 2, true);
    expect(next[1].priceAlert).toBe(true);
    expect(next[0].priceAlert).toBe(false);
    expect(list[1].priceAlert).toBe(false);
  });
});
