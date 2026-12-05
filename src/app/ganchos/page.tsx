import type { Metadata } from "next";

import { getGanchos } from "@/lib/data";
import { PageHeader } from "@/components/layout/page-header";
import { BancoGanchos } from "@/components/ganchos/banco-ganchos";

export const metadata: Metadata = { title: "Banco de ganchos" };

export default function GanchosPage() {
  const ganchos = getGanchos();
  return (
    <>
      <PageHeader
        titulo="Banco de ganchos"
        descricao="Todo gancho viral que você salva, transcrito e transformado em modelo reutilizável."
      />
      <BancoGanchos base={ganchos} />
    </>
  );
}
