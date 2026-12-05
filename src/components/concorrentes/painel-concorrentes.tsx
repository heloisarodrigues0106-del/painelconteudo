"use client";

import { useMemo, useState } from "react";
import { BookmarkPlus, Check, ExternalLink, MessageCircle, TrendingUp } from "lucide-react";

import type { Concorrentes, Gancho } from "@/lib/types";
import { rascunhoDeModelo } from "@/lib/ganchos";
import { cn, formatCompact, formatDate } from "@/lib/utils";
import { usePersistedState } from "@/hooks/use-persisted-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

/** Um Reel é "outlier" quando faz FATOR_OUTLIER× a média do próprio criador. */
const FATOR_OUTLIER = 2;
const SEM_EXTRAS: Gancho[] = [];

export function PainelConcorrentes({ dados }: { dados: Concorrentes }) {
  const [filtro, setFiltro] = useState<string | null>(null);
  const [ordem, setOrdem] = useState<"views" | "outlier">("outlier");
  const [extras, setExtras] = usePersistedState<Gancho[]>("painel:ganchos-extras", SEM_EXTRAS);

  const mediaPorCriador = useMemo(
    () => Object.fromEntries(dados.criadores.map((c) => [c.handle, c.mediaViews])),
    [dados.criadores],
  );

  const reels = useMemo(
    () =>
      dados.reels
        .map((r) => ({ ...r, fator: r.views / (mediaPorCriador[r.criador] || 1) }))
        .filter((r) => !filtro || r.criador === filtro)
        .sort((a, b) => (ordem === "views" ? b.views - a.views : b.fator - a.fator)),
    [dados.reels, mediaPorCriador, filtro, ordem],
  );

  const jaSalvo = (url: string) => extras.some((g) => g.origem.url === url);

  const salvarGancho = (r: (typeof reels)[number]) => {
    const plataforma = r.url.includes("tiktok") ? "tiktok" : r.url.includes("youtube") ? "youtube" : "instagram";
    setExtras((prev) => [
      {
        id: `conc-${r.id}`,
        transcricao: r.gancho,
        modelo: rascunhoDeModelo(r.gancho),
        categoria: "curiosidade",
        origem: { criador: r.criador, plataforma, url: r.url, views: r.views },
        salvoEm: new Date().toISOString().slice(0, 10),
        usos: 0,
        tags: ["concorrentes"],
      },
      ...prev,
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {dados.criadores.map((c) => {
          const ativo = filtro === c.handle;
          const qtd = dados.reels.filter((r) => r.criador === c.handle).length;
          return (
            <button
              key={c.handle}
              type="button"
              aria-pressed={ativo}
              onClick={() => setFiltro(ativo ? null : c.handle)}
              className={cn(
                "bg-card flex items-center gap-3 rounded-xl border p-4 text-left transition-colors cursor-pointer",
                ativo ? "border-brand-border bg-brand-soft" : "hover:bg-accent/40",
              )}
            >
              <span
                aria-hidden
                className="bg-muted flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
              >
                {c.nome.charAt(0)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{c.handle}</span>
                <span className="text-muted-foreground block truncate text-xs">
                  {c.nicho} · {formatCompact(c.seguidores)} seguidores
                </span>
              </span>
              <span className="text-right text-xs">
                <span className="block font-medium tabular-nums">{qtd} Reels</span>
                <span className="text-muted-foreground block">média {formatCompact(c.mediaViews)}</span>
              </span>
            </button>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Melhores Reels da semana{filtro ? ` · ${filtro}` : ""}</CardTitle>
          <CardDescription>
            Fator = views ÷ média do próprio criador. Acima de {FATOR_OUTLIER}× é outlier: o gancho funcionou além da
            audiência dele.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Tabs value={ordem} onValueChange={(v) => setOrdem(v as "views" | "outlier")}>
              <TabsList>
                <TabsTrigger value="outlier">Por fator outlier</TabsTrigger>
                <TabsTrigger value="views">Por views</TabsTrigger>
              </TabsList>
            </Tabs>
            {filtro && (
              <Button variant="ghost" size="sm" onClick={() => setFiltro(null)}>
                Ver todos os criadores
              </Button>
            )}
          </div>

          <ol className="divide-y">
            {reels.map((r, i) => {
              const outlier = r.fator >= FATOR_OUTLIER;
              const salvo = jaSalvo(r.url);
              return (
                <li key={r.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center">
                  <span className="text-muted-foreground w-6 shrink-0 text-sm font-semibold tabular-nums">{i + 1}</span>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <p className="font-medium">{r.gancho}</p>
                    <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                      <span className="text-foreground font-medium">{r.criador}</span>
                      <span>{r.formato}</span>
                      <span>{formatDate(r.publicadoEm)}</span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="size-3" /> {formatCompact(r.comentarios)}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 sm:justify-end">
                    <div className="text-right">
                      <p className="font-semibold tabular-nums">{formatCompact(r.views)}</p>
                      <p className="text-muted-foreground text-xs">views</p>
                    </div>
                    <div className="w-20 text-right">
                      {outlier ? (
                        <Badge variant="brand">
                          <TrendingUp /> {r.fator.toFixed(1).replace(".", ",")}×
                        </Badge>
                      ) : (
                        <span className="text-muted-foreground text-sm tabular-nums">
                          {r.fator.toFixed(1).replace(".", ",")}×
                        </span>
                      )}
                    </div>
                    <Button variant="ghost" size="icon-sm" asChild>
                      <a href={r.url} target="_blank" rel="noreferrer" aria-label="Abrir Reel">
                        <ExternalLink />
                      </a>
                    </Button>
                    <Button variant="outline" size="sm" disabled={salvo} onClick={() => salvarGancho(r)}>
                      {salvo ? <Check className="text-success" /> : <BookmarkPlus />}
                      {salvo ? "No banco" : "Salvar gancho"}
                    </Button>
                  </div>
                </li>
              );
            })}
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
