'use client';

import type { MouseEvent } from 'react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { loginUrl } from '@/features/auth/model/redirect';
import { useI18n } from '@/shared/i18n/I18nProvider';
import { stripLang } from '@/shared/i18n/config';
import { useNav } from '@/shared/lib/navigation';
import { Icon } from '@/shared/ui/Icon';
import { useFavoriteIds, useToggleFavorite } from '../hooks/useFavorites';

// قلب المفضلة - على البطاقة (داخل رابط) أو في صفحة المركبة؛ الزائر يحول لتسجيل الدخول
export function FavoriteButton({ vehicleId, variant = 'card' }: { vehicleId: number; variant?: 'card' | 'page' }) {
  const { t } = useI18n();
  const { isAuthenticated } = useAuth();
  const nav = useNav();
  const ids = useFavoriteIds();
  const toggle = useToggleFavorite();
  const on = !!ids.data?.includes(vehicleId);
  const label = on ? t.fav.remove : t.fav.add;

  const click = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // المسار يقرأ عند الضغط لا بـ useSearchParams - البطاقة تظهر في صفحات ثابتة (الرئيسية)
    if (!isAuthenticated) return nav.push(loginUrl(stripLang(window.location.pathname) + window.location.search));
    toggle.mutate({ id: vehicleId, on: !on });
  };

  return (
    <button type="button" className={`fav-btn fav-${variant} ${on ? 'on' : ''}`} onClick={click} aria-pressed={on} aria-label={label} title={label}>
      <Icon name="favorite" fill={on} />
      {variant === 'page' && <span>{on ? t.fav.saved : t.fav.save}</span>}
    </button>
  );
}
