import type { CategoriaGancho } from "./types";

export const CATEGORIAS: CategoriaGancho[] = [
  "curiosidade",
  "contraintuitivo",
  "lista",
  "história",
  "autoridade",
  "medo de perder",
  "desafio",
];

/**
 * Primeira versão automática do modelo a partir da transcrição:
 * troca números por [NÚMERO] e @menções por [PESSOA].
 * É só um ponto de partida — a ideia é você ajustar à mão
 * (ou, no futuro, pedir para a IA reescrever; ver CLAUDE.md).
 */
export function rascunhoDeModelo(transcricao: string) {
  return transcricao
    .replace(/@[\w.]+/g, "[PESSOA]")
    .replace(/\d+([.,]\d+)?\s*(mil|k|%)?/gi, (m) => (m.includes("%") ? "[PORCENTAGEM]" : "[NÚMERO]"))
    .trim();
}

/** Divide o modelo em partes para destacar as [VARIÁVEIS]. */
export function partesDoModelo(modelo: string) {
  return modelo.split(/(\[[^\]]+\])/g).filter(Boolean).map((texto) => ({
    texto,
    variavel: texto.startsWith("[") && texto.endsWith("]"),
  }));
}
