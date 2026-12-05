"use client";

import { useCallback, useMemo } from "react";

import type { EntradaCalendario } from "@/lib/types";
import { usePersistedState } from "@/hooks/use-persisted-state";

const SEM_EXTRAS: EntradaCalendario[] = [];

/**
 * Calendário = entradas do JSON (escritas pelo /roteiro) + as que você
 * adicionou pela tela de Sugestões (salvas no navegador, chave painel:calendario-extras).
 */
export function useCalendario(base: EntradaCalendario[]) {
  const [extras, setExtras] = usePersistedState<EntradaCalendario[]>("painel:calendario-extras", SEM_EXTRAS);

  const entradas = useMemo(() => {
    const ids = new Set(base.map((e) => e.id));
    return [...base, ...extras.filter((e) => !ids.has(e.id))];
  }, [base, extras]);

  const adicionar = useCallback(
    (e: EntradaCalendario) => setExtras((prev) => (prev.some((x) => x.id === e.id) ? prev : [...prev, e])),
    [setExtras],
  );

  const remover = useCallback((id: string) => setExtras((prev) => prev.filter((x) => x.id !== id)), [setExtras]);

  const tem = useCallback((id: string) => entradas.some((e) => e.id === id), [entradas]);

  return { entradas, adicionar, remover, tem };
}
