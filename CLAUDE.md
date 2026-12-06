# Painel de conteúdo: @heloisarodrigues.adv

Painel do negócio de criadora de conteúdo da Heloisa Rodrigues.

**Nicho:** IA para advogados, para pessoas iniciantes em IA e a jornada dela para legal engineer. Ela é advogada e está começando essa carreira, o que vira uma série em primeira pessoa (carreira, vagas, mapeamento de processos, automação, governança).

**Já publicado, não repetir o básico:** o que é IA, prompts, como montar prompts, NotebookLM. A lista também está em `.claude/commands/sugestoes.md`.

## Páginas

| Rota | O que faz |
|---|---|
| `/sugestoes` | Pautas **pesquisadas de verdade** (fontes conferidas). Cada uma traz gancho, roteiro cena a cena, legenda, cuidados e fontes; um botão a manda para o calendário. É a página inicial (`/` e o login levam para ela) |
| `/metricas` | Instagram real (Graph API): views, salvamentos, novos seguidores e directs em 7/30/90 dias; Reels que bombaram |
| `/agendador` | Fila de posts, legenda pela Claude API, publicação de Reels no Instagram |
| `/calendario` | Grade mensal e lista, preenchida pelo `/roteiro` e pelo botão das Sugestões |
| `/tendencias` | Notícias **conferidas** de IA no Direito (pesquisa) + **radar** de 12 feeds RSS |
| `/login` | Senha do painel |

**Removidas a pedido:** Banco de ganchos (`/ganchos`, que também quebrava o build com um `"use server"` exportando objeto) e Concorrentes. O campo `gancho` (a frase de abertura) continua em sugestões e no calendário. Para recuperar, ver o histórico do git.

## Comandos

```bash
npm i && npm run dev   # http://localhost:3000 (sem APP_PASSWORD, local não pede senha)
npm run build          # build de produção (também checa tipos); rode antes de cada push
npx tsc --noEmit       # só tipos; rode depois de editar os JSON de pesquisa/
```

- `/sugestoes` (Claude Code) refaz a pesquisa e regrava `pesquisa/sugestoes.json` e `pesquisa/tendencias.json`.
- `/roteiro` escreve roteiros no calendário.

## Stack

| Tecnologia | Versão | Para quê |
|---|---|---|
| Next.js (App Router, Server Components + Server Actions) | 15.5 | Framework |
| React | 19 | UI |
| TypeScript | 5 (`strict`) | Tipos |
| Tailwind CSS | 3.4 | Estilo; tokens em `app/globals.css`, cores e fontes em `tailwind.config.ts` |
| Componentes no estilo shadcn/ui | — | `components/ui/{card,badge,button}.tsx`, versões enxutas escritas à mão; `components.json` configurado |
| lucide-react | 0.468 | Ícones |
| clsx + tailwind-merge | — | `cn()` |

## Estrutura

```
app/
  layout.tsx, globals.css   # fontes, tokens, sidebar + menu inferior no celular
  sugestoes/page.tsx        # lê pesquisa/sugestoes.json e o calendário
  sugestoes/actions.ts      # server action: adicionar ao calendário
  metricas/ agendador/ calendario/ tendencias/ login/
  api/calendario/route.ts   # GET/POST com x-key = ROTEIRO_KEY (para o /roteiro e o /sugestoes)
  api/publicar/route.ts     # GET ?key=CRON_SECRET, publica os itens vencidos (cron externo)
  manifest.ts, icon.png, apple-icon.png   # PWA
components/
  sidebar.tsx               # Sidebar, MobileHeader, BottomNav
  sugestoes.tsx             # tela mestre-detalhe (client)
  potencial.tsx             # medidor de potencial de gancho 1–5
  metric-card.tsx, ui/
lib/
  store.ts                  # ★ read/write por chave: Supabase na Vercel, data/*.json local
  sugestoes.ts, tendencias.ts   # tipos + leitura dos JSON de pesquisa/
  calendario.ts, agenda.ts, metricas.ts, instagram.ts, feeds.ts, claude.ts, utils.ts
pesquisa/                   # ★ pesquisa real, versionada e publicada junto com o código
  sugestoes.json, tendencias.json
middleware.ts               # login
supabase.sql, .env.example
.claude/commands/           # /sugestoes e /roteiro
```

## Duas origens de dados

1. **`pesquisa/*.json`, no git.** É conteúdo editorial: muda pelo `/sugestoes`, vai no commit e sai no deploy. É importado estaticamente, então mudar exige rebuild, que a Vercel faz a cada push.
2. **`lib/store.ts`, em tempo de execução.** Guarda o que a tela e as APIs gravam: calendário, agenda, cache de métricas.
   - Na Vercel (com `SUPABASE_URL`), usa a tabela `kv` do Supabase. Rode `supabase.sql` uma vez; o acesso é só pela chave service_role, no servidor.
   - Local, usa `data/*.json`. A pasta está no `.gitignore`.
   - Por que Supabase: o disco da Vercel é somente leitura.
   - Uma falha de leitura no Supabase lança erro em vez de devolver vazio, para não sobrescrever dados.

