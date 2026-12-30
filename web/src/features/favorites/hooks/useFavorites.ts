import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { favoritesApi } from '../api/favoritesApi';
import { removeFavorite, setAlert, toggleId } from '../model/rules';
import type { Favorite } from '../model/types';

const keys = { all: ['favorites'] as const, ids: ['favorites', 'ids'] as const, list: ['favorites', 'list'] as const };

// معرفات المفضلة لتلوين القلوب - طلب واحد لكل الصفحة، للمسجل فقط
export function useFavoriteIds() {
  const { isAuthenticated } = useAuth();
  return useQuery({ queryKey: keys.ids, queryFn: favoritesApi.ids, enabled: isAuthenticated, staleTime: 60_000 });
}

export const useFavoriteList = () => useQuery({ queryKey: keys.list, queryFn: favoritesApi.list });

// إضافة/إزالة بتحديث متفائل؛ عند الفشل تعود الحالة السابقة
export function useToggleFavorite() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, on }: { id: number; on: boolean }) => (on ? favoritesApi.add(id) : favoritesApi.remove(id)),
    onMutate: async ({ id, on }) => {
      await qc.cancelQueries({ queryKey: keys.all });
      const ids = qc.getQueryData<number[]>(keys.ids);
      const list = qc.getQueryData<Favorite[]>(keys.list);
      qc.setQueryData<number[]>(keys.ids, (old) => toggleId(old ?? [], id, on));
      if (!on) qc.setQueryData<Favorite[]>(keys.list, (old) => (old ? removeFavorite(old, id) : old));
      return { ids, list };
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.ids) qc.setQueryData(keys.ids, ctx.ids);
      if (ctx?.list) qc.setQueryData(keys.list, ctx.list);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: keys.all })
  });
}

export function useFavoriteAlert() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, enabled }: { id: number; enabled: boolean }) => favoritesApi.setAlert(id, enabled),
    onMutate: async ({ id, enabled }) => {
      await qc.cancelQueries({ queryKey: keys.list });
      const list = qc.getQueryData<Favorite[]>(keys.list);
      qc.setQueryData<Favorite[]>(keys.list, (old) => (old ? setAlert(old, id, enabled) : old));
      return { list };
    },
    onError: (_e, _v, ctx) => ctx?.list && qc.setQueryData(keys.list, ctx.list),
    onSettled: () => qc.invalidateQueries({ queryKey: keys.list })
  });
}
