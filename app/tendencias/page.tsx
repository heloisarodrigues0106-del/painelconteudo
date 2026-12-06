import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Potencial } from "@/components/potencial";
import { getTrends } from "@/lib/feeds";
import { getTendencias, ordenar } from "@/lib/tendencias";
export const metadata = { title: "Tendências" };

const dataBR = (iso: string) => new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", timeZone: "UTC" });

export default async function Page() {
  const { atualizadoEm, fontes, noticias } = getTendencias();
  const fonte = (id: string) => fontes.find((f) => f.id === id);
  const radar = (await getTrends()).slice(0, 30);

  return (
    <div className="max-w-5xl space-y-10">
      <header>
        <h1 className="text-4xl md:text-5xl">tendências</h1>
        <p className="mt-1 font-serif text-2xl italic text-accent-serif">ia no direito e ferramentas, com potencial de gancho</p>
      </header>

      <section className="space-y-4">
        <div>
          <h2 className="text-3xl">conferidas</h2>
          <p className="text-sm text-muted-foreground">
            notícias com link direto e data confirmada em fonte oficial ou veículo grande · atualizadas em {dataBR(atualizadoEm)} pelo /sugestoes
          </p>
        </div>
        <ol className="space-y-4">
          {ordenar(noticias).map((n) => (
            <li key={n.id} className="space-y-2 rounded-[24px] border border-border bg-card p-5">
              <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <span className="font-bold text-foreground">{fonte(n.fonteId)?.nome ?? n.fonteId}</span>
                <span>· {dataBR(n.publicadoEm)}</span>
                <span className="ml-auto"><Potencial valor={n.potencialGancho} /></span>
              </div>
              <a href={n.url} target="_blank" rel="noreferrer" className="inline-flex items-start gap-1.5 text-lg font-bold text-foreground hover:underline">
                {n.titulo}<ExternalLink size={14} className="mt-1.5 shrink-0 text-muted-foreground" aria-hidden />
              </a>
              <p className="text-sm text-muted-foreground">{n.resumo}</p>
              <p className="font-serif text-xl italic text-accent-serif">“{n.ganchoSugerido}”</p>
              <p className="text-xs text-muted-foreground">por que rende: {n.motivo}</p>
              <div className="flex flex-wrap gap-1.5">{n.tags.map((t) => <Badge key={t} className="bg-muted text-muted-foreground">{t}</Badge>)}</div>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-3xl">no radar</h2>
          <p className="text-sm text-muted-foreground">últimos itens de feeds RSS (atualizados a cada 1h). o gancho aqui é só uma contagem de palavras-chave, não foi conferido.</p>
        </div>
        {radar.length === 0 && <p className="text-muted-foreground">nenhum feed respondeu. confira a conexão e as URLs em lib/feeds.ts.</p>}
        <ul className="divide-y divide-border rounded-[24px] border border-border bg-card px-5">
          {radar.map((i) => (
            <li key={i.link} className="flex items-start justify-between gap-4 py-3">
              <div className="min-w-0">
                <a href={i.link} target="_blank" rel="noreferrer" className="font-bold text-foreground hover:underline">{i.titulo}</a>
                <p className="text-sm text-muted-foreground">{i.fonte}</p>
              </div>
              {i.gancho >= 2 ? <Badge className="shrink-0">gancho alto</Badge> : i.gancho === 1 ? <Badge className="shrink-0 bg-muted text-muted-foreground">gancho médio</Badge> : null}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
