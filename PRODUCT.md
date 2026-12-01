# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recrutadores e líderes técnicos avaliando Igor Fronza para vagas de engenheiro
de IA e desenvolvedor fullstack. Leem rápido: cargo, experiência, projetos e
contato precisam aparecer sem esforço.

## Product Purpose

Portfólio pessoal em Astro, em `igorfronza.dev`. A home mostra experiência
(dados do LinkedIn), projetos próprios com página em `src/pages/projetos/`,
skills com onde conferir cada uma, segurança verificável e contato.

## Positioning

Engenheiro de IA e fullstack pleno com foco em segurança de aplicações. Tema
de terminal em toda a home.

## Capabilities and Constraints

- Astro 7 estático, Tailwind 4. Sem demos de sites de clientes (removidas).
- Roda via Docker (`docker compose up`, porta 4322). Produção na raiz do
  domínio (`VITE_BASE_URL` vazia).
- CSP por página gerada pelo Astro (`security.csp` no astro.config). Depois de
  todo build: `node scripts/check-csp.mjs dist`.
- Cabeçalhos de segurança em `nginx.conf`; a seção Segurança da home lista os
  mesmos valores (`HEADERS` em `src/pages/index.astro`). Mudou um, mude o outro.

## Brand Commitments

- Nenhuma métrica ou certificação inventada. Nível de skill sem inflar.
- Copy humana, sem fórmula de landing page.

## Accessibility & Inclusion

Contraste adequado, foco visível, alvos de 44px, HTML semântico e respeito a
`prefers-reduced-motion`.
