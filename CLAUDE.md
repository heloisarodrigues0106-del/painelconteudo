@AGENTS.md

# Painel de Conteúdo — guia do projeto

Painel para o negócio de uma criadora de conteúdo, perfil **@heloisarodrigues.adv**. **Nicho: IA para advogados, para pessoas iniciantes em IA e a jornada da criadora para legal engineer** (corrigido em 05/12/2026; a primeira versão supunha “IA e produtividade”).

**Perfil (informado pela usuária):** advogada iniciando carreira de **legal engineer**, o que vira uma série em primeira pessoa (carreira, vagas, mapeamento de processos, automação, governança). **Já publicado, não repetir o básico:** o que é IA, prompts, como montar prompts, NotebookLM. A lista fica também em `.claude/commands/sugestoes.md`.

Cinco páginas:

| Rota | Página | O que faz |
|---|---|---|
| `/sugestoes` | Sugestões de conteúdo | Pautas **pesquisadas de verdade** (fontes conferidas), cada uma com gancho, roteiro cena a cena, legenda, cuidados e fontes; botão manda para o calendário |
| `/metricas` | Métricas | Views, salvamentos e novos seguidores da semana vs. anterior; Reels que **bombaram** |
| `/agendador` | Agendador | Agenda um post em várias plataformas com um clique; a legenda é **gerada sozinha** e adaptada a cada rede |
| `/calendario` | Calendário de conteúdo | Grade mensal + lista, preenchida pelo comando **`/roteiro`**, com gancho e ângulo |
| `/tendencias` | Tendências | Notícias **reais** de IA no Direito e de ferramentas (CNJ, STJ, tribunais, OAB, ConJur, Migalhas…), marcadas pelo potencial de gancho (1 a 5) |

**Páginas removidas (05/12/2026), a pedido:** Banco de ganchos (`/ganchos`) e Concorrentes (`/concorrentes`), com seus componentes, dados (`ganchos.json`, `concorrentes.json`), tipos e o botão "Salvar gancho" de Tendências. O campo `gancho` (a frase de abertura) continua em sugestões, calendário e agendador; só o banco de modelos saiu. Para recuperar, ver o histórico do git.

`/` redireciona para `/sugestoes` (a entrega da semana; antes era `/metricas`). A rota extra `/artefato` junta todas as páginas num documento só, para publicar no app do Claude (ver "Versão publicada no app do Claude").

## Comandos

```bash
npm run dev          # servidor de desenvolvimento (http://localhost:3000)
npm run build        # build de produção (também checa tipos)
npm run lint         # ESLint
npx tsc --noEmit     # só checagem de tipos (rápido; rode depois de editar JSON)
npm run artefato     # gera artefato-dist/: versão estática de página única para o app do Claude
```

## Tecnologias

| Tecnologia | Versão | Para quê |
|---|---|---|
| Next.js (App Router, Turbopack) | 16.5 | Framework. **Leia `AGENTS.md`:** esta versão tem mudanças de API; consulte `node_modules/next/dist/docs/` antes de usar recursos novos |
| React | 19.3 | UI |
| TypeScript | 5 | Tipagem (modo `strict`) |
| Tailwind CSS | 4.3 | Estilo. Configuração **no CSS** (`src/app/globals.css`, `@theme inline`), não existe `tailwind.config` |
| shadcn/ui (estilo new-york, base Radix) | — | Componentes em `src/components/ui/` |
| radix-ui | 1.8 | Primitivos acessíveis por trás dos componentes shadcn (pacote unificado `radix-ui`) |
| Recharts | 3.11 | Gráfico da página de Métricas |
| lucide-react | 1.x | Ícones |
| tw-animate-css | 1.4 | Animações de abrir/fechar (dialog, sheet, select) |
| class-variance-authority, clsx, tailwind-merge | — | Variantes e `cn()` dos componentes |
| Geist / Geist Mono (`next/font/google`) | — | Tipografia |

## Estrutura

