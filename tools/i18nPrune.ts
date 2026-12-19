// Drop dictionary entries whose key is no longer used in src (what tests/meta/i18n.test.ts calls
// stale). Run after deleting code: npx tsx tools/i18nPrune.ts
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { scan } from './i18nScan';

const used = { ui: new Set<string>(), data: new Set<string>() };
for (const k of scan().keys.values()) used[k.domain].add(k.key);

const ENTRY = /^ {2}(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|([^\s'":]+)):/;
const unescape = (s: string) =>
  s.replace(/\\(.)/g, (_, c: string) => (c === 'n' ? '\n' : c === 't' ? '\t' : c));

const dir = 'src/i18n/dicts';
let dropped = 0;
for (const lang of readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory()))
  for (const domain of ['ui', 'data'] as const) {
    const path = join(dir, lang.name, `${domain}.ts`);
    const lines = readFileSync(path, 'utf8').split('\n');
    const out: string[] = [];
    let skipping = false;
    for (const line of lines) {
      const m = ENTRY.exec(line);
      if (m) {
        const key = m[3] ?? unescape(m[1] ?? m[2] ?? '');
        skipping = !used[domain].has(key);
        if (skipping) dropped++;
      } else if (/^(};|\s*\/\/)/.test(line)) skipping = false;
      if (!skipping) out.push(line);
    }
    writeFileSync(path, out.join('\n'));
  }
console.log(`dropped ${dropped} entries`);
