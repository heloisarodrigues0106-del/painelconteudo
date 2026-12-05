import type { Metadata } from "next";

import { getTendencias } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/layout/page-header";
import { PainelTendencias } from "@/components/tendencias/painel-tendencias";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Tendências" };

export default function TendenciasPage() {
  const dados = getTendencias();
  return (
    <>
      <PageHeader
        titulo="Tendências"
        descricao={`Notícias de IA de ${dados.fontes.length} fontes, marcadas pelo potencial de virar gancho (1 a 5).`}
      >
        <Badge variant="outline" className="text-muted-foreground">
          Atualizado {formatDate(dados.atualizadoEm, { day: "2-digit", month: "short" })}
        </Badge>
      </PageHeader>
      <PainelTendencias dados={dados} />
    </>
  );
}
