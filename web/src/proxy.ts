import { NextResponse, type NextRequest } from 'next/server';
import { isLang, LANG_COOKIE, negotiate } from '@/shared/i18n/config';

// 1) أي رابط بلا لغة -> /ar أو /en (الكوكي ثم Accept-Language)، مع الاحتفاظ بالاستعلام
//    (رابط نتيجة الدفع من WebApi: /payment/result?... يصل هنا)
// 2) الصفحات المحمية بلا كوكي جلسة -> صفحة الدخول مباشرة من الخادم
const PROTECTED = [/^\/(checkout|bookings|account|notifications|favorites|support)(\/|$)/];

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const first = pathname.split('/')[1];

  if (!isLang(first)) {
    const cookieLang = request.cookies.get(LANG_COOKIE)?.value;
    const lang = isLang(cookieLang) ? cookieLang : negotiate(request.headers.get('accept-language'));
    const url = request.nextUrl.clone();
    url.pathname = `/${lang}${pathname === '/' ? '' : pathname}`;
    return NextResponse.redirect(url);
  }

  const rest = pathname.slice(first.length + 1) || '/';
  if (PROTECTED.some((re) => re.test(rest)) && !request.cookies.has('veyra_rt')) {
    const url = request.nextUrl.clone();
    url.pathname = `/${first}/login`;
    url.search = `?next=${encodeURIComponent(rest + search)}`;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  // كل شيء عدا الـ API والـ BFF وملفات Next والملفات الثابتة
  matcher: ['/((?!api|bff|_next|favicon.svg|robots.txt|sitemap.xml|.*\\.[\\w]+$).*)']
};