```
src/
  app/
    layout.tsx            # <html class="dark">, fontes, injeta a cor da marca
    globals.css           # tokens do tema (só escuro) + Tailwind
    (painel)/             # grupo de rotas: as cinco páginas + layout com barra lateral
      layout.tsx          # barra lateral (navegação por rotas)
      <rota>/page.tsx     # cada página é Server Component
    artefato/page.tsx     # as cinco páginas num documento só (navegação por #nome)
  components/
    ui/                   # componentes shadcn/ui (não colocar regra de negócio aqui)
    layout/               # Sidebar, MobileHeader, PageHeader, PainelUnico
    <página>/             # componentes de cada página (client components interativos)
    plataforma-chip.tsx   # chip IG/TT/YT/IN/TH
  config/
    site.ts               # ★ @ do perfil, nome e COR DE DESTAQUE
    nav.ts                # itens do menu lateral
  data/*.json             # dados de cada página (sugestoes.json é pesquisa real; o resto, exemplo)
  hooks/use-persisted-state.ts, use-hash.ts, use-calendario.ts
  lib/
    types.ts              # ★ tipos de TODOS os dados (contrato dos JSON)
    data.ts               # getters que as páginas usam para ler dados
    metricas.ts, legenda.ts, calendario.ts, plataformas.ts, sugestoes.ts  # regras de negócio puras
    utils.ts              # cn(), formatação pt-BR de números e datas
.claude/commands/roteiro.md  # o comando /roteiro que preenche o calendário
.claude/commands/sugestoes.md  # o comando /sugestoes que refaz a pesquisa e as sugestões
scripts/artefato.mjs         # monta artefato-dist/ (npm run artefato)
```

## Personalização (placeholders)

O pedido original veio com `[SUA COR]` e `[SEU @]` sem preencher. Depois a usuária definiu a cor (**tons de azul marinho**) e informou o perfil (@heloisarodrigues.adv). Tudo fica **centralizado em um único arquivo**, `src/config/site.ts`:

- `handle: "@heloisarodrigues.adv"` → aparece no topo da barra lateral (e a inicial vira o avatar).
- `displayName: "Heloisa Rodrigues"`.
- `accent: "#5b9bff"` (azul claro) → cor de destaque. Contraste 6,6:1 sobre o fundo e 6:1 sobre os cartões. (Até a troca para marinho era um rosa provisório, `#ff4f8b`.)
- `accentForeground: "#0a1530"` (marinho quase preto) → texto sobre a cor de destaque (6,5:1). Para cores claras/vibrantes use quase-preto; para cores escuras use branco. Mantenha contraste ≥ 4.5:1.

Trocar só esse arquivo muda o painel inteiro: o layout raiz injeta `--brand` e `--brand-foreground` como variáveis CSS no `<html>`, e todo o resto deriva delas.

## Decisões de design

1. **Só modo escuro, sem alternador.** Foi o pedido; `<html class="dark">` fixo e `color-scheme: dark`. Os tokens estão direto em `:root` (não há tema claro para manter). Paleta base: **azul marinho** (matiz 262 em `oklch`), pedido da usuária. As superfícies sobem de claridade em degraus: barra lateral `0.18` → fundo `0.2` → cartão `0.24` → popover `0.27` → campos/abas (`--muted`, `--secondary`, `--accent`) `0.31`. Texto em branco levemente azulado (`0.97 0.01 255`, 16,7:1 sobre o fundo) e texto secundário em `0.76 0.035 255` (≥ 7:1 sobre o cartão); bordas e campos usam azul claro translúcido em vez de branco. **Por que o destaque não é marinho:** marinho sobre fundo marinho some (contraste < 2:1); o destaque é um azul claro da mesma família, que se lê sobre todas as superfícies. Verde, vermelho e amarelo de status continuam os mesmos e passam de 4,5:1 sobre o marinho.
2. **Uma cor de destaque, derivada por `color-mix`.** Tokens em `globals.css`:
   - `--brand` / `bg-brand`, `text-brand` — a cor pura (item ativo, botões primários, linha do gráfico, foco).
   - `--brand-soft` / `bg-brand-soft` — 14% da cor, para fundos de destaque.
   - `--brand-border` / `border-brand-border` — 40%, para bordas de destaque.
   - `--primary` e `--ring` apontam para `--brand`, então todo componente shadcn já usa a cor.
   - Use esses tokens; **não** escreva hex da marca em componentes.
