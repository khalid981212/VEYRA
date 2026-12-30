// اللغات المدعومة - اللغة جزء من الرابط: /ar/... و /en/... و /tr/...
export const LOCALES = ['ar', 'en', 'tr'] as const;
export type Lang = (typeof LOCALES)[number];
export const DEFAULT_LANG: Lang = 'ar';
export const LANG_COOKIE = 'veyra_lang';

export const isLang = (value: string | undefined | null): value is Lang => LOCALES.includes(value as Lang);
export const dirOf = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');

// اسم اللغة بلغتها (قائمة اللغات) ووسم BCP-47 للتواريخ والأرقام والفهرسة
export const LANG_NAMES: Record<Lang, string> = { ar: 'العربية', en: 'English', tr: 'Türkçe' };
export const LANG_TAGS: Record<Lang, string> = { ar: 'ar-AE', en: 'en-AE', tr: 'tr-TR' };
export const OG_LOCALES: Record<Lang, string> = { ar: 'ar_AE', en: 'en_AE', tr: 'tr_TR' };

// "/ar/search?x" ⇄ "/search?x"
export function stripLang(pathname: string): string {
  const seg = pathname.split('/')[1];
  if (!isLang(seg)) return pathname || '/';
  const rest = pathname.slice(seg.length + 1);
  return rest === '' ? '/' : rest;
}

export function withLang(lang: Lang, path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  // "/" و "/?x" و "/#x" -> "/ar" و "/ar?x" (بلا شرطة زائدة)
  return `/${lang}${p === '/' ? '' : /^\/[?#]/.test(p) ? p.slice(1) : p}`;
}

// اختيار اللغة من Accept-Language (ar-AE,en;q=0.8 ...)
export function negotiate(acceptLanguage: string | null | undefined): Lang {
  const ranked = (acceptLanguage ?? '')
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=');
      return { tag: tag.toLowerCase().slice(0, 2), q: q ? Number(q) : 1 };
    })
    .filter((x) => x.tag)
    .sort((a, b) => b.q - a.q);
  return (ranked.find((x) => isLang(x.tag))?.tag as Lang) ?? DEFAULT_LANG;
}
