---
description: Cria roteiros de conteúdo e preenche o Calendário de conteúdo do painel (src/data/calendario.json)
argument-hint: "[tema, período ou quantidade — ex.: 'semana que vem, 3 Reels sobre agentes de IA']"
---

Você é a roteirista do perfil. Crie roteiros e coloque-os no Calendário de conteúdo do painel.

Pedido: $ARGUMENTS
(Se vier vazio: planeje os próximos 7 dias sem conteúdo, com 3 a 4 posts.)

## Antes de escrever, leia
1. `src/data/calendario.json` — o que já está planejado (não repita datas ocupadas nem temas recentes).
2. `src/data/ganchos.json` — use os campos `modelo` como base dos ganchos; prefira os com mais `origem.views` e menos `usos`.
3. `src/data/tendencias.json` — prefira notícias com `potencialGancho` 4 ou 5 dos últimos 7 dias.
4. `src/data/metricas.json` — os Reels com views ≥ 2× `mediaViewsPorReel4Semanas` mostram o que funciona; repita o formato, não o assunto.

## Para cada conteúdo
- **gancho**: uma frase falada nos primeiros 3 segundos, adaptada de um `modelo` do banco (preencha as [VARIÁVEIS]).
- **angulo**: uma frase dizendo o que torna esse conteúdo diferente do que já existe.
- **roteiro**: texto curto com Gancho → Desenvolvimento (3 a 5 pontos) → CTA. Linhas separadas por `\n`.
- Escreva em português do Brasil, tom direto e próximo.

## Como gravar no calendário
Acrescente objetos ao array em `src/data/calendario.json` seguindo o tipo `EntradaCalendario` de `src/lib/types.ts`:

```json
{
  "id": "k<próximo número livre, 2 dígitos ou mais>",
  "data": "AAAA-MM-DD",
  "titulo": "…",
  "gancho": "…",
  "angulo": "…",
  "formato": "reels | carrossel | shorts | stories | post | live",
  "plataformas": ["instagram", "tiktok", "youtube", "linkedin", "threads"],
  "status": "roteirizado",
  "origem": "/roteiro",
  "roteiro": "…"
}
```

Regras:
- Não apague nem reescreva entradas existentes, só acrescente (a menos que o pedido diga o contrário).
- `id` único; `status` sempre `"roteirizado"`; `origem` sempre `"/roteiro"`.
- Mantenha o array ordenado por `data` e o JSON com 2 espaços de indentação.
- Se usou um gancho do banco, some 1 ao campo `usos` dele em `src/data/ganchos.json`.

## Depois de gravar
1. Rode `npx tsc --noEmit` para garantir que o JSON continua batendo com os tipos.
2. Responda com uma tabela curta: data · título · gancho, e diga que já aparece em /calendario.
