import dados from "@/pesquisa/sugestoes.json";
import type { Item } from "@/lib/calendario";

// Pesquisa real, regravada pelo /sugestoes (toda segunda, pela rotina agendada). Vai junto no deploy.
export type Formato = "reels" | "carrossel" | "shorts" | "stories" | "post" | "live";
export type Cena = { marcador: string; fala: string; naTela: string };
export type FonteSugestao = { titulo: string; veiculo: string; url: string; data?: string };
export type Sugestao = {
  id: string; titulo: string; pauta: string; porQueAgora: string; potencialGancho: number;
  formato: Formato; plataformas: string[]; dataSugerida: string; duracao: string;
  gancho: string; angulo: string; roteiro: Cena[]; cta: string; legenda: string;
  cuidados: string[]; fontes: FonteSugestao[]; tags: string[];
};
export type Sugestoes = { pesquisadoEm: string; periodo: { inicio: string; fim: string }; metodo: string; sugestoes: Sugestao[] };

export const getSugestoes = () => dados as Sugestoes;

export const FORMATO: Record<Formato, string> = { reels: "reels", carrossel: "carrossel", shorts: "shorts", stories: "stories", post: "post", live: "live" };
export const PLATAFORMA: Record<string, string> = { instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube Shorts", linkedin: "LinkedIn", threads: "Threads" };

/** Roteiro em texto corrido, para copiar para o app de anotações ou teleprompter. */
export function roteiroComoTexto(s: Sugestao) {
  const cenas = s.roteiro.map((c) => `[${c.marcador}]\nFALA: ${c.fala}\nNA TELA: ${c.naTela}`).join("\n\n");
  return [s.titulo.toUpperCase(), `${FORMATO[s.formato]} · ${s.duracao}`, "", `GANCHO: ${s.gancho}`, `ÂNGULO: ${s.angulo}`, "", cenas, "", `CTA: ${s.cta}`].join("\n");
}

/** A sugestão como item do Calendário de conteúdo (mesmo formato que o /roteiro grava). */
export const paraCalendario = (s: Sugestao): Item => ({
  data: s.dataSugerida, titulo: s.titulo, gancho: s.gancho, angulo: s.angulo, origem: "sugestões", roteiro: roteiroComoTexto(s),
});
