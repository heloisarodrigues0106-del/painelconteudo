"use client";

import { useMemo, useState } from "react";
import { CalendarPlus, Send, Sparkles, Trash2 } from "lucide-react";

import type { EntradaCalendario, Plataforma, PostAgendado } from "@/lib/types";
import { adaptarLegenda, gerarLegenda, TONS, type Tom } from "@/lib/legenda";
import { LISTA_PLATAFORMAS, PLATAFORMAS } from "@/lib/plataformas";
import { cn, formatDate } from "@/lib/utils";
import { usePersistedState } from "@/hooks/use-persisted-state";
import { useCalendario } from "@/hooks/use-calendario";
import { PlataformaChip } from "@/components/plataforma-chip";
import { StatusBadge } from "@/components/agendador/status-post";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const SEM_EXTRAS: PostAgendado[] = [];

function proximoHorario() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  d.setHours(18, 30, 0, 0);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

function formatDataHora(iso: string) {
  const [data, hora] = iso.split("T");
  return `${formatDate(data, { weekday: "short", day: "2-digit", month: "short" })} · ${hora?.slice(0, 5) ?? ""}`;
}

export function Agendador({ base, calendario: calendarioBase }: { base: PostAgendado[]; calendario: EntradaCalendario[] }) {
  const { entradas: calendario } = useCalendario(calendarioBase);
  const [extras, setExtras] = usePersistedState<PostAgendado[]>("painel:posts-extras", SEM_EXTRAS);

  const [titulo, setTitulo] = useState("");
  const [gancho, setGancho] = useState("");
  const [angulo, setAngulo] = useState("");
  const [tom, setTom] = useState<Tom>("direto");
  const [legenda, setLegenda] = useState("");
  const [plataformas, setPlataformas] = useState<Plataforma[]>(["instagram", "tiktok"]);
  // Vazio = amanhã às 18:30 (calculado no clique, não na renderização do servidor)
  const [dataHora, setDataHora] = useState("");
  const [confirmacao, setConfirmacao] = useState<string | null>(null);

  const pendentes = useMemo(
    () => calendario.filter((e) => !["publicado", "agendado"].includes(e.status)),
    [calendario],
  );

  const fila = useMemo(
    () => [...extras, ...base].sort((a, b) => a.dataHora.localeCompare(b.dataHora)),
    [extras, base],
  );

  const gerar = (t = titulo, g = gancho, a = angulo, tm = tom) =>
    setLegenda(gerarLegenda({ titulo: t, gancho: g, angulo: a, tom: tm }));

  const puxarDoCalendario = (id: string) => {
    const e = calendario.find((x) => x.id === id);
    if (!e) return;
    setTitulo(e.titulo);
    setGancho(e.gancho);
    setAngulo(e.angulo);
    setPlataformas(e.plataformas);
    setDataHora(`${e.data}T18:30`);
    gerar(e.titulo, e.gancho, e.angulo, tom); // legenda gerada sozinha
  };

  const alternar = (p: Plataforma, on: boolean) =>
    setPlataformas((atual) => (on ? [...atual, p] : atual.filter((x) => x !== p)));

  const podeAgendar = titulo.trim() && legenda.trim() && plataformas.length > 0;

  const agendar = () => {
    if (!podeAgendar) return;
    const quando = dataHora || proximoHorario();
    // Um clique → um post para todas as plataformas marcadas.
    // A publicação real depende da integração com as APIs (ver CLAUDE.md).
    setExtras((prev) => [
      { id: `local-${Date.now()}`, titulo: titulo.trim(), legenda, plataformas, dataHora: quando, status: "agendado" },
      ...prev,
    ]);
    setConfirmacao(`Agendado em ${plataformas.length} plataforma${plataformas.length > 1 ? "s" : ""} para ${formatDataHora(quando)}.`);
    setTitulo("");
    setGancho("");
    setAngulo("");
    setLegenda("");
    setDataHora("");
    setTimeout(() => setConfirmacao(null), 4000);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
      <Card>
        <CardHeader>
          <CardTitle>Novo post</CardTitle>
          <CardDescription>Escreva a ideia (ou puxe do calendário), gere a legenda e agende tudo de uma vez.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5">
          {pendentes.length > 0 && (
            <div className="grid gap-2">
              <Label>Puxar do calendário</Label>
              <Select onValueChange={puxarDoCalendario}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Escolha um conteúdo planejado pelo /roteiro…" />
                </SelectTrigger>
                <SelectContent>
                  {pendentes.map((e) => (
                    <SelectItem key={e.id} value={e.id}>
                      {formatDate(e.data)} · {e.titulo}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="grid gap-2">
            <Label htmlFor="a-titulo">Título / assunto</Label>
            <Input id="a-titulo" value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Ex.: 3 automações para quem trabalha sozinha" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="a-gancho">Gancho</Label>
              <Textarea id="a-gancho" value={gancho} onChange={(e) => setGancho(e.target.value)} placeholder="A primeira frase do vídeo" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="a-angulo">Ângulo</Label>
              <Textarea id="a-angulo" value={angulo} onChange={(e) => setAngulo(e.target.value)} placeholder="O que torna esse conteúdo diferente" />
            </div>
          </div>

          <div className="grid gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label htmlFor="a-legenda">Legenda</Label>
              <div className="flex items-center gap-2">
                <Select value={tom} onValueChange={(v) => setTom(v as Tom)}>
                  <SelectTrigger className="h-8" aria-label="Tom da legenda">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.keys(TONS) as Tom[]).map((t) => (
                      <SelectItem key={t} value={t}>
                        {TONS[t]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button variant="secondary" size="sm" onClick={() => gerar()} disabled={!titulo.trim() && !gancho.trim()}>
                  <Sparkles /> Gerar legenda
                </Button>
              </div>
            </div>
            <Textarea
              id="a-legenda"
              className="min-h-36"
              value={legenda}
              onChange={(e) => setLegenda(e.target.value)}
              placeholder="Clique em “Gerar legenda” — ela é criada a partir do gancho e do ângulo. Depois é só ajustar."
            />
          </div>

          <div className="grid gap-3">
            <Label>Plataformas</Label>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {LISTA_PLATAFORMAS.map((p) => {
                const on = plataformas.includes(p);
                return (
                  <label
                    key={p}
                    className={cn(
                      "flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm cursor-pointer",
                      on && "border-brand-border bg-brand-soft",
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <PlataformaChip plataforma={p} />
                      {PLATAFORMAS[p].nome}
                    </span>
                    <Switch checked={on} onCheckedChange={(v) => alternar(p, v)} aria-label={PLATAFORMAS[p].nome} />
                  </label>
                );
              })}
            </div>
          </div>

          {legenda && plataformas.length > 0 && (
            <div className="grid gap-2">
              <Label>Prévia por plataforma</Label>
              <Tabs defaultValue={plataformas[0]} key={plataformas.join()}>
                <TabsList className="flex-wrap">
                  {plataformas.map((p) => (
                    <TabsTrigger key={p} value={p}>
                      {PLATAFORMAS[p].nome}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {plataformas.map((p) => {
                  const adaptada = adaptarLegenda(legenda, p);
                  return (
                    <TabsContent key={p} value={p}>
                      <div className="bg-muted/40 rounded-lg border p-4">
                        <p className="text-sm whitespace-pre-wrap">{adaptada}</p>
                        <p className="text-muted-foreground mt-3 text-xs tabular-nums">
                          {adaptada.length} / {PLATAFORMAS[p].limiteLegenda} caracteres · até {PLATAFORMAS[p].maxHashtags} hashtags
                          {adaptada !== legenda && " · adaptada automaticamente"}
                        </p>
                      </div>
                    </TabsContent>
                  );
                })}
              </Tabs>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex-col items-stretch gap-3 border-t sm:flex-row sm:items-end">
          <div className="grid flex-1 gap-2">
            <Label htmlFor="a-data">
              Data e hora <span className="text-muted-foreground font-normal">(vazio = amanhã, 18:30)</span>
            </Label>
            <Input id="a-data" type="datetime-local" value={dataHora} onChange={(e) => setDataHora(e.target.value)} />
          </div>
          <Button size="lg" onClick={agendar} disabled={!podeAgendar}>
            <Send /> Agendar em {plataformas.length} plataforma{plataformas.length === 1 ? "" : "s"}
          </Button>
        </CardFooter>
        {confirmacao && (
          <p role="status" className="text-success px-6 text-sm">
            ✓ {confirmacao}
          </p>
        )}
      </Card>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarPlus className="text-brand size-4" /> Fila de publicação
          </CardTitle>
          <CardDescription>{fila.filter((p) => p.status === "agendado").length} posts agendados</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="divide-y">
            {fila.map((p) => (
              <li key={p.id} className="flex flex-col gap-2 py-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm leading-snug font-medium">{p.titulo}</p>
                  <StatusBadge status={p.status} />
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-muted-foreground mr-1 text-xs">{formatDataHora(p.dataHora)}</span>
                  {p.plataformas.map((pl) => (
                    <PlataformaChip key={pl} plataforma={pl} />
                  ))}
                  {p.id.startsWith("local-") && (
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="ml-auto size-7"
                      aria-label="Remover da fila"
                      onClick={() => setExtras((prev) => prev.filter((x) => x.id !== p.id))}
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
