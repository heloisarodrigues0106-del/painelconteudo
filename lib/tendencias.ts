import dados from "@/pesquisa/tendencias.json";

// Notícias conferidas à mão (link direto e data confirmada), regravadas pelo /sugestoes junto com as pautas.
export type Fonte = { id: string; nome: string; url: string; idioma: string };
export type Noticia = {
  id: string; fonteId: string; titulo: string; resumo: string; url: string; publicadoEm: string;
  potencialGancho: number; motivo: string; ganchoSugerido: string; tags: string[];
};
export type Tendencias = { atualizadoEm: string; fontes: Fonte[]; noticias: Noticia[] };

export const getTendencias = () => dados as Tendencias;
/** Maior potencial primeiro; empate, a mais recente. */
export const ordenar = (n: Noticia[]) => [...n].sort((a, b) => b.potencialGancho - a.potencialGancho || b.publicadoEm.localeCompare(a.publicadoEm));
