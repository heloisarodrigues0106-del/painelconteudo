"use client";

import { useEffect, type ReactNode } from "react";

import { useHash } from "@/hooks/use-hash";
import { MobileHeader, PAGINA_INICIAL, Sidebar } from "@/components/layout/sidebar";

/**
 * As seis páginas num documento só, trocadas pelo #nome da URL.
 * Usado pela rota /artefato, que é a versão publicada no app do Claude
 * (lá cada artefato é uma página única e só o #nome passa pela URL).
 */
export function PainelUnico({ paginas }: { paginas: Record<string, ReactNode> }) {
  const hash = useHash(PAGINA_INICIAL);
  const atual = hash in paginas ? hash : PAGINA_INICIAL;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [atual]);

  return (
    <div className="flex min-h-svh">
      <Sidebar modo="hash" />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileHeader modo="hash" />
        <main key={atual} className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          {paginas[atual]}
        </main>
      </div>
    </div>
  );
}
