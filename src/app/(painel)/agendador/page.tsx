import type { Metadata } from "next";

import { getAgendados, getCalendario } from "@/lib/data";
import { PageHeader } from "@/components/layout/page-header";
import { Agendador } from "@/components/agendador/agendador";

export const metadata: Metadata = { title: "Agendador" };

export default function AgendadorPage() {
  return (
    <>
      <PageHeader
        titulo="Agendador"
        descricao="Agende em várias plataformas com um clique — a legenda é gerada sozinha e adaptada a cada rede."
      />
      <Agendador base={getAgendados()} calendario={getCalendario()} />
    </>
  );
}
