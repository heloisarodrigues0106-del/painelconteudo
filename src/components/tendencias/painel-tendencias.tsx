"use client";

import { useMemo, useState } from "react";
import { BookmarkPlus, Check, ExternalLink, Lightbulb } from "lucide-react";

import type { Gancho, Noticia, Tendencias } from "@/lib/types";
import { rascunhoDeModelo } from "@/lib/ganchos";
import { cn, formatDate } from "@/lib/utils";
import { usePersistedState } from "@/hooks/use-persisted-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SEM_EXTRAS: Gancho[] = [];
const ROTULO_POTENCIAL: Record<number, string> = { 5: "Altíssimo", 4: "Alto", 3: "Médio", 2: "Baixo", 1: "Muito baixo" };

/** Medidor discreto de 5 segmentos + número + rótulo (nunca só cor). */
function Potencial({ valor }: { valor: Noticia["potencialGancho"] }) {
  return (
    <div className="flex items-center gap-2" aria-label={`Potencial de gancho ${valor} de 5: ${ROTULO_POTENCIAL[valor]}`}>
      <div className="flex gap-0.5" aria-hidden>
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={cn("h-3 w-1.5 rounded-sm", i <= valor ? "bg-brand" : "bg-muted")} />
        ))}
      </div>
      <span className="text-xs font-medium tabular-nums">
        {valor}/5 <span className="text-muted-foreground font-normal">· {ROTULO_POTENCIAL[valor]}</span>
      </span>
    </div>
  );
}

export function PainelTendencias({ dados }: { dados: Tendencias }) {
  const [minimo, setMinimo] = useState("1");
  const [fonte, setFonte] = useState("todas");
  const [extras, setExtras] = usePersistedState<Gancho[]>("painel:ganchos-extras", SEM_EXTRAS);

  const fontes = useMemo(() => Object.fromEntries(dados.fontes.map((f) => [f.id, f])), [dados.fontes]);

  const noticias = useMemo(
    () =>
      dados.noticias
        .filter((n) => n.potencialGancho >= Number(minimo))
        .filter((n) => fonte === "todas" || n.fonteId === fonte)
        .sort((a, b) => b.potencialGancho - a.potencialGancho || b.publicadoEm.localeCompare(a.publicadoEm)),
    [dados.noticias, minimo, fonte],
  );

  const salvo = (id: string) => extras.some((g) => g.id === `tend-${id}`);
  const salvar = (n: Noticia) =>
    setExtras((prev) => [
      {
        id: `tend-${n.id}`,
        transcricao: n.ganchoSugerido,
        modelo: rascunhoDeModelo(n.ganchoSugerido),
        categoria: "medo de perder",
        origem: { criador: fontes[n.fonteId]?.nome ?? n.fonteId, plataforma: "threads", url: n.url, views: 0 },
        salvoEm: new Date().toISOString().slice(0, 10),
        usos: 0,
        tags: ["tendência", ...n.tags],
      },
      ...prev,
    ]);

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_280px]">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <Tabs value={minimo} onValueChange={setMinimo}>
            <TabsList>
              <TabsTrigger value="1">Todas</TabsTrigger>
              <TabsTrigger value="4">Potencial 4+</TabsTrigger>
              <TabsTrigger value="5">Só 5</TabsTrigger>
            </TabsList>
          </Tabs>
          <Select value={fonte} onValueChange={setFonte}>
            <SelectTrigger className="w-56" aria-label="Filtrar por fonte">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todas">Todas as {dados.fontes.length} fontes</SelectItem>
              {dados.fontes.map((f) => (
                <SelectItem key={f.id} value={f.id}>
                  {f.nome}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span className="text-muted-foreground text-sm">{noticias.length} notícias</span>
        </div>

        {noticias.length === 0 && (
          <p className="text-muted-foreground py-12 text-center text-sm">Nenhuma notícia com esses filtros.</p>
        )}

        {noticias.map((n) => (
          <Card key={n.id} className={cn("gap-4", n.potencialGancho === 5 && "border-brand-border")}>
            <CardHeader className="gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Potencial valor={n.potencialGancho} />
                <span className="text-muted-foreground text-xs">
                  {fontes[n.fonteId]?.nome} · {formatDate(n.publicadoEm)}
                </span>
              </div>
              <CardTitle className="text-lg leading-snug">
                <a href={n.url} target="_blank" rel="noreferrer" className="hover:underline">
                  {n.titulo}
                </a>
              </CardTitle>
              <p className="text-muted-foreground text-sm">{n.resumo}</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="bg-brand-soft border-brand-border rounded-lg border p-3">
                <p className="text-muted-foreground mb-1 flex items-center gap-1.5 text-xs font-medium tracking-wide uppercase">
                  <Lightbulb className="text-brand size-3.5" /> Gancho sugerido
                </p>
                <p className="font-medium">“{n.ganchoSugerido}”</p>
              </div>
              <p className="text-muted-foreground text-sm">
                <span className="text-foreground font-medium">Por que rende: </span>
                {n.motivo}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {n.tags.map((t) => (
                  <Badge key={t} variant="outline" className="text-muted-foreground">
                    #{t}
                  </Badge>
                ))}
                <div className="ml-auto flex gap-1">
                  <Button variant="ghost" size="icon-sm" asChild>
                    <a href={n.url} target="_blank" rel="noreferrer" aria-label="Abrir fonte">
                      <ExternalLink />
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" disabled={salvo(n.id)} onClick={() => salvar(n)}>
                    {salvo(n.id) ? <Check className="text-success" /> : <BookmarkPlus />}
                    {salvo(n.id) ? "No banco" : "Salvar gancho"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="h-fit gap-3 xl:sticky xl:top-6">
        <CardHeader>
          <CardTitle className="text-base">As {dados.fontes.length} fontes</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-1 text-sm">
            {dados.fontes.map((f) => {
              const qtd = dados.noticias.filter((n) => n.fonteId === f.id).length;
              return (
                <li key={f.id}>
                  <button
                    type="button"
                    onClick={() => setFonte(fonte === f.id ? "todas" : f.id)}
                    aria-pressed={fonte === f.id}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left transition-colors cursor-pointer",
                      fonte === f.id ? "bg-brand-soft" : "hover:bg-accent/50",
                    )}
                  >
                    <span className="truncate">{f.nome}</span>
                    <span className="text-muted-foreground flex shrink-0 items-center gap-2 text-xs">
                      <span className="uppercase">{f.idioma}</span>
                      <span className="tabular-nums">{qtd}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
