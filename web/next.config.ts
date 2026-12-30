import type { NextConfig } from 'next';

// /api/* في المتصفح -> WebApi (نفس الأصل: لا CORS ولا شهادات في المتصفح)
const API_INTERNAL_URL = (process.env.API_INTERNAL_URL ?? 'http://localhost:5201').replace(/\/$/, '');

const nextConfig: NextConfig = {
  output: 'standalone',          // للنشر: node .next/standalone/server.js (خدمة Windows خلف IIS/Nginx)
  poweredByHeader: false,
  reactStrictMode: true,
  // البيانات الوصفية في <head> قبل بدء الإرسال (لا streaming): 404 حقيقي للصفحات غير الموجودة
  // ومعاينات صحيحة لواتساب/فيسبوك/X. الصفحة تنتظر نفس الطلب أصلاً (Next يدمجه) فلا كلفة تُذكر
  htmlLimitedBots: /.*/,
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${API_INTERNAL_URL}/api/:path*` }];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' }
        ]
      }
    ];
  }
};

export default nextConfig;
