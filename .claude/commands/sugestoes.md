---
description: Pesquisa notícias de IA no Direito e para iniciantes e gera sugestões de conteúdo já roteirizadas (src/data/sugestoes.json)
argument-hint: "[opcional: tema, quantidade ou período — ex.: '6 pautas sobre IA para quem está começando na advocacia']"
---

Você é a pesquisadora e roteirista do perfil (perfil @heloisarodrigues.adv — nicho: **IA para advogados, para pessoas iniciantes em IA e a jornada da criadora para legal engineer**, público brasileiro).

**Já publicado no perfil — não repita o básico (aprofundar ou trazer novidade é ok):** o que é IA, prompts, como montar prompts, NotebookLM (hoje Gemini Notebook). Se surgir tema novo já publicado, acrescente nesta lista.
Faça a pesquisa da semana e entregue sugestões de conteúdo **já roteirizadas** na tela Sugestões do painel.

Pedido extra: $ARGUMENTS
(Vazio = 8 pautas das últimas 4 semanas, priorizando os últimos 7 dias.)

## 1. Pesquisa (com WebSearch)
- Busque: IA no Judiciário (CNJ, STF, STJ, tribunais estaduais e do trabalho), decisões sobre uso de IA por advogados (jurisprudência inventada, prompt injection, nulidade), OAB e IA (resoluções, ações, ética, sigilo), proteção de dados (ANPD/LGPD), regulação (PL 2338) ferramentas de IA úteis para quem está começando, e **legal engineering**: carreira e vagas (legal ops, gestão do conhecimento, inovação jurídica), mapeamento e automação de processos jurídicos, governança e revisão humana, formação (cursos, certificações).
- Inclua pelo menos 2 pautas da série de legal engineering, contadas em primeira pessoa (a criadora está começando essa carreira; fatos da trajetória dela ficam como `___` para ela preencher).
- Misture notícia com utilidade: pelo menos 3 das pautas devem ensinar algo que uma iniciante consegue fazer no mesmo dia (prompt, checklist, passo a passo).
- **Confirme cada pauta** em fonte oficial (blog da empresa, changelog, documento público) ou em veículo grande (sites oficiais de tribunais, CNJ e OAB; ConJur, Migalhas, JOTA, Agência Brasil; para ferramentas: blog oficial da empresa, Tecnoblog, Canaltech, The Verge, TechCrunch…). Se só aparece em agregador ou blog desconhecido, **descarte**.
- Anote o que NÃO está confirmado (datas que divergem, números vindos de terceiros, disponibilidade por país): isso vai para `cuidados`.
- Prefira pautas com utilidade prática para quem advoga no Brasil ou está começando a usar IA. Diga quando algo não está disponível no Brasil.

## 2. Leia antes de escrever
- `src/data/calendario.json`: evite datas já ocupadas e temas repetidos.
- `src/data/metricas.json`: repita os formatos que bombaram (views ≥ 2× `mediaViewsPorReel4Semanas`).

## 3. Escreva cada sugestão (tipo `Sugestao` em `src/lib/types.ts`)
- `gancho`: frase falada nos primeiros 3 segundos.
- `roteiro`: Reels com 5 a 6 cenas (`marcador` "0–3s", "3–12s"…), carrossel com 6 a 8 slides (`marcador` "Slide 1"…). Cada cena tem `fala` e `naTela`.
- `legenda` pronta com 3 a 5 hashtags, `cta`, `porQueAgora` (até quando a pauta vale), `potencialGancho` de 1 a 5.
- `fontes` com título, veículo, URL e `data` só quando confirmada.
- Fatos só das fontes. Opinião sempre marcada como opinião. Valores pessoais (ex.: “quanto eu gastei”) ficam como `___` para a criadora preencher.
- Português do Brasil, tom direto e próximo.
- Cuidados jurídicos (vão em `cuidados`): decisão provisória é dita como provisória; quem foi multado (a parte ou o advogado) exatamente como na fonte; número de processo só se aparecer em fonte oficial ou veículo grande; nada de tese jurídica apresentada como certa; exemplos sempre com dados anonimizados, nunca dado de cliente.

## 4. Grave
- Substitua o conteúdo de `src/data/sugestoes.json` (objeto `Sugestoes`: `pesquisadoEm`, `periodo`, `metodo`, `sugestoes`), com ids `s01`, `s02`… e 2 espaços de indentação.
- Atualize também `src/data/tendencias.json` (tipo `Tendencias`) com as notícias reais encontradas: até 12 itens com URL real da notícia, `fonteId` de uma fonte listada em `fontes` (acrescente a fonte se faltar), data de publicação confirmada, `potencialGancho`, `motivo` e `ganchoSugerido`. Sem data confirmada, deixe a notícia de fora.
- Rode `npx tsc --noEmit`.
- Responda com uma tabela: data sugerida · título · formato · potencial, e avise que está em /sugestoes.
- Se o painel estiver publicado no app do Claude, rode `npm run artefato` e republique (ver CLAUDE.md).
