import type { FormatoConteudo, StatusConteudo } from "./types";

/** Etapas em ordem — é um funil, então a cor é uma rampa de UMA cor (a da marca). */
export const ETAPAS: StatusConteudo[] = ["ideia", "roteirizado", "gravado", "editado", "agendado", "publicado"];

export const ROTULO_ETAPA: Record<StatusConteudo, string> = {
  ideia: "Ideia",
  roteirizado: "Roteirizado",
  gravado: "Gravado",
  editado: "Editado",
  agendado: "Agendado",
  publicado: "Publicado",
};

/** Intensidade da cor da marca por etapa (rampa sequencial clara → forte). */
export const INTENSIDADE_ETAPA: Record<StatusConteudo, number> = {
  ideia: 12,
  roteirizado: 25,
  gravado: 40,
  editado: 55,
  agendado: 75,
  publicado: 100,
};

export const ROTULO_FORMATO: Record<FormatoConteudo, string> = {
  reels: "Reels",
  carrossel: "Carrossel",
  shorts: "Shorts",
  stories: "Stories",
  post: "Post",
  live: "Live",
};

export const MESES = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

export const DIAS_SEMANA = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

const p2 = (n: number) => String(n).padStart(2, "0");
export const isoDia = (a: number, m: number, d: number) => `${a}-${p2(m + 1)}-${p2(d)}`;

/** Grade do mês começando na segunda-feira; células vazias = null. */
export function gradeDoMes(ano: number, mes: number) {
  const primeiro = new Date(ano, mes, 1);
  const deslocamento = (primeiro.getDay() + 6) % 7; // segunda = 0
  const total = new Date(ano, mes + 1, 0).getDate();
  const celulas: (string | null)[] = Array(deslocamento).fill(null);
  for (let d = 1; d <= total; d++) celulas.push(isoDia(ano, mes, d));
  while (celulas.length % 7) celulas.push(null);
  return celulas;
}
