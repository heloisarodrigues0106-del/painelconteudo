"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Estado salvo no localStorage do navegador.
 * Usado SÓ para o que você cria pela interface (posts agendados, sugestões mandadas ao calendário).
 * Os dados-base continuam vindo de src/data/*.json, assim atualizações feitas
 * pelo /roteiro ou pela coleta semanal nunca ficam escondidas por um cache velho.
 */
const cache = new Map<string, unknown>();
const ouvintes = new Map<string, Set<() => void>>();

function ler<T>(chave: string, inicial: T): T {
  if (cache.has(chave)) return cache.get(chave) as T;
  let valor = inicial;
  try {
    const bruto = window.localStorage.getItem(chave);
    if (bruto) valor = JSON.parse(bruto) as T;
  } catch {
    // localStorage indisponível ou JSON corrompido: segue com o inicial
  }
  cache.set(chave, valor);
  return valor;
}

export function usePersistedState<T>(chave: string, inicial: T) {
  const subscribe = useCallback(
    (cb: () => void) => {
      const set = ouvintes.get(chave) ?? new Set();
      set.add(cb);
      ouvintes.set(chave, set);
      return () => set.delete(cb);
    },
    [chave],
  );

  const valor = useSyncExternalStore(
    subscribe,
    () => ler(chave, inicial),
    () => inicial,
  );

  const setValor = useCallback(
    (proximo: T | ((anterior: T) => T)) => {
      const anterior = ler(chave, inicial);
      const novo = typeof proximo === "function" ? (proximo as (a: T) => T)(anterior) : proximo;
      cache.set(chave, novo);
      try {
        window.localStorage.setItem(chave, JSON.stringify(novo));
      } catch {
        // sem espaço ou modo privado: mantém só em memória
      }
      ouvintes.get(chave)?.forEach((l) => l());
    },
    [chave, inicial],
  );

  return [valor, setValor] as const;
}
