import type { Metadata } from "next";
import { Sparkles } from "lucide-react";

import { getCalendario } from "@/lib/data";
import { PageHeader } from "@/components/layout/page-header";
import { Calendario } from "@/components/calendario/calendario";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Calendário de conteúdo" };

export default function CalendarioPage() {
  const entradas = getCalendario();
  const doRoteiro = entradas.filter((e) => e.origem === "/roteiro").length;
  return (
    <>
      <PageHeader
        titulo="Calendário de conteúdo"
        descricao={
          <>
            Preenchido pelo <code className="text-foreground">/roteiro</code> no Claude Code, com gancho e ângulo de cada
            conteúdo. Clique num item para ver os detalhes.
          </>
        }
      >
        <Badge variant="brand">
          <Sparkles /> {doRoteiro} de {entradas.length} vieram do /roteiro
        </Badge>
      </PageHeader>
      <Calendario entradas={entradas} />
    </>
  );
}
