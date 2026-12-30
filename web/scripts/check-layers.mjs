// يفرض اتجاه الاعتماد: ui → hooks/model فقط، hooks → api/model، model بلا React ولا HTTP
// يعمل قبل كل build (npm run build) ويفشل عند أي مخالفة
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const root = new URL('../src/', import.meta.url).pathname.replace(/^\/(\w:)/, '$1');
// الأنواع المشتركة (shared/api/types و tokenStore كنوع) مسموحة؛ الممنوع استدعاء HTTP أو وحدات api
const API = [/^\.\.\/api\//, /features\/[^/]+\/api\//, /shared\/api\/http/];
const rules = [
  { layer: 'ui', banned: [...API, /shared\/api\/tokenStore/], why: 'ui يستخدم hooks لا api' },
  { layer: 'model', banned: [/^react/, /@tanstack/, ...API, /\/hooks\//, /\/ui\//], why: 'model دوال نقية' },
  { layer: 'hooks', banned: [/\/ui\//], why: 'hooks لا تعرف المكونات' },
  { layer: 'api', banned: [/^react/, /@tanstack/, /\/hooks\//, /\/ui\//], why: 'api طبقة HTTP فقط' }
];

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (/\.(ts|tsx)$/.test(name)) files.push(full);
  }
})(root);

const errors = [];
for (const file of files) {
  const rel = relative(root, file).split(sep).join('/');
  const match = /^features\/[^/]+\/(ui|model|hooks|api)\//.exec(rel);
  if (!match) continue;
  const rule = rules.find((r) => r.layer === match[1]);
  const imports = [...readFileSync(file, 'utf8').matchAll(/from\s+'([^']+)'/g)].map((m) => m[1]);
  for (const imp of imports) {
    if (/\.test$/.test(rel)) continue;
    if (rule.banned.some((re) => re.test(imp)))
      errors.push(`${rel}: '${imp}' — ${rule.why}`);
  }
}

if (errors.length) {
  console.error(`✗ مخالفات الطبقات (${errors.length}):\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log(`✓ الطبقات سليمة (${files.length} ملف)`);
