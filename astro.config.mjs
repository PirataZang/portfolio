import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';

/*
  O Astro só põe na CSP o hash dos scripts que ele processa; os <script is:inline>
  saem do jeito que estão no fonte e ficariam bloqueados. Então o hash deles é
  calculado aqui, direto dos .astro. scripts/check-csp.mjs confere no build.
*/
const inlineHashes = readdirSync('src', { recursive: true })
  .filter((f) => f.endsWith('.astro'))
  .flatMap((f) => [...readFileSync(`src/${f}`, 'utf8').matchAll(/<script is:inline>([\s\S]*?)<\/script>/g)])
  .map(([, corpo]) => `sha256-${createHash('sha256').update(corpo).digest('base64')}`);

/*
  astro.config.mjs roda fora do pipeline do Vite, então .env não cai sozinho
  em process.env aqui — precisa do loadEnv manual. VITE_BASE_URL vazia = raiz
  do domínio (produção em igorfronza.dev). Só preencha se o site voltar a
  morar num subcaminho.
*/
const { VITE_BASE_URL } = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');
const base = VITE_BASE_URL ? `/${VITE_BASE_URL.replace(/^\/|\/$/g, '')}/` : '/';

export default defineConfig({
  site: 'https://igorfronza.dev',
  base,
  /*
    CSP numa <meta> por página, com o hash de cada <script> e <style> que o
    Astro emite (inclusive is:inline). Atributos style="" continuam liberados
    só em style-src-attr: as páginas usam muito estilo inline, e atributo não
    executa código. frame-ancestors não vale em <meta>; vai no nginx.conf.
    Checagem: `node scripts/check-csp.mjs` depois do build.
  */
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self' https://fonts.gstatic.com",
        "media-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-src 'none'",
        'upgrade-insecure-requests',
      ],
      scriptDirective: { resources: ["'self'"], hashes: inlineHashes },
      styleDirective: {
        resources: ["'self'", 'https://fonts.googleapis.com', { resource: "'unsafe-inline'", kind: 'attribute' }],
      },
    },
  },
  server: {
    // 0.0.0.0: sem isso o servidor só escuta dentro do container
    host: '0.0.0.0',
    port: 4322,
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      // hot reload pelo bind mount do docker
      watch: { usePolling: true },
      // túnel ngrok/cloudflare: o vite recusa Host header desconhecido
      allowedHosts: ['dish-starving-endorse.ngrok-free.dev', '.trycloudflare.com'],
    },
  },
});
