import { defineConfig } from 'vitest/config';
import { fileURLToPath, URL } from 'node:url';

// اختبارات القواعد النقية (features/*/model و shared/i18n) - بلا متصفح
export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: { include: ['src/**/*.test.ts'], environment: 'node' }
});
