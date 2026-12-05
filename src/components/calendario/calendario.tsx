"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

import type { EntradaCalendario, StatusConteudo } from "@/lib/types";
import {
  DIAS_SEMANA,
  ETAPAS,
  gradeDoMes,
  INTENSIDADE_ETAPA,
  MESES,
  ROTULO_ETAPA,
  ROTULO_FORMATO,
} from "@/lib/calendario";
import { cn, formatDate } from "@/lib/utils";
import { useCalendario } from "@/hooks/use-calendario";
import { PlataformaChip } from "@/components/plataforma-chip";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const corEtapa = (s: StatusConteudo) => `color-mix(in oklab, var(--brand) ${INTENSIDADE_ETAPA[s]}%, transparent)`;

function hojeIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
const semInscricao = () => () => {};

function MarcaEtapa({ status }: { status: StatusConteudo }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs">
      <span className="size-2.5 rounded-sm border border-brand-border" style={{ background: corEtapa(status) }} />
      {ROTULO_ETAPA[status]}
    </span>
  );
}

function Detalhe({ entrada, onClose }: { entrada: EntradaCalendario | null; onClose: () => void }) {
  return (
    <Dialog open={!!entrada} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-lg">
        {entrada && (
          <>
            <DialogHeader>
              <DialogTitle className="leading-snug">{entrada.titulo}</DialogTitle>
              <DialogDescription>
                {formatDate(entrada.data, { weekday: "long", day: "2-digit", month: "long" })} · {ROTULO_FORMATO[entrada.formato]}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <MarcaEtapa status={entrada.status} />
                <span className="text-muted-foreground">·</span>
                {entrada.plataformas.map((p) => (
                  <PlataformaChip key={p} plataforma={p} comNome />
                ))}
                {entrada.origem !== "manual" && (
                  <Badge variant="brand" className="ml-auto">
                    <Sparkles /> {entrada.origem === "/roteiro" ? "/roteiro" : "Sugestões"}
                  </Badge>
                )}
              </div>
              <div className="space-y-1">
                <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">Gancho</p>
                <p className="bg-brand-soft border-brand-border rounded-md border p-3 font-medium">“{entrada.gancho}”</p>
              </div>
              <div className="space-y-1">
                <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">Ângulo</p>
                <p>{entrada.angulo}</p>
              </div>
              {entrada.roteiro && (
                <div className="space-y-1">
                  <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">Roteiro</p>
                  <p className="bg-muted/40 max-h-60 overflow-y-auto rounded-md border p-3 whitespace-pre-wrap">{entrada.roteiro}</p>
                </div>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function Calendario({ entradas: base }: { entradas: EntradaCalendario[] }) {
  const { entradas } = useCalendario(base);
  const ordenadas = useMemo(() => [...entradas].sort((a, b) => a.data.localeCompare(b.data)), [entradas]);

  // Mês inicial: o do próximo conteúdo ainda não publicado (determinístico, sem depender do relógio no servidor)
  const referencia = ordenadas.find((e) => e.status !== "publicado") ?? ordenadas[0];
  const [ano, setAno] = useState(() => Number(referencia?.data.slice(0, 4) ?? new Date().getFullYear()));
  const [mes, setMes] = useState(() => Number(referencia?.data.slice(5, 7) ?? new Date().getMonth() + 1) - 1);
  const [aberta, setAberta] = useState<EntradaCalendario | null>(null);

  // "Hoje" só existe no navegador; no servidor é null (evita diferença de hidratação)
  const hoje = useSyncExternalStore(semInscricao, hojeIso, () => null);

  const porDia = useMemo(() => {
    const m = new Map<string, EntradaCalendario[]>();
    for (const e of ordenadas) m.set(e.data, [...(m.get(e.data) ?? []), e]);
    return m;
  }, [ordenadas]);

  const contagem = useMemo(
    () => Object.fromEntries(ETAPAS.map((s) => [s, entradas.filter((e) => e.status === s).length])) as Record<StatusConteudo, number>,
    [entradas],
  );

  const mudarMes = (delta: number) => {
    const d = new Date(ano, mes + delta, 1);
    setAno(d.getFullYear());
    setMes(d.getMonth());
  };

  const celulas = gradeDoMes(ano, mes);
  const prefixoMes = `${ano}-${String(mes + 1).padStart(2, "0")}`;
  const doMes = ordenadas.filter((e) => e.data.startsWith(prefixoMes));

  return (
    <div className="space-y-6">
      {/* Funil de produção */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {ETAPAS.map((s) => (
          <Card key={s} className="gap-2 px-4 py-4">
            <MarcaEtapa status={s} />
            <p className="text-2xl font-semibold tabular-nums">{contagem[s]}</p>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="mes">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon-sm" onClick={() => mudarMes(-1)} aria-label="Mês anterior">
              <ChevronLeft />
            </Button>
            <h2 className="min-w-40 text-center text-lg font-semibold capitalize">
              {MESES[mes]} {ano}
            </h2>
            <Button variant="outline" size="icon-sm" onClick={() => mudarMes(1)} aria-label="Próximo mês">
              <ChevronRight />
            </Button>
          </div>
          <TabsList>
            <TabsTrigger value="mes">Mês</TabsTrigger>
            <TabsTrigger value="lista">Lista</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="mes" className="mt-4">
          <div className="overflow-x-auto">
            <div className="grid min-w-[720px] grid-cols-7 overflow-hidden rounded-xl border">
              {DIAS_SEMANA.map((d) => (
                <div key={d} className="bg-muted/40 text-muted-foreground border-b px-2 py-2 text-center text-xs font-medium">
                  {d}
                </div>
              ))}
              {celulas.map((iso, i) => {
                const itens = iso ? porDia.get(iso) ?? [] : [];
                const ehHoje = iso && iso === hoje;
                return (
                  <div
                    key={iso ?? `vazio-${i}`}
                    className={cn(
                      "min-h-28 border-r border-b p-1.5 [&:nth-child(7n)]:border-r-0",
                      !iso && "bg-muted/20",
                    )}
                  >
                    {iso && (
                      <span
                        className={cn(
                          "mb-1 inline-flex size-6 items-center justify-center rounded-full text-xs tabular-nums",
                          ehHoje ? "bg-primary text-primary-foreground font-semibold" : "text-muted-foreground",
                        )}
                      >
                        {Number(iso.slice(8, 10))}
                      </span>
                    )}
                    <div className="space-y-1">
                      {itens.map((e) => (
                        <button
                          key={e.id}
                          type="button"
                          onClick={() => setAberta(e)}
                          className="hover:bg-accent/60 w-full rounded-md border px-1.5 py-1 text-left transition-colors cursor-pointer"
                          style={{ borderLeft: `3px solid ${corEtapa(e.status)}` }}
                          title={`${e.titulo} — ${ROTULO_ETAPA[e.status]}`}
                        >
                          <span className="text-muted-foreground block text-[10px] font-medium uppercase">
                            {ROTULO_FORMATO[e.formato]} · {ROTULO_ETAPA[e.status]}
                          </span>
                          <span className="line-clamp-2 text-xs leading-snug">{e.titulo}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="lista" className="mt-4">
          {doMes.length === 0 ? (
            <p className="text-muted-foreground py-12 text-center text-sm">Nada planejado neste mês. Rode o /roteiro para preencher.</p>
          ) : (
            <ul className="divide-y rounded-xl border">
              {doMes.map((e) => (
                <li key={e.id}>
                  <button
                    type="button"
                    onClick={() => setAberta(e)}
                    className="hover:bg-accent/40 flex w-full flex-col gap-2 p-4 text-left transition-colors sm:flex-row sm:items-center sm:gap-4 cursor-pointer"
                  >
                    <span className="w-24 shrink-0 text-sm font-medium capitalize">
                      {formatDate(e.data, { weekday: "short", day: "2-digit", month: "2-digit" })}
                    </span>
                    <span className="min-w-0 flex-1 space-y-1">
                      <span className="block font-medium">{e.titulo}</span>
                      <span className="text-muted-foreground block truncate text-sm">“{e.gancho}”</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      <Badge variant="outline">{ROTULO_FORMATO[e.formato]}</Badge>
                      <MarcaEtapa status={e.status} />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </TabsContent>
      </Tabs>

      <Detalhe entrada={aberta} onClose={() => setAberta(null)} />
    </div>
  );
}
