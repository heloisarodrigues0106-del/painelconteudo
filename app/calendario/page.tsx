import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { lerCalendario } from "@/lib/calendario";
export const dynamic = "force-dynamic";
const DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const hoje = () => new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
const mesStr = (y: number, m: number) => new Date(Date.UTC(y, m - 1, 1)).toISOString().slice(0, 7);
const dia = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("pt-BR", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

export default async function Page({ searchParams }: { searchParams: Promise<{ mes?: string }> }) {
  const { mes } = await searchParams;
  const mesAtual = /^\d{4}-\d{2}$/.test(mes ?? "") ? mes! : hoje().slice(0, 7);
  const [y, m] = mesAtual.split("-").map(Number);
  const nome = new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" });
  const itens = (await lerCalendario()).filter((i) => i.data.startsWith(mesAtual)).sort((a, b) => a.data.localeCompare(b.data));
  const porDia = (d: number) => itens.filter((i) => i.data === `${mesAtual}-${String(d).padStart(2, "0")}`);
  const cel: (number | null)[] = [...Array(new Date(Date.UTC(y, m - 1, 1)).getUTCDay()).fill(null), ...Array.from({ length: new Date(Date.UTC(y, m, 0)).getUTCDate() }, (_, i) => i + 1)];
  const h = hoje(), vistos = new Set<string>();
  const nav = "rounded-full px-3 py-1 text-sm font-bold text-muted-foreground hover:bg-muted";

  return (
    <div className="max-w-5xl space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-4xl md:text-5xl">calendário de conteúdo</h1>
          <p className="mt-1 font-serif text-2xl italic text-accent-serif">{nome}</p>
        </div>
        <nav className="flex gap-1" aria-label="mês">
          <Link className={nav} href={`?mes=${mesStr(y, m - 1)}`}>anterior</Link>
          <Link className={nav} href="?">hoje</Link>
          <Link className={nav} href={`?mes=${mesStr(y, m + 1)}`}>próximo</Link>
        </nav>
      </header>

      <div>
        <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
          {DIAS.map((d) => <div key={d} className="px-1 text-xs font-bold text-muted-foreground">{d}</div>)}
          {cel.map((d, i) => d === null ? <div key={i} /> : (
            <div key={i} className={`min-h-14 rounded-[6px] border p-1 sm:min-h-24 sm:p-1.5 ${`${mesAtual}-${String(d).padStart(2, "0")}` === h ? "border-rose" : "border-border"} bg-card`}>
              <p className="text-xs text-muted-foreground">{d}</p>
              <div className="mt-1 space-y-1">
                {porDia(d).slice(0, 2).map((it) => (
                  <a key={it.titulo} href={`#d-${it.data}`} className="hidden truncate rounded-[6px] bg-primary px-1.5 py-0.5 text-xs font-bold text-foreground sm:block">{it.titulo}</a>
                ))}
                {porDia(d).length > 2 && <p className="hidden text-xs text-muted-foreground sm:block">+{porDia(d).length - 2}</p>}
                {porDia(d).length > 0 && <a href={`#d-${mesAtual}-${String(d).padStart(2, "0")}`} aria-label={`${porDia(d).length} conteúdo(s)`} className="mx-auto block h-2 w-2 rounded-full bg-primary sm:hidden" />}
              </div>
            </div>
          ))}
        </div>
      </div>

      {itens.length === 0 ? (
        <p className="text-muted-foreground">nada planejado em {nome}. rode /roteiro ou adicione uma pauta em sugestões.</p>
      ) : (
        <ol className="space-y-4">
          {itens.map((it) => {
            const id = vistos.has(it.data) ? undefined : `d-${it.data}`; vistos.add(it.data);
            return (
              <li key={it.data + it.titulo} id={id} className="scroll-mt-6 rounded-[24px] border border-border bg-card p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-serif text-2xl text-rose">{dia(it.data)}</span>
                  {it.pilar && <Badge>{it.pilar}</Badge>}
                  {it.origem && <Badge className="bg-muted text-muted-foreground">{it.origem}</Badge>}
                </div>
                <p className="mt-1 text-lg font-bold text-foreground">{it.titulo}</p>
                <p className="mt-2"><span className="text-muted-foreground">gancho: </span>{it.gancho}</p>
                <p><span className="text-muted-foreground">ângulo: </span>{it.angulo}</p>
                {it.roteiro && (
                  <details className="mt-3">
                    <summary className="cursor-pointer text-sm font-bold text-rose">ver roteiro</summary>
                    <pre className="mt-2 whitespace-pre-wrap font-sans text-sm text-muted-foreground">{it.roteiro}</pre>
                  </details>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
