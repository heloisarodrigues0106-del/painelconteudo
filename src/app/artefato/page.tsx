import type { Metadata } from "next";

import { PainelUnico } from "@/components/layout/painel-unico";
import SugestoesPage from "../(painel)/sugestoes/page";
import GanchosPage from "../(painel)/ganchos/page";
import MetricasPage from "../(painel)/metricas/page";
import ConcorrentesPage from "../(painel)/concorrentes/page";
import AgendadorPage from "../(painel)/agendador/page";
import CalendarioPage from "../(painel)/calendario/page";
import TendenciasPage from "../(painel)/tendencias/page";

export const metadata: Metadata = { title: "Painel de Conteúdo", robots: { index: false } };

/**
 * Versão de página única do painel, para publicar como artefato no app do Claude.
 * Reaproveita as mesmas páginas; as chaves são os #nomes de cada uma.
 * Gerar e publicar: `npm run artefato` (ver CLAUDE.md).
 */
export default function ArtefatoPage() {
  return (
    <PainelUnico
      paginas={{
        sugestoes: <SugestoesPage />,
        ganchos: <GanchosPage />,
        metricas: <MetricasPage />,
        concorrentes: <ConcorrentesPage />,
        agendador: <AgendadorPage />,
        calendario: <CalendarioPage />,
        tendencias: <TendenciasPage />,
      }}
    />
  );
}
