'use client';

import { useCallback, useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useI18n } from '@/shared/i18n/I18nProvider';
import { stripLang, withLang } from '@/shared/i18n/config';

// تنقل داخل اللغة الحالية - الميزات تكتب "/bookings" والـ hook يضيف /ar أو /en
export function useNav() {
  const router = useRouter();
  const { lang } = useI18n();
  return useMemo(
    () => ({
      push: (path: string) => router.push(withLang(lang, path)),
      replace: (path: string) => router.replace(withLang(lang, path))
    }),
    [router, lang]
  );
}

// المسار بلا بادئة اللغة + الاستعلام - للعودة بعد تسجيل الدخول
export function useCurrentPath() {
  const pathname = usePathname();
  const search = useSearchParams();
  const qs = search.toString();
  return stripLang(pathname) + (qs ? `?${qs}` : '');
}

// حالة في الرابط (فلاتر البحث): قراءة + كتابة بلا تمرير للأعلى
export function useSearchState(): [URLSearchParams, (next: URLSearchParams) => void] {
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams();
  const params = useMemo(() => new URLSearchParams(search.toString()), [search]);
  const set = useCallback(
    (next: URLSearchParams) => {
      const qs = next.toString();
      router.replace(`${pathname}${qs ? `?${qs}` : ''}`, { scroll: false });
    },
    [router, pathname]
  );
  return [params, set];
}
