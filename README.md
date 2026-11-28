# DRF Quest — v1

App pessoal gamificado pra estudar Django REST Framework, no estilo Duolingo.
Unidade 1 (Fundamentos de APIs) completa: 6 lições, conteúdo + exercícios reais.

## Rodar no Termux

```bash
cd drf-quest
npm install
npm run dev
```

Abre em `http://localhost:5173`.

## Build de produção (pra deploy, ex: Vercel)

```bash
npm run build
```

Gera a pasta `dist/`.

## O que tem nessa v1

- **Aprender**: trilha vertical da Unidade 1, lições desbloqueiam em sequência.
- **Praticar**: exercícios livres das lições já concluídas, com filtro "priorizar o que errei".
- **Estatísticas**: XP, streak (dias seguidos estudando), taxa de acerto, lições concluídas.
- Progresso salvo no IndexedDB do navegador (sobrevive a fechar o app/atualizar a página).
- 3 tipos de exercício: múltipla escolha, verdadeiro/falso, completar lacuna (aceita variações razoáveis de digitação).

## O que foi cortado de propósito nessa v1

(porque é só pra você estudar, não é produto — dá pra adicionar depois se fizer falta)

- Área "Desafios" separada
- Área "Revisão" separada (o filtro "priorizar o que errei" em Praticar já cobre a função)
- Conquistas/medalhas e sistema de corações/tentativas
- Exercícios de "escrever código" com editor Python (Monaco/Pyodide) e simulador de requisição HTTP — ficam pra quando a Unidade 3 (Primeira API) chegar, que é onde isso passa a fazer sentido de verdade

## Estrutura

```
src/
├── curriculum/     # conteúdo das unidades/lições (unidade1.js)
├── exercises/       # componentes dos tipos de exercício
├── pages/           # Aprender, Praticar, Estatisticas, LicaoView
├── progress/        # store.js — toda a lógica de XP/streak/progresso (IndexedDB)
└── styles/          # tokens.css (identidade visual) + app.css
```

Pra adicionar a Unidade 2: cria `src/curriculum/unidade2.js` no mesmo formato
de `unidade1.js` e adiciona no array `unidades` em `curriculum/unidade1.js`
(ou separa num `index.js` quando tiver mais de 2-3 unidades).
