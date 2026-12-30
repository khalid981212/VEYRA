'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import type { Dict } from './ar';
import { dirOf, LANG_COOKIE, stripLang, withLang, type Lang } from './config';
import { dictionaries } from './dictionaries';

export type { Lang } from './config';

interface I18nValue {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  t: Dict;
  setLang: (lang: Lang) => void;
  fmt: (template: string, values: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

const fmt = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));

// اللغة تأتي من الرابط ([lang]) - التبديل = الانتقال لنفس الصفحة باللغة الأخرى
export function I18nProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const previous = useRef(lang);

  // الـ API يعيد الأسماء حسب Accept-Language: نعيد جلب البيانات بعد التبديل
  useEffect(() => {
    if (previous.current !== lang) {
      previous.current = lang;
      queryClient.invalidateQueries();
    }
  }, [lang, queryClient]);

  const setLang = useCallback(
    (next: Lang) => {
      document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
      router.push(withLang(next, stripLang(pathname)) + window.location.search);
    },
    [router, pathname]
  );

  const value = useMemo<I18nValue>(() => ({ lang, dir: dirOf(lang), t: dictionaries[lang], setLang, fmt }), [lang, setLang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n outside I18nProvider');
  return ctx;
}
