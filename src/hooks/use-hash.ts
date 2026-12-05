"use client";

import { useSyncExternalStore } from "react";

const ler = () => window.location.hash.slice(1);
const inscrever = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

/**
 * O #nome atual da URL (sem o #), ou `padrao` se não houver.
 * No servidor não existe hash: devolve `padrao` e o navegador corrige ao hidratar.
 */
export function useHash(padrao: string) {
  const hash = useSyncExternalStore(inscrever, ler, () => "");
  return hash || padrao;
}
