import type { DiaMetrica, Metricas, ReelMetrica } from "./types";

/**
 * Regra do "bombou": um Reel bombou quando teve pelo menos
 * FATOR_BOMBOU × a média de views por Reel das 4 semanas anteriores.
 */
export const FATOR_BOMBOU = 2;

export type ChaveMetrica = "views" | "salvamentos" | "novosSeguidores";

export const ROTULOS: Record<ChaveMetrica, string> = {
  views: "Views",
  salvamentos: "Salvamentos",
  novosSeguidores: "Novos seguidores",
};

const soma = (dias: DiaMetrica[], k: ChaveMetrica) => dias.reduce((t, d) => t + d[k], 0);

export function resumoSemana(m: Metricas) {
  const anterior = m.dias.slice(0, 7);
  const atual = m.dias.slice(7, 14);
  const chaves: ChaveMetrica[] = ["views", "salvamentos", "novosSeguidores"];
  const totais = Object.fromEntries(
    chaves.map((k) => {
      const a = soma(atual, k);
      const b = soma(anterior, k);
      return [k, { atual: a, anterior: b, delta: b ? (a - b) / b : 0 }];
    }),
  ) as Record<ChaveMetrica, { atual: number; anterior: number; delta: number }>;

  return { atual, anterior, totais, inicio: atual[0]?.data, fim: atual[atual.length - 1]?.data };
}

export function fatorMedia(reel: ReelMetrica, media: number) {
  return media ? reel.views / media : 0;
}

export function bombou(reel: ReelMetrica, media: number) {
  return fatorMedia(reel, media) >= FATOR_BOMBOU;
}
