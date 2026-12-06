import { PainelSugestoes } from "@/components/sugestoes";
import { lerCalendario } from "@/lib/calendario";
import { getSugestoes } from "@/lib/sugestoes";
import { adicionarAoCalendario } from "./actions";
export const dynamic = "force-dynamic";
export const metadata = { title: "Sugestões de conteúdo" };

const dataBR = (iso: string) => new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString("pt-BR", { timeZone: "UTC" });

export default async function Page() {
  const dados = getSugestoes();
  // Se o calendário não puder ser lido (ex.: Supabase fora do ar), a página abre mesmo assim.
  const calendario = await lerCalendario().catch(() => null);
  const jaNoCalendario = dados.sugestoes
    .filter((s) => calendario?.some((i) => i.data === s.dataSugerida && i.titulo === s.titulo))
    .map((s) => s.id);

  return (
    <div className="max-w-6xl space-y-8">
      <header>
        <h1 className="text-4xl md:text-5xl">sugestões de conteúdo</h1>
        <p className="mt-1 font-serif text-2xl italic text-accent-serif">pautas pesquisadas, já roteirizadas</p>
        <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
          pesquisa de {dataBR(dados.pesquisadoEm)} · notícias de {dataBR(dados.periodo.inicio)} a {dataBR(dados.periodo.fim)}. {dados.metodo}
        </p>
        {!calendario && <p className="mt-2 text-sm text-rose">não consegui ler o calendário agora: o botão de adicionar pode falhar.</p>}
      </header>
      <PainelSugestoes dados={dados} jaNoCalendario={jaNoCalendario} adicionar={adicionarAoCalendario} />
    </div>
  );
}
