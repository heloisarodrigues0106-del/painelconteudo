"use client";

import { useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  CalendarCheck,
  CalendarPlus,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Flame,
  Megaphone,
  MonitorPlay,
} from "lucide-react";

import type { EntradaCalendario, Sugestao, Sugestoes } from "@/lib/types";
import { ROTULO_FORMATO } from "@/lib/calendario";
import { idNoCalendario, paraCalendario, roteiroComoTexto } from "@/lib/sugestoes";
import { cn, formatDate } from "@/lib/utils";
import { useCalendario } from "@/hooks/use-calendario";
import { PlataformaChip } from "@/components/plataforma-chip";
import { PotencialGancho } from "@/components/potencial-gancho";
import { ModeloTexto } from "@/components/ganchos/modelo-texto";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Filtro = "todas" | "reels" | "carrossel";

function BotaoCopiar({ texto, rotulo }: { texto: string; rotulo: string }) {
  const [ok, setOk] = useState(false);
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(texto);
          setOk(true);
          setTimeout(() => setOk(false), 1500);
        } catch {
          // a moldura/navegador recusou a área de transferência
        }
      }}
    >
      {ok ? <Check className="text-success" /> : <Copy />}
      {ok ? "Copiado" : rotulo}
    </Button>
  );
}

function Secao({ titulo, children, className }: { titulo: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("space-y-2", className)}>
      <h3 className="text-muted-foreground text-xs font-medium tracking-wide uppercase">{titulo}</h3>
      {children}
    </section>
  );
}

