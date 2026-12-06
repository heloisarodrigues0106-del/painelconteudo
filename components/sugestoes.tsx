"use client";
import { useMemo, useRef, useState, useTransition } from "react";
import { AlertTriangle, CalendarCheck, CalendarPlus, Check, Clock, Copy, ExternalLink, Flame, Megaphone, MonitorPlay } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Potencial } from "@/components/potencial";
import { FORMATO, PLATAFORMA, roteiroComoTexto, type Sugestao, type Sugestoes } from "@/lib/sugestoes";
import { cn } from "@/lib/utils";

type Filtro = "todas" | "reels" | "carrossel";
type Resultado = { ok: boolean; erro?: string };

const data = (iso: string, o: Intl.DateTimeFormatOptions) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("pt-BR", { ...o, timeZone: "UTC" });
const contorno = "border border-border bg-transparent text-foreground hover:bg-muted";

function Copiar({ texto, rotulo }: { texto: string; rotulo: string }) {
  const [msg, setMsg] = useState("");
  return (
    <Button
      type="button"
      className={cn("inline-flex items-center gap-1.5", contorno)}
      onClick={async () => {
        try { await navigator.clipboard.writeText(texto); setMsg("copiado"); }
        catch { setMsg("não deu para copiar"); }
        setTimeout(() => setMsg(""), 1800);
      }}
    >
      {msg === "copiado" ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
      {msg || rotulo}
    </Button>
  );
}

function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h3 className="text-xs font-bold lowercase tracking-wide text-muted-foreground" style={{ fontFamily: "var(--font-body)", letterSpacing: "0.04em" }}>{titulo}</h3>
      {children}
    </section>
  );
}