## Decisões de design

- **Design system Helo Rodrigues** (linho, vinho, rosé; **proíbe azul e roxo**). Substituiu o azul-marinho da primeira versão. Versão escura dos tokens:
  - `surface` #1e1416: fundo;
  - `surface-warm` #2a1a1d: cards;
  - `ink`: títulos;
  - `wine` #7a2a39: destaque, botões, item ativo;
  - `rose`: números, linhas, foco, alertas;
  - `accent-serif`: a linha serifada.
  - `border` e `muted` são derivados. Tokens em `app/globals.css`.
- **Modo escuro fixo** (`class="dark"`).
- **Fontes:**
  - Inter Tight 800 nos títulos;
  - Instrument Serif nos números, nos ganchos e na linha itálica;
  - Nunito no texto.
- **Minúsculas:** títulos e menu ficam em minúsculas por CSS (regra de voz do design system). Exceção: o título de cada pauta em Sugestões usa `normal-case`, para não virar "cnj" ou "ia".
- **Cards:** cards grandes com `rounded-[24px]`; os de Reels em Métricas têm inclinação de 1° alternada.
- **Celular/PWA:** a barra lateral vira menu inferior com ícones e o @ vai para um cabeçalho. O calendário mostra pontos nas células. É possível adicionar o painel à tela inicial.
- **Potencial de gancho:** medidor de 5 segmentos em rosé + "4/5 · alto" em texto, para não depender só da cor.
- **Cuidados:** os cuidados de cada pauta aparecem em caixa rosé com ícone de alerta (não há amarelo no design system), antes das fontes, para a checagem acontecer antes de gravar.

## Sugestões de conteúdo (pesquisa real)

- **Rodada atual:** 05/12/2026, com notícias de 18/10 a 05/12. São 8 pautas.
- **Fontes:** cada pauta é confirmada em fonte oficial (CNJ, tribunais, OAB) ou em veículo grande (ConJur, Migalhas…); o que só aparecia em blog foi descartado.
- **Mistura obrigatória:** pelo menos 3 pautas de utilidade prática e pelo menos 2 da série de legal engineering. Nada que repita o básico já publicado.
- **`cuidados`:** o que não afirmar no vídeo. Por exemplo: decisão provisória, quem de fato foi multado, número de processo citado só em blog.
- **Valores pessoais** ficam em branco (`___`): o roteiro nunca inventa resultado da criadora.
- **Datas sugeridas:** evitam dias ocupados, e as pautas que envelhecem rápido vêm primeiro (`porQueAgora` diz até quando valem).
- **Tela:** lista por data à esquerda, roteiro completo à direita; no celular fica empilhado, com rolagem até o detalhe. Filtros: todas, reels, carrossel.
- **Ações da tela:**
  - **Adicionar ao calendário:** server action que chama o mesmo `salvarItens` do `/roteiro`, com `origem: "sugestões"` e o roteiro em texto. É upsert por data + título, então clicar de novo não duplica. O calendário mostra o selo "sugestões" e um "ver roteiro".
  - Copiar roteiro e copiar legenda.

## Tendências

- **Conferidas** (`pesquisa/tendencias.json`): até 12 notícias, cada uma com link direto, data confirmada, potencial 1–5, motivo e gancho sugerido. Ordenadas por potencial e depois por data. Atualizadas pelo `/sugestoes`.
- **No radar** (`lib/feeds.ts`): 12 feeds RSS com cache de 1h. O "gancho" ali é só uma contagem de palavras-chave, sem conferência, e a página diz isso. As URLs dos feeds não foram testadas uma a uma: ajuste as que falharem.

## Métricas

`lib/metricas.ts` e `components/metric-card.tsx`. Nada disso foi testado com a API real do Instagram, só com respostas simuladas.

- **Cards:** 4 cards (views, salvamentos, novos seguidores, directs) com minigráfico SVG e janela de 7/30/90 dias. O gráfico termina em ontem.
- **Variação vs. período anterior:** só aparece quando o período anterior está completo.
- **Views e salvamentos:**
  - 1 chamada por dia;
  - o primeiro acesso busca ~91 dias e é lento;
  - depois fica no cache `metricas` do store, renovado no máximo a cada 1h.
- **Novos seguidores:** `follower_count`, que a API só guarda por 30 dias.
- **Directs:** contados em `/{IG_PAGE_ID}/conversations`. É aproximação e exige `instagram_manage_messages`.
- **Bombou:** Reel dos últimos 30 dias com views > 2× a mediana desses 30 dias.
- **"O que fez estourar":**
  - com `ANTHROPIC_API_KEY`, a Claude API escreve uma hipótese;
  - sem a chave, usa o sinal que mais se destaca;
  - a página avisa que é leitura automática.