function Detalhe({
  s,
  modeloBase,
  noCalendario,
  onAdicionar,
}: {
  s: Sugestao;
  modeloBase?: string;
  noCalendario: boolean;
  onAdicionar: () => void;
}) {
  return (
    <Card className="gap-5">
      <CardHeader className="gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="brand">{ROTULO_FORMATO[s.formato]}</Badge>
          <Badge variant="outline" className="text-muted-foreground">
            {s.duracao}
          </Badge>
          {s.plataformas.map((p) => (
            <PlataformaChip key={p} plataforma={p} />
          ))}
          <span className="ml-auto">
            <PotencialGancho valor={s.potencialGancho} />
          </span>
        </div>
        <h2 className="text-xl leading-snug font-semibold text-balance">{s.titulo}</h2>
        <p className="text-muted-foreground flex items-center gap-1.5 text-sm">
          <CalendarCheck className="size-4" />
          Sugerido para {formatDate(s.dataSugerida, { weekday: "long", day: "2-digit", month: "long" })}
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <Button size="sm" onClick={onAdicionar} disabled={noCalendario}>
            {noCalendario ? <Check /> : <CalendarPlus />}
            {noCalendario ? "No calendário" : "Adicionar ao calendário"}
          </Button>
          <BotaoCopiar texto={roteiroComoTexto(s)} rotulo="Copiar roteiro" />
          <BotaoCopiar texto={s.legenda} rotulo="Copiar legenda" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <Secao titulo="Gancho (primeiros 3 segundos)">
          <p className="bg-brand-soft border-brand-border rounded-lg border p-4 text-lg leading-snug font-semibold">
            “{s.gancho}”
          </p>
          {modeloBase && (
            <div className="text-muted-foreground text-xs">
              <span>Baseado no modelo do seu banco: </span>
              <span className="text-foreground [&_p]:inline [&_p]:text-xs [&_p]:font-normal">
                <ModeloTexto modelo={modeloBase} />
              </span>
            </div>
          )}
        </Secao>

        <div className="grid gap-4 md:grid-cols-2">
          <Secao titulo="Ângulo">
            <p className="text-sm">{s.angulo}</p>
          </Secao>
          <Secao titulo="Por que agora">
            <p className="flex gap-2 text-sm">
              <Clock className="text-brand mt-0.5 size-4 shrink-0" />
              {s.porQueAgora}
            </p>
          </Secao>
        </div>

        <Secao titulo="A pauta">
          <p className="text-muted-foreground text-sm leading-relaxed">{s.pauta}</p>
        </Secao>

        <Secao titulo={s.formato === "carrossel" ? "Roteiro, slide a slide" : "Roteiro, cena a cena"}>
          <ol className="divide-y rounded-lg border">
            {s.roteiro.map((c, i) => (
              <li key={i} className="grid gap-2 p-4 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-4">
                <span className="text-brand text-sm font-semibold tabular-nums">{c.marcador}</span>
                <div className="space-y-1.5">
                  <p className="leading-relaxed">{c.fala}</p>
                  <p className="text-muted-foreground flex gap-1.5 text-sm">
                    <MonitorPlay className="mt-0.5 size-3.5 shrink-0" />
                    <span>
                      <span className="text-foreground/80 font-medium">Na tela: </span>
                      {c.naTela}
                    </span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Secao>

        <Secao titulo="Chamada para ação">
          <p className="flex gap-2 text-sm font-medium">
            <Megaphone className="text-brand mt-0.5 size-4 shrink-0" />
            {s.cta}
          </p>
        </Secao>

        <Secao titulo="Legenda pronta">
          <p className="bg-muted/40 rounded-lg border p-4 text-sm whitespace-pre-wrap">{s.legenda}</p>
        </Secao>

        <Secao titulo="Antes de gravar, cuidado com">
          <ul className="border-warning/40 bg-warning/10 space-y-2 rounded-lg border p-4 text-sm">
            {s.cuidados.map((c, i) => (
              <li key={i} className="flex gap-2">
                <AlertTriangle className="text-warning mt-0.5 size-4 shrink-0" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </Secao>

        <Secao titulo={`Fontes (${s.fontes.length})`}>
          <ul className="space-y-2">
            {s.fontes.map((f) => (
              <li key={f.url}>
                <a
                  href={f.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:bg-accent/40 flex items-start gap-2 rounded-md p-2 text-sm transition-colors"
                >
                  <ExternalLink className="text-muted-foreground mt-0.5 size-3.5 shrink-0" />
                  <span className="min-w-0">
                    <span className="block font-medium">{f.titulo}</span>
                    <span className="text-muted-foreground block text-xs">
                      {f.veiculo}
                      {f.data && ` · ${formatDate(f.data, { day: "2-digit", month: "short", year: "numeric" })}`}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Secao>
      </CardContent>
    </Card>
  );
}

export function PainelSugestoes({
  dados,
  calendario,
  modelos,
}: {
  dados: Sugestoes;
  calendario: EntradaCalendario[];
  /** id do gancho → modelo, para mostrar em qual modelo do banco a sugestão se baseou */
  modelos: Record<string, string>;
}) {
  const { adicionar, tem } = useCalendario(calendario);
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const detalheRef = useRef<HTMLDivElement>(null);

  const lista = useMemo(
    () =>
      [...dados.sugestoes]
        .filter((s) => filtro === "todas" || s.formato === filtro)
        .sort((a, b) => a.dataSugerida.localeCompare(b.dataSugerida)),
    [dados.sugestoes, filtro],
  );
  const [selecionadaId, setSelecionadaId] = useState(() => lista[0]?.id);
  const selecionada = lista.find((s) => s.id === selecionadaId) ?? lista[0];

  const escolher = (id: string) => {
    setSelecionadaId(id);
    // no celular o detalhe fica embaixo da lista: leva até ele
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => detalheRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  };

  const noCalendario = (s: Sugestao) => tem(idNoCalendario(s));
  const qtdNoCalendario = dados.sugestoes.filter(noCalendario).length;

  return (
    <div className="space-y-5">
      <div className="text-muted-foreground flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <Tabs value={filtro} onValueChange={(v) => setFiltro(v as Filtro)}>
          <TabsList>
            <TabsTrigger value="todas">Todas ({dados.sugestoes.length})</TabsTrigger>
            <TabsTrigger value="reels">Reels</TabsTrigger>
            <TabsTrigger value="carrossel">Carrossel</TabsTrigger>
          </TabsList>
        </Tabs>
        <span>
          {qtdNoCalendario} de {dados.sugestoes.length} já no calendário
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
        <ul className="space-y-2 lg:sticky lg:top-6 lg:max-h-[calc(100svh-3rem)] lg:overflow-y-auto lg:pr-1">
          {lista.map((s) => {
            const ativa = s.id === selecionada?.id;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => escolher(s.id)}
                  aria-pressed={ativa}
                  className={cn(
                    "bg-card w-full cursor-pointer rounded-xl border p-4 text-left transition-colors",
                    ativa ? "border-brand-border bg-brand-soft" : "hover:bg-accent/40",
                  )}
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-medium capitalize">
                      {formatDate(s.dataSugerida, { weekday: "short", day: "2-digit", month: "2-digit" })} ·{" "}
                      {ROTULO_FORMATO[s.formato]}
                    </span>
                    <PotencialGancho valor={s.potencialGancho} compacto />
                  </div>
                  <p className="leading-snug font-medium">{s.titulo}</p>
                  <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">“{s.gancho}”</p>
                  {noCalendario(s) && (
                    <p className="text-success mt-2 flex items-center gap-1 text-xs font-medium">
                      <Check className="size-3.5" /> No calendário
                    </p>
                  )}
                  {s.potencialGancho === 5 && !noCalendario(s) && (
                    <p className="mt-2 flex items-center gap-1 text-xs font-medium">
                      <Flame className="text-brand size-3.5" /> Prioridade
                    </p>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div ref={detalheRef} className="scroll-mt-20">
          {selecionada ? (
            <Detalhe
              key={selecionada.id}
              s={selecionada}
              modeloBase={selecionada.ganchoBaseId ? modelos[selecionada.ganchoBaseId] : undefined}
              noCalendario={noCalendario(selecionada)}
              onAdicionar={() => adicionar(paraCalendario(selecionada))}
            />
          ) : (
            <p className="text-muted-foreground py-12 text-center text-sm">Nenhuma sugestão com esse filtro.</p>
          )}
        </div>
      </div>
    </div>
  );
}
