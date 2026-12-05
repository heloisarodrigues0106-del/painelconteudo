import type { Metadata } from "next";

import { getConcorrentes } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/layout/page-header";
import { PainelConcorrentes } from "@/components/concorrentes/painel-concorrentes";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Concorrentes" };

export default function ConcorrentesPage() {
  const dados = getConcorrentes();
  return (
    <>
      <PageHeader
        titulo="Concorrentes"
        descricao={`Os melhores Reels de ${dados.criadores.length} criadores que você acompanha · semana de ${formatDate(dados.semana.inicio)} a ${formatDate(dados.semana.fim)}`}
      >
        <Badge variant="outline" className="text-muted-foreground">
          Coletado em {formatDate(dados.coletadoEm, { weekday: "short", day: "2-digit", month: "2-digit" })} · toda segunda
        </Badge>
      </PageHeader>
      <PainelConcorrentes dados={dados} />
    </>
  );
}
