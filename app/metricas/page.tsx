import { MetricCard } from "@/components/metric-card";
import { igReady } from "@/lib/instagram";
import { getMetricas, type Reel } from "@/lib/metricas";
export const dynamic = "force-dynamic";
export const maxDuration = 120;

const n = (v: number) => v.toLocaleString("pt-BR");
const mx = (v: number) => `${v.toFixed(1).replace(".", ",")}x`;
const Bombou = () => <span className="rounded-[6px] bg-primary px-2 py-0.5 text-xs font-bold text-foreground">bombou</span>;
const titulo = (r: Reel) => r.caption.split("\n")[0].slice(0, 90) || "reel sem legenda";

export default async function Page() {
  if (!igReady()) return <p className="text-muted-foreground">defina IG_ACCESS_TOKEN e IG_USER_ID no .env.local para ver as métricas.</p>;
  const { dias, todos, mediana, avisos } = await getMetricas();
  const col = (k: "views" | "saves" | "novos" | "directs") => dias.slice(0, -1).map((d) => d[k]);
  const top = todos.filter((r) => r.bombou).slice(0, 5);
  const bombaram = todos.filter((r) => r.bombou).length;

  return (
    <div className="max-w-5xl space-y-10">
      <header>
        <h1 className="text-4xl md:text-5xl">métricas</h1>
        <p className="mt-1 font-serif text-2xl italic text-accent-serif">como o seu instagram andou</p>
      </header>

      <section className="grid gap-5 md:grid-cols-2">
        <MetricCard titulo="views" serie={col("views")} />
        <MetricCard titulo="salvamentos" serie={col("saves")} />
        <MetricCard titulo="novos seguidores" serie={col("novos")} />
        <MetricCard titulo="directs recebidos" serie={col("directs")} />
      </section>

      <section className="space-y-5">
        <div>
          <h2 className="text-3xl">o que bombou</h2>
          <p className="text-sm text-muted-foreground">
            {todos.length ? `reels dos últimos 30 dias com mais de 2x a sua mediana de ${n(mediana)} views` : "nenhum reel nos últimos 30 dias"}
            {bombaram > 5 && ` · ${bombaram} bombaram, aqui os 5 com mais views`}
          </p>
        </div>
        {todos.length > 0 && top.length === 0 && <p className="text-muted-foreground">nenhum reel passou de 2x a mediana neste período.</p>}
        <ol className="space-y-5">
          {top.map((r, i) => (
            <li key={r.id} style={{ transform: `rotate(${i % 2 ? -1 : 1}deg)` }}
              className="flex gap-5 rounded-[24px] border border-border bg-card p-5 shadow-[0_10px_28px_rgba(0,0,0,.4)]">
              <span className="font-serif text-6xl leading-none text-rose">{i + 1}</span>
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <a href={r.permalink} target="_blank" className="font-bold text-foreground hover:underline">{titulo(r)}</a><Bombou />
                </div>
                <p className="text-sm text-muted-foreground">{n(r.views)} views · {mx(r.mult)} a mediana · {n(r.saves)} salvamentos</p>
                <p className="text-accent-serif">{r.motivo}</p>
              </div>
            </li>
          ))}
        </ol>
        {top.length > 0 && <p className="text-xs text-muted-foreground">a linha de cada reel é uma leitura automática dos números e da legenda, não uma certeza.</p>}

        {todos.length > 0 && (
          <details className="rounded-[24px] border border-border bg-card p-5">
            <summary className="cursor-pointer text-sm font-bold">todos os reels dos últimos 30 dias ({todos.length})</summary>
            <ul className="mt-3 divide-y divide-border">
              {todos.map((r) => (
                <li key={r.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                  <a href={r.permalink} target="_blank" className="truncate hover:underline">{titulo(r)}</a>
                  <span className="flex shrink-0 items-center gap-2 text-muted-foreground">{n(r.views)} views · {mx(r.mult)}{r.bombou && <Bombou />}</span>
                </li>
              ))}
            </ul>
          </details>
        )}
      </section>

      {avisos.length > 0 && (
        <section className="space-y-1 text-sm text-muted-foreground">
          <p className="font-bold">alguns dados não vieram:</p>
          {avisos.map((a) => <p key={a}>{a}</p>)}
        </section>
      )}
    </div>
  );
}