3. **Cores de status reservadas:** `--success` (verde) e `--destructive` (vermelho) só para estado (subiu/caiu, publicado/erro), sempre com ícone + texto, nunca só cor. `--warning` é usado no selo "Dados de exemplo".
4. **Barra lateral própria em vez do bloco `sidebar` do shadcn.** O bloco oficial é grande (provider, cookies, atalhos) para cinco links. A nossa (`components/layout/sidebar.tsx`) tem: perfil com o @ no topo, navegação com item ativo marcado por barra na cor da marca + `aria-current`, e no celular vira um `Sheet` aberto por um botão no topo.
5. **Gráficos** (página de Métricas), seguindo boas práticas de dataviz:
   - Uma métrica por vez (abas Views / Salvamentos / Novos seguidores) — **nunca dois eixos Y**.
   - "Esta semana" na cor da marca (linha 2px + área suave); "semana anterior" em cinza-azulado tracejado. A diferença não depende só da cor (tracejado) e há legenda visível.
   - Grade e eixos discretos, números em pt-BR compacto ("120 mil"), tooltip com os dois valores e as datas.
   - Os indicadores do topo são cartões de número (não gráficos), com variação % e ícone de seta.
   - Calendário: as etapas do funil (ideia → publicado) usam uma **rampa de uma só cor** (a da marca, de 12% a 100%), porque são ordenadas; o nome da etapa sempre aparece junto.
   - Tendências: potencial de gancho em medidor de 5 segmentos + "4/5 · Alto" em texto.
6. **Plataformas por sigla (IG, TT, YT, IN, TH), sem logos.** O lucide-react 1.x removeu ícones de marcas, e siglas mantêm o visual neutro. Metadados e limites de legenda em `lib/plataformas.ts`.
7. **Idioma e formatos:** interface 100% em pt-BR, `lang="pt-BR"`, `Intl` com locale `pt-BR`. Nomes de variáveis, tipos e arquivos de domínio também em português (`Sugestao`, `EntradaCalendario`, `getMetricas`) para casar com a linguagem do negócio; código de infraestrutura (componentes shadcn, `cn`) fica em inglês, como vem da origem.

## Decisões de arquitetura e dados

1. **Dados em JSON local (`src/data/*.json`) + tipos em `src/lib/types.ts`.** Ainda não há integrações nem banco. JSON é fácil de editar à mão, por comandos do Claude Code (como o `/roteiro`) e por scripts de coleta futuros. Os JSON são importados estaticamente: em `npm run dev` a página atualiza ao salvar; em produção é preciso rebuild.
2. **Páginas leem dados só por `src/lib/data.ts`.** Para trocar JSON por API/banco, mude os getters e mantenha as assinaturas; as páginas não mudam.
3. **Páginas são Server Components; a interatividade fica em client components** dentro de `components/<página>/` (filtros, busca, formulários, gráfico).
4. **O que a usuária cria pela interface fica no `localStorage`** (hook `usePersistedState`, com `useSyncExternalStore`):
   - `painel:posts-extras` — posts agendados pelo Agendador.
   - `painel:calendario-extras` — sugestões que você mandou para o calendário. O hook `useCalendario` junta essas entradas com as do JSON; Calendário e Agendador usam o hook, então a sugestão aparece nos dois.
   - Só os **acréscimos** vão para o `localStorage`; os dados-base continuam vindo do JSON. Assim um cache velho no navegador nunca esconde o que o `/roteiro` ou uma coleta escreveu.
5. **Nada de `new Date()` na renderização.** O Next 16 recusa valores instáveis no prerender. Por isso: o mês inicial do calendário vem dos dados (próximo conteúdo não publicado); "hoje" só é calculado no navegador (`useSyncExternalStore` com snapshot `null` no servidor); o horário padrão do agendador é calculado no clique.
6. **shadcn/ui escrito à mão.** A CLI do shadcn precisa de `ui.shadcn.com`, que estava bloqueado na rede do ambiente em que o projeto foi criado. Os arquivos de `src/components/ui/` reproduzem o código-fonte oficial (estilo new-york, Radix) e o `components.json` está configurado, então `npx shadcn@latest add <componente>` funciona normalmente onde houver acesso. Componentes atuais: badge, button, card, dialog, input, label, progress, select, separator, sheet, switch, table, tabs, textarea. (`badge` tem uma variante extra, `brand`.)

## Versão publicada no app do Claude

