// يمنع إعادة التوجيه لموقع خارجي عبر ?next= (//evil.com أو https://...)
export function safeNext(next: string | null | undefined): string {
  return next && next.startsWith('/') && !next.startsWith('//') && !next.startsWith('/\\') ? next : '/';
}

export const loginUrl = (returnTo: string) => `/login?next=${encodeURIComponent(returnTo)}`;
