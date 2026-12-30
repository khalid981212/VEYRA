import { http } from '@/shared/api/http';
import type { Favorite } from '../model/types';

export const favoritesApi = {
  list: () => http<Favorite[]>('/favorites'),
  ids: () => http<number[]>('/favorites/ids'),
  add: (vehicleId: number, priceAlert = false) => http<null>(`/favorites/${vehicleId}`, { method: 'PUT', body: { priceAlert } }),
  remove: (vehicleId: number) => http<null>(`/favorites/${vehicleId}`, { method: 'DELETE' }),
  setAlert: (vehicleId: number, enabled: boolean) => http<null>(`/favorites/${vehicleId}/alert`, { method: 'PUT', body: { enabled } })
};
