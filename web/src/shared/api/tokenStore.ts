// الجلسة في المتصفح: الـ access token في الذاكرة فقط (لا localStorage)
// الـ refresh token في كوكي HttpOnly يديره BFF (/bff/auth/*) فلا يصل إليه JavaScript
export interface ClientSession<TUser = unknown> {
  accessToken: string;
  accessTokenExpiresAt: string;
  user: TUser;
}

export const SESSION_HINT_COOKIE = 'veyra_session'; // غير HttpOnly: "توجد جلسة، جرب التجديد"

type Listener = (session: ClientSession | null) => void;
const listeners = new Set<Listener>();
let session: ClientSession | null = null;

export const tokenStore = {
  get: () => session,
  set(next: ClientSession | null) {
    session = next;
    listeners.forEach((l) => l(next));
  },
  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  hasSessionHint: () => typeof document !== 'undefined' && document.cookie.split('; ').some((c) => c.startsWith(`${SESSION_HINT_COOKIE}=`))
};