## Agendador

- **Fila e legenda:** guarda a fila no store. A legenda é gerada pela Claude API, com a chave opcional.
- **Só Instagram é publicado:** Reels, via Content Publishing API.
  - Exige o link público do .mp4 e `instagram_content_publish`.
  - "Publicar agora" funciona por item.
  - `GET /api/publicar?key=CRON_SECRET` publica os itens vencidos. Precisa de um cron externo, ex.: cron-job.org a cada 15 min, porque o cron da Vercel Hobby roda 1×/dia.
- **Outras redes:** TikTok, Shorts e LinkedIn só ficam na fila.

## Calendário

- **Itens:** `{data, titulo, gancho, angulo, pilar?, origem?, roteiro?}`, em `lib/calendario.ts`.
- **Gravação:** upsert por data + título. Quem grava: o botão das Sugestões, o `/roteiro` via `POST /api/calendario` (header `x-key: ROTEIRO_KEY`) e, local, direto em `data/calendario.json`.
- **Leitura pelos comandos:** `GET /api/calendario` com a mesma chave devolve a lista, para os comandos não repetirem datas.
- **Grade:** começa no domingo e destaca "hoje" no fuso America/Sao_Paulo. A navegação usa `?mes=AAAA-MM`.

## Acesso, deploy e variáveis

- **Login:** `middleware.ts` manda para `/login` quem não tem o cookie `sessao` (hash de `APP_PASSWORD:AUTH_SECRET`, 30 dias, httpOnly).
  - Em produção, sem essas duas variáveis, tudo responde 503.
  - Não há limite de tentativas: use senha longa.
  - `/api/publicar` e `/api/calendario` ficam fora do login e usam chave própria.
- **Deploy:** Vercel ligada ao GitHub (`heloisarodrigues0106-del/painelconteudo`).
  - O branch padrão do repositório é `claude/laughing-hopper-4g1a03`, que é o de produção.
  - Cada push nele publica sozinho. Pushes em outros branches viram preview.
  - Nenhuma chave passa pelo Claude: a dona cadastra as variáveis no painel da Vercel.
- **Variáveis** (lista em `.env.example`):
  - `APP_PASSWORD`, `AUTH_SECRET`: obrigatórias.
  - `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`: obrigatórias para gravar na Vercel.
  - `IG_ACCESS_TOKEN`, `IG_USER_ID`, `IG_PAGE_ID`: Instagram, Graph API v25.0; a conta precisa ser profissional e ligada a uma Página do Facebook.
  - `ROTEIRO_KEY`, `CRON_SECRET`.
  - `ANTHROPIC_API_KEY`: opcional.
- **Chaves faltando:** as páginas mostram o que falta configurar em vez de quebrar.

## Rotina semanal

Tarefa agendada **"Pautas semanais do painel"**, toda **segunda às 6h34 (horário de Brasília)**. Abre uma sessão nova que:

1. segue o `/sugestoes`, sem repetir pautas das rodadas anteriores (pelo histórico do git);
2. atualiza `pesquisa/sugestoes.json` e `pesquisa/tendencias.json`;
3. roda `tsc` e o build;
4. faz commit e push no branch de produção. A Vercel publica.

## Histórico

- **Primeira versão:** Next 16, azul-marinho, dados de exemplo, publicada também como artefato no app do Claude. Foi substituída em 06/12/2026 por esta fusão: a base é o painel enviado pela dona (login, Instagram real, Supabase, design system vinho/rosé), mais as Sugestões e as Tendências conferidas da primeira versão.
- **Artefato:** o artefato antigo ("Painel de Conteúdo") não é mais atualizado. Este painel depende de servidor (login, Supabase, APIs), então roda só na Vercel.

## Convenções

- **Nova página:** `app/<rota>/page.tsx` com título minúsculo em `h1` e a linha serifada; acrescente a rota em `nav` de `components/sidebar.tsx`.
- **Dado salvo pela tela:** `read`/`write` de `lib/store.ts`, nunca `fs` direto.
- **Dado editorial:** JSON em `pesquisa/` + tipo em `lib/`.
- **Cores:** só pelos tokens (`bg-primary`, `text-rose`, `text-muted-foreground`…); nada de azul ou roxo.
- **Datas:** nos dados, sempre ISO `AAAA-MM-DD`.
- **Status e variação:** ícone de status ou de variação sempre com texto ao lado.

## Pendências

- Publicação em TikTok, Shorts e LinkedIn.
- Upload do vídeo (hoje só por link público).
- Transcrição.
- Edição e remoção de itens pela tela.
- Testes.