function Detalhe({ s, noCalendario, salvando, erro, onAdicionar }: { s: Sugestao; noCalendario: boolean; salvando: boolean; erro?: string; onAdicionar: () => void }) {
  return (
    <article className="space-y-6 rounded-[24px] border border-border bg-card p-5 md:p-6">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{FORMATO[s.formato]}</Badge>
          <Badge className="bg-muted text-muted-foreground">{s.duracao}</Badge>
          {s.plataformas.map((p) => <Badge key={p} className="bg-muted text-muted-foreground">{PLATAFORMA[p] ?? p}</Badge>)}
          <span className="ml-auto"><Potencial valor={s.potencialGancho} /></span>
        </div>
        <h2 className="text-2xl normal-case leading-tight md:text-3xl">{s.titulo}</h2>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <CalendarCheck size={16} aria-hidden /> sugerido para {data(s.dataSugerida, { weekday: "long", day: "2-digit", month: "long" })}
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <Button type="button" onClick={onAdicionar} disabled={noCalendario || salvando} className="inline-flex items-center gap-1.5 disabled:opacity-70">
            {noCalendario ? <Check size={16} aria-hidden /> : <CalendarPlus size={16} aria-hidden />}
            {noCalendario ? "no calendário" : salvando ? "adicionando…" : "adicionar ao calendário"}
          </Button>
          <Copiar texto={roteiroComoTexto(s)} rotulo="copiar roteiro" />
          <Copiar texto={s.legenda} rotulo="copiar legenda" />
        </div>
        {erro && <p className="text-sm text-rose" role="alert">não foi para o calendário: {erro}</p>}
      </header>

      <Secao titulo="gancho (primeiros 3 segundos)">
        <p className="rounded-[16px] border border-primary bg-primary/25 p-4 font-serif text-2xl leading-snug text-foreground">“{s.gancho}”</p>
      </Secao>

      <div className="grid gap-5 md:grid-cols-2">
        <Secao titulo="ângulo"><p className="text-sm">{s.angulo}</p></Secao>
        <Secao titulo="por que agora">
          <p className="flex gap-2 text-sm"><Clock size={16} className="mt-0.5 shrink-0 text-rose" aria-hidden />{s.porQueAgora}</p>
        </Secao>
      </div>

      <Secao titulo="a pauta"><p className="text-sm leading-relaxed text-muted-foreground">{s.pauta}</p></Secao>

      <Secao titulo={s.formato === "carrossel" ? "roteiro, slide a slide" : "roteiro, cena a cena"}>
        <ol className="divide-y divide-border rounded-[16px] border border-border">
          {s.roteiro.map((c, i) => (
            <li key={i} className="grid gap-2 p-4 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-4">
              <span className="font-serif text-lg text-rose">{c.marcador}</span>
              <div className="space-y-1.5">
                <p className="leading-relaxed text-foreground">{c.fala}</p>
                <p className="flex gap-1.5 text-sm text-muted-foreground">
                  <MonitorPlay size={14} className="mt-1 shrink-0" aria-hidden />
                  <span><span className="font-bold">na tela: </span>{c.naTela}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Secao>

      <Secao titulo="chamada para ação">
        <p className="flex gap-2 text-sm font-bold"><Megaphone size={16} className="mt-0.5 shrink-0 text-rose" aria-hidden />{s.cta}</p>
      </Secao>

      <Secao titulo="legenda pronta">
        <p className="whitespace-pre-wrap rounded-[16px] border border-border bg-muted/50 p-4 text-sm">{s.legenda}</p>
      </Secao>

      <Secao titulo="antes de gravar, cuidado com">
        <ul className="space-y-2 rounded-[16px] border border-rose/40 bg-rose/10 p-4 text-sm">
          {s.cuidados.map((c, i) => (
            <li key={i} className="flex gap-2"><AlertTriangle size={16} className="mt-0.5 shrink-0 text-rose" aria-hidden /><span>{c}</span></li>
          ))}
        </ul>
      </Secao>

      <Secao titulo={`fontes (${s.fontes.length})`}>
        <ul className="space-y-1">
          {s.fontes.map((f) => (
            <li key={f.url}>
              <a href={f.url} target="_blank" rel="noreferrer" className="flex items-start gap-2 rounded-md p-2 text-sm hover:bg-muted">
                <ExternalLink size={14} className="mt-1 shrink-0 text-muted-foreground" aria-hidden />
                <span className="min-w-0">
                  <span className="block font-bold text-foreground">{f.titulo}</span>
                  <span className="block text-xs text-muted-foreground">{f.veiculo}{f.data && ` · ${data(f.data, { day: "2-digit", month: "short", year: "numeric" })}`}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Secao>
    </article>
  );
}

export function PainelSugestoes({ dados, jaNoCalendario, adicionar }: { dados: Sugestoes; jaNoCalendario: string[]; adicionar: (id: string) => Promise<Resultado> }) {
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [adicionadas, setAdicionadas] = useState<string[]>([]);
  const [erros, setErros] = useState<Record<string, string>>({});
  const [salvando, startTransition] = useTransition();
  const detalheRef = useRef<HTMLDivElement>(null);

  const lista = useMemo(
    () => dados.sugestoes.filter((s) => filtro === "todas" || s.formato === filtro).sort((a, b) => a.dataSugerida.localeCompare(b.dataSugerida)),
    [dados.sugestoes, filtro],
  );
  const [selId, setSelId] = useState(() => lista[0]?.id);
  const sel = lista.find((s) => s.id === selId) ?? lista[0];
  const noCal = (s: Sugestao) => jaNoCalendario.includes(s.id) || adicionadas.includes(s.id);
  const qtd = dados.sugestoes.filter(noCal).length;

  const escolher = (id: string) => {
    setSelId(id);
    // no celular o detalhe fica embaixo da lista: leva até ele
    if (window.matchMedia("(max-width: 1023px)").matches) requestAnimationFrame(() => detalheRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const onAdicionar = (s: Sugestao) => startTransition(async () => {
    const r = await adicionar(s.id).catch((e: Error) => ({ ok: false, erro: e.message }));
    if (r.ok) setAdicionadas((a) => [...a, s.id]);
    setErros((e) => ({ ...e, [s.id]: r.ok ? "" : r.erro ?? "erro desconhecido" }));
  });

  const aba = (f: Filtro, rotulo: string) => (
    <button type="button" onClick={() => setFiltro(f)} aria-pressed={filtro === f}
      className={cn("rounded-full px-3 py-1 text-sm font-bold", filtro === f ? "bg-primary text-foreground" : "text-muted-foreground hover:bg-muted")}>{rotulo}</button>
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex gap-1" role="group" aria-label="formato">
          {aba("todas", `todas (${dados.sugestoes.length})`)}{aba("reels", "reels")}{aba("carrossel", "carrossel")}
        </div>
        <span className="text-sm text-muted-foreground">{qtd} de {dados.sugestoes.length} já no calendário</span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
        <ul className="space-y-2 lg:sticky lg:top-6 lg:max-h-[calc(100svh-3rem)] lg:overflow-y-auto lg:pr-1">
          {lista.map((s) => {
            const ativa = s.id === sel?.id;
            return (
              <li key={s.id}>
                <button type="button" onClick={() => escolher(s.id)} aria-pressed={ativa}
                  className={cn("w-full rounded-[16px] border p-4 text-left transition-colors", ativa ? "border-primary bg-primary/25" : "border-border bg-card hover:bg-muted")}>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-muted-foreground">{data(s.dataSugerida, { weekday: "short", day: "2-digit", month: "2-digit" })} · {FORMATO[s.formato]}</span>
                    <Potencial valor={s.potencialGancho} compacto />
                  </div>
                  <p className="font-bold leading-snug text-foreground">{s.titulo}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">“{s.gancho}”</p>
                  {noCal(s) ? (
                    <p className="mt-2 flex items-center gap-1 text-xs font-bold text-rose"><Check size={14} aria-hidden /> no calendário</p>
                  ) : s.potencialGancho === 5 && (
                    <p className="mt-2 flex items-center gap-1 text-xs font-bold text-rose"><Flame size={14} aria-hidden /> prioridade</p>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div ref={detalheRef} className="scroll-mt-6">
          {sel ? (
            <Detalhe key={sel.id} s={sel} noCalendario={noCal(sel)} salvando={salvando} erro={erros[sel.id]} onAdicionar={() => onAdicionar(sel)} />
          ) : (
            <p className="py-12 text-center text-sm text-muted-foreground">nenhuma sugestão com esse filtro.</p>
          )}
        </div>
      </div>
    </div>
  );
}