O painel também roda como **artefato** no app do Claude (claude.ai), para ver e usar sem rodar `npm run dev`. Artefato publicado: "Painel de Conteúdo" (privado da dona da conta até ela compartilhar).

Como funciona, e por quê:

1. **Página única com navegação por `#nome`.** No app, cada artefato é um documento só, numa moldura isolada, e só um `#nome` simples passa pela URL (não caminhos como `/metricas`). Por isso a rota `/artefato` renderiza as cinco páginas (reaproveitando os mesmos `page.tsx`) dentro de `PainelUnico`, que mostra a página do `#nome` atual (`#sugestoes`, `#metricas`, `#agendador`, `#calendario`, `#tendencias`; sem hash = Sugestões). A barra lateral tem `modo="hash"` nessa versão: links `<a href="#…">` em vez de `next/link`.
2. **Exportação estática só para o artefato.** `EXPORTAR_ARTEFATO=1` liga no `next.config.ts`: `output: "export"`, `assetPrefix: "."` (caminhos relativos `./_next/…`) e desliga `cacheComponents`/`partialPrefetching`, que o Next 16 ainda não aceita com export. Sem a variável, o app normal não muda.
3. **`_next/` vira `assets/`.** O servidor de artefatos reserva nomes que começam com `_`. O `scripts/artefato.mjs` copia só `chunks/` e `media/` para `artefato-dist/assets/static/`, reescreve `./_next/` → `./assets/` no HTML, JS e CSS, e falha se sobrar algum nome com `_`. Os manifestos do Pages Router (`_buildManifest` etc.) não são carregados pelo App Router e ficam de fora.
4. **Limites na moldura do app:** o que se salva pela tela continua no `localStorage` (só naquele navegador, pode não existir; o código já trata); copiar para a área de transferência pode ser recusado (o botão trata o erro); links externos abrem fora do painel.

Para atualizar o artefato depois de mudar o painel: `npm run artefato` e publicar de novo **todos** os arquivos de `artefato-dist/` no mesmo artefato (os nomes dos chunks mudam a cada build; use o modo que substitui os arquivos antigos). `artefato-dist/` está no `.gitignore`.

## Regras de negócio

- **Bombou** (`lib/metricas.ts`): um Reel bombou quando teve **≥ 2×** (`FATOR_BOMBOU`) a média de views por Reel das 4 semanas anteriores (`mediaViewsPorReel4Semanas` em `metricas.json`).
- **Semana** (Métricas): `metricas.json.dias` tem 14 dias em ordem: os 7 primeiros são a semana anterior, os 7 últimos a semana atual (segunda a domingo).
- **Potencial de gancho** (Tendências): nota de 1 a 5, com `motivo` e `ganchoSugerido`. A lista ordena por potencial e depois por data.
- **Legenda gerada sozinha** (`lib/legenda.ts`): gerador **local e determinístico**, sem IA, sem custo: gancho → corpo pelo ângulo → CTA pelo tom (direto/divertido/educativo) → hashtags por palavra-chave. Ao puxar um conteúdo do calendário, a legenda é gerada automaticamente. `adaptarLegenda()` respeita o limite de caracteres e de hashtags de cada plataforma (YouTube Shorts usa só a 1ª linha).
- **Um clique, várias plataformas:** o Agendador cria **um** post com a lista de plataformas marcadas.

## Sugestões de conteúdo (pesquisa real)

