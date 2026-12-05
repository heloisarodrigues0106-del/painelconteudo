import type { Metadata } from "next";
import { Search } from "lucide-react";

import { getCalendario, getGanchos, getSugestoes } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/layout/page-header";
import { PainelSugestoes } from "@/components/sugestoes/painel-sugestoes";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Sugestões de conteúdo" };

export default function SugestoesPage() {
  const dados = getSugestoes();
  const modelos = Object.fromEntries(getGanchos().map((g) => [g.id, g.modelo]));
  return (
    <>
      <PageHeader
        titulo="Sugestões de conteúdo"
        descricao={
          <>
            Pautas pesquisadas, já com gancho, roteiro, legenda e fontes. {dados.metodo}
          </>
        }
      >
        <Badge variant="outline" className="text-muted-foreground">
          <Search /> Pesquisa de {formatDate(dados.pesquisadoEm, { day: "2-digit", month: "2-digit", year: "numeric" })}
        </Badge>
      </PageHeader>
      <PainelSugestoes dados={dados} calendario={getCalendario()} modelos={modelos} />
    </>
  );
}
