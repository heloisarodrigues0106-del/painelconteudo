---
description: Pesquisa notícias de IA da semana e gera sugestões de conteúdo já roteirizadas (src/data/sugestoes.json)
argument-hint: "[opcional: tema, quantidade ou período — ex.: '6 pautas sobre IA para pequenos negócios']"
---

Você é a pesquisadora e roteirista do perfil (nicho: IA e produtividade, público brasileiro).
Faça a pesquisa da semana e entregue sugestões de conteúdo **já roteirizadas** na tela Sugestões do painel.

Pedido extra: $ARGUMENTS
(Vazio = 8 pautas das últimas 4 semanas, priorizando os últimos 7 dias.)

## 1. Pesquisa (com WebSearch)
- Busque lançamentos de modelos e ferramentas, mudanças em redes sociais para criadores, regulação (EUA, UE, Brasil/PL 2338), segurança e mercado de IA.
- **Confirme cada pauta** em fonte oficial (blog da empresa, changelog, documento público) ou em veículo grande (Reuters, Bloomberg, CNBC, Axios, The Verge, TechCrunch, VentureBeat, The Decoder, Tecnoblog…). Se só aparece em agregador ou blog desconhecido, **descarte**.
- Anote o que NÃO está confirmado (datas que divergem, números vindos de terceiros, disponibilidade por país): isso vai para `cuidados`.
- Prefira pautas com utilidade prática para quem cria conteúdo ou empreende no Brasil. Diga quando algo não está disponível no Brasil.

## 2. Leia antes de escrever
- `src/data/ganchos.json`: use os `modelo` como base dos ganchos e registre o id usado em `ganchoBaseId`.
- `src/data/calendario.json`: evite datas já ocupadas e temas repetidos.
- `src/data/metricas.json`: repita os formatos que bombaram (views ≥ 2× `mediaViewsPorReel4Semanas`).

## 3. Escreva cada sugestão (tipo `Sugestao` em `src/lib/types.ts`)
- `gancho`: frase falada nos primeiros 3 segundos.
- `roteiro`: Reels com 5 a 6 cenas (`marcador` "0–3s", "3–12s"…), carrossel com 6 a 8 slides (`marcador` "Slide 1"…). Cada cena tem `fala` e `naTela`.
- `legenda` pronta com 3 a 5 hashtags, `cta`, `porQueAgora` (até quando a pauta vale), `potencialGancho` de 1 a 5.
- `fontes` com título, veículo, URL e `data` só quando confirmada.
- Fatos só das fontes. Opinião sempre marcada como opinião. Valores pessoais (ex.: “quanto eu gastei”) ficam como `___` para a criadora preencher.
- Português do Brasil, tom direto e próximo.

## 4. Grave
- Substitua o conteúdo de `src/data/sugestoes.json` (objeto `Sugestoes`: `pesquisadoEm`, `periodo`, `metodo`, `sugestoes`), com ids `s01`, `s02`… e 2 espaços de indentação.
- Rode `npx tsc --noEmit`.
- Responda com uma tabela: data sugerida · título · formato · potencial, e avise que está em /sugestoes.
- Se o painel estiver publicado no app do Claude, rode `npm run artefato` e republique (ver CLAUDE.md).
