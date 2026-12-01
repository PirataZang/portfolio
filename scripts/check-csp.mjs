// Depois do build: confere que toda página tem CSP e que cada <script> e
// <style> inline do HTML está liberado por hash. Se algum ficar de fora, o
// navegador bloqueia e a página quebra calada em produção.
// Uso: node scripts/check-csp.mjs [dist]
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2] ?? 'dist';
const htmls = readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.html'));
const sha = (s) => `'sha256-${createHash('sha256').update(s).digest('base64')}'`;
const erros = [];

for (const f of htmls) {
  const html = readFileSync(join(dir, f), 'utf8');
  const meta = html.match(/<meta http-equiv="content-security-policy" content="([^"]+)"/i);
  if (!meta) { erros.push(`${f}: sem CSP`); continue; }
  const csp = meta[1].replaceAll('&#39;', "'");
  const diretiva = (nome) => csp.split(';').map((d) => d.trim()).find((d) => d.startsWith(nome + ' ')) ?? '';
  const scriptSrc = diretiva('script-src'), styleSrc = diretiva('style-src');
  if (/'unsafe-inline'|'unsafe-eval'/.test(scriptSrc)) erros.push(`${f}: script-src frouxa`);

  for (const [, attrs, corpo] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\ssrc=/.test(attrs)) {
      const src = attrs.match(/src="([^"]+)"/)?.[1] ?? '';
      if (/^https?:/.test(src)) erros.push(`${f}: script de fora ${src}`);
      continue;
    }
    if (/type="application\/(ld\+)?json"/.test(attrs)) continue; // não executa
    if (!scriptSrc.includes(sha(corpo))) erros.push(`${f}: script inline sem hash: ${corpo.slice(0, 60)}`);
  }
  for (const [, corpo] of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) {
    if (!styleSrc.includes(sha(corpo))) erros.push(`${f}: style inline sem hash: ${corpo.slice(0, 60)}`);
  }
}

if (!htmls.length) erros.push(`nenhum .html em ${dir}`);
if (erros.length) { console.error(erros.join('\n')); process.exit(1); }
console.log(`CSP ok em ${htmls.length} páginas`);