- **Dados reais, não de exemplo.** `src/data/sugestoes.json` vem de pesquisa na web (rodada atual: 05/12/2026, notícias de 18/10 a 05/12, já no nicho de IA para advogados e iniciantes). Regra: cada pauta confirmada em fonte oficial (CNJ, tribunais, OAB) ou veículo grande (ConJur, Migalhas, Tecnoblog…); o que só aparecia em blog foi descartado. Pelo menos 3 pautas são de utilidade prática (checklist, passo a passo) e pelo menos 2 são da série de legal engineering; nada que repita o básico já publicado.
- **Cada sugestão traz `cuidados`:** o que não afirmar no vídeo (não confirmado, decisão provisória, quem de fato foi multado, número de processo só citado em blog). Aparece em destaque amarelo antes das fontes, para a checagem acontecer antes de gravar.
- **Valores pessoais ficam em branco** (`R$ ___`): o roteiro nunca inventa resultado da criadora.
- **Datas sugeridas** evitam dias já ocupados no calendário e põem primeiro as pautas que envelhecem rápido (`porQueAgora` diz até quando valem).
- **Tela mestre-detalhe:** lista por data à esquerda e o roteiro completo à direita (no celular, empilhado e com rolagem automática até o detalhe). Ações: adicionar ao calendário (vira entrada `origem: "sugestões"`, `status: "roteirizado"`, com o roteiro em texto), copiar roteiro, copiar legenda.
- **Atualizar:** rode `/sugestoes` no Claude Code (`.claude/commands/sugestoes.md`), que repete a pesquisa com as mesmas regras e regrava o JSON.
- **Rotina semanal (agendada em 05/12/2026, a pedido):** tarefa agendada "Pautas semanais do painel", toda **segunda às 6h34 (horário de Brasília)**. Abre uma sessão nova que segue o `/sugestoes`, evita repetir pautas das rodadas anteriores (pelo histórico do git), atualiza Tendências, roda tsc/lint/build, gera e republica o artefato e faz commit/push neste branch. A tarefa foi criada sem conectores: se a sessão agendada não tiver as ferramentas de artefato, a pesquisa e o commit acontecem, mas a republicação fica para ser feita à mão (ou recrie a tarefa pela tela de rotinas do claude.ai com o conector de artefatos).

## O comando `/roteiro`

Fica em `.claude/commands/roteiro.md`. Ele lê o calendário, as tendências e as métricas, escreve roteiros e **acrescenta** entradas em `src/data/calendario.json` com `origem: "/roteiro"` e `status: "roteirizado"`. O calendário mostra quantas entradas vieram do `/roteiro` e marca cada uma com um selo.

Ao editar qualquer JSON, siga `src/lib/types.ts` e rode `npx tsc --noEmit`.

## Dados de exemplo e integrações futuras

**Sugestões e Tendências são pesquisa real** (Tendências: notícias com link direto, data confirmada e fonte listada; atualizadas junto com o `/sugestoes`). **Métricas, Calendário e Agendador usam dados de exemplo** (números fictícios, temas já no nicho jurídico), e a barra lateral mostra um selo "Dados de exemplo" dizendo isso. Remova o selo (`Rodape` em `sidebar.tsx`) quando esses dados forem reais.

Integrações pendentes, e onde cada uma entra:

| Recurso | Ponto de troca |
|---|---|
| Métricas reais do Instagram | **Caminho sugerido:** conectar o Metricool ou o Windsor.ai como conector no claude.ai; um comando do Claude Code lê os números por ele e grava `metricas.json` (mesmo esquema do `/roteiro`). **Alternativa:** API oficial do Instagram (conta profissional + app de desenvolvedor da Meta) com o token só no servidor (`.env.local`), e `getMetricas()` buscando da API. Ler o perfil direto do instagram.com não funciona: o site exige login e bloqueia leitura automática |
| Legenda com IA (ex.: API do Claude) | trocar `gerarLegenda` por chamada a uma rota `/api/...`, **mantendo a assinatura**; a chave da API fica só no servidor (`.env.local`, nunca no client) |
| Publicação real nas plataformas | `agendar()` em `components/agendador/agendador.tsx` → rota que chama as APIs de cada rede |
| Tendências automáticas | hoje o `/sugestoes` regrava `tendencias.json`; para rotina, agendar o comando ou uma tarefa que leia os feeds das fontes e grave o JSON |
| Persistência entre dispositivos | trocar `usePersistedState` e os JSON por um banco |

## Convenções para quem for editar

- Nova página: crie `src/app/(painel)/<rota>/page.tsx` (com `export const metadata = { title }`), use `<PageHeader>`, adicione o item em `src/config/nav.ts` **e** a página no objeto `paginas` de `src/app/artefato/page.tsx` (a chave é o #nome, igual à rota sem a barra).
- Novo dado: tipo em `lib/types.ts` → JSON em `src/data/` → getter em `lib/data.ts`.
- Regra de negócio vai em `lib/` como função pura, não dentro do componente.
- Cores só por tokens (`bg-brand-soft`, `text-muted-foreground`…); números com `formatCompact`/`formatNumber`; datas com `formatDate` (datas nos dados são sempre ISO `AAAA-MM-DD`).
- Ícone de status ou de variação sempre acompanhado de texto.
