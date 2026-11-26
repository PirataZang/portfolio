---
version: 1
slug: "src-pages-projetos-devscope-index-astro"
primary_target: "src/pages/projetos/devscope/index.astro"
related_targets: []
---

# DevScope: página do projeto (refeita do zero)

Modo: Persuade. Visitante: dev ou recrutador que abre o portfólio e deve entender em segundos que o DevScope junta o estado de todos os projetos numa TUI só, e ver que o autor faz ferramenta de terminal com cuidado. Ação: copiar o comando de instalação ou abrir o código. Prova: a TUI recriada com dados de demonstração e as gravações reais do app.

## Direction contract

THESIS: o cubo mágico (modo relax do app) é o palco do topo. Embaralhado, ele é a bagunça de oito comandos soltos; o scroll resolve o cubo movimento a movimento e ele engole os comandos; resolvido, mostra as seis categorias de módulo; depois encolhe até virar o ◆ do cabeçalho da TUI, que se monta com as ondas em Braille vivas. Recusa grade de cards de feature, números-herói e fundo decorado.

OWN-WORLD: grafite #0b0e13, linhas #232a33, texto #e8ecf1; verde #46d17e como cor de ação (o "rodando" do app); as seis cores das faces do cubo (#B32626, #D97316, #DEDEDA, #D6A912, #1FA24C, #2563C7) marcam as categorias. Martian Mono nos títulos, IBM Plex Sans no texto, JetBrains Mono na TUI e em comando. A TUI usa a paleta "devscope" do próprio app (roxo #7C3AED, fundo #0D1117) e troca de tema como o app.

STORY: oito comandos viram um; o visitante vê o cubo se resolver, testa a TUI no teclado, confere nas gravações reais, entende as categorias e copia o install.

FIRST VIEWPORT: desktop com título à esquerda e cubo embaralhado girando à direita; "DevScope", "O htop dos seus projetos.", comando de instalação com troca Linux/macOS ↔ Windows e botão copiar.

FORM: TUI em HTML que roda sozinha com câmera e teclas mostradas na tela e passa o controle a quem clica; módulos como faces 3×3 com um adesivo fora do lugar que se encaixa no hover; passos de Releases e do publicar no nginx que se marcam em sequência. Direção fixada pelo brief do dono (refazer do zero no nível da página do Orbia, manter a linha do cubo mágico); concept-seed não rodou.
