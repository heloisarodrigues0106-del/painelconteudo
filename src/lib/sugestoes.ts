import type { EntradaCalendario, Sugestao } from "./types";
import { ROTULO_FORMATO } from "./calendario";

/** Roteiro em texto corrido, para copiar para o app de anotações ou teleprompter. */
export function roteiroComoTexto(s: Sugestao) {
  const cenas = s.roteiro
    .map((c) => `[${c.marcador}]\nFALA: ${c.fala}\nNA TELA: ${c.naTela}`)
    .join("\n\n");
  return [
    s.titulo.toUpperCase(),
    `${ROTULO_FORMATO[s.formato]} · ${s.duracao}`,
    "",
    `GANCHO: ${s.gancho}`,
    `ÂNGULO: ${s.angulo}`,
    "",
    cenas,
    "",
    `CTA: ${s.cta}`,
  ].join("\n");
}

export const idNoCalendario = (s: Sugestao) => `sug-${s.id}`;

/** Converte a sugestão numa entrada do Calendário de conteúdo. */
export function paraCalendario(s: Sugestao): EntradaCalendario {
  return {
    id: idNoCalendario(s),
    data: s.dataSugerida,
    titulo: s.titulo,
    gancho: s.gancho,
    angulo: s.angulo,
    formato: s.formato,
    plataformas: s.plataformas,
    status: "roteirizado",
    origem: "sugestões",
    roteiro: roteiroComoTexto(s),
  };
}
