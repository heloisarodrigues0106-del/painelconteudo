import type { Plataforma } from "./types";

/**
 * Metadados por plataforma. Limites de legenda usados pelo agendador
 * para cortar/adaptar a legenda gerada.
 */
export const PLATAFORMAS: Record<
  Plataforma,
  { nome: string; sigla: string; limiteLegenda: number; maxHashtags: number }
> = {
  instagram: { nome: "Instagram", sigla: "IG", limiteLegenda: 2200, maxHashtags: 5 },
  tiktok: { nome: "TikTok", sigla: "TT", limiteLegenda: 2200, maxHashtags: 5 },
  youtube: { nome: "YouTube Shorts", sigla: "YT", limiteLegenda: 100, maxHashtags: 3 },
  linkedin: { nome: "LinkedIn", sigla: "IN", limiteLegenda: 3000, maxHashtags: 3 },
  threads: { nome: "Threads", sigla: "TH", limiteLegenda: 500, maxHashtags: 1 },
};

export const LISTA_PLATAFORMAS = Object.keys(PLATAFORMAS) as Plataforma[];
