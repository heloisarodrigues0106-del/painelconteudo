import type { Plataforma } from "./types";
import { PLATAFORMAS } from "./plataformas";

/**
 * Gerador de legenda LOCAL e determinístico (sem IA, sem custo, funciona offline).
 * Monta: gancho → corpo a partir do ângulo → CTA pelo tom → hashtags por palavra-chave.
 * Ponto de troca: quando houver integração com um modelo de linguagem, substitua
 * `gerarLegenda` por uma chamada a uma rota /api/legenda mantendo a mesma assinatura.
 */

export type Tom = "direto" | "divertido" | "educativo";

export const TONS: Record<Tom, string> = {
  direto: "Direto ao ponto",
  divertido: "Leve e divertido",
  educativo: "Educativo",
};

const CTAS: Record<Tom, string[]> = {
  direto: ["Salva pra usar depois.", "Manda pra quem precisa ver isso."],
  divertido: ["Marca aquele colega que ainda faz tudo na mão 😅", "Comenta 🔥 se você vai testar hoje."],
  educativo: ["Salva este post e volta nele quando for aplicar.", "Ficou alguma dúvida? Me pergunta nos comentários."],
};

const ABERTURAS: Record<Tom, string> = {
  direto: "Sem enrolação:",
  divertido: "Prepara que lá vem:",
  educativo: "Vou te explicar:",
};

const HASHTAGS: [RegExp, string][] = [
  [/\b(ia|intelig[eê]ncia artificial|chatgpt|modelo|agente)/i, "#inteligenciaartificial"],
  [/prompt/i, "#prompts"],
  [/automa/i, "#automação"],
  [/(jurisprud|julgado|stj|stf|tribunal|senten[cç]a)/i, "#direito"],
  [/(contrato|cl[aá]usula)/i, "#contratos"],
  [/\b(oab|exame da ordem)/i, "#oab"],
  [/(lgpd|dados pessoais|sigilo|privacidade)/i, "#lgpd"],
  [/(iniciante|come[cç]ando|primeiro prompt)/i, "#iniciantes"],
  [/(legal engineer|legal ops|lawtech|engenharia jur)/i, "#legalengineer"],
  [/(produtiv|tempo|rotina|horas)/i, "#produtividade"],
  [/(ferramenta|app|site)/i, "#ferramentasdeia"],
  [/(golpe|seguran)/i, "#segurançadigital"],
];

const HASHTAGS_BASE = ["#iaparaadvogados", "#advocacia", "#ia"];

export function sugerirHashtags(texto: string) {
  const achadas = HASHTAGS.filter(([re]) => re.test(texto)).map(([, h]) => h);
  return Array.from(new Set([...achadas, ...HASHTAGS_BASE])).slice(0, 6);
}

export function gerarLegenda({
  titulo,
  gancho,
  angulo,
  tom,
}: {
  titulo: string;
  gancho: string;
  angulo: string;
  tom: Tom;
}) {
  const primeira = (gancho || titulo).trim();
  const a = angulo.trim().replace(/\.$/, "");
  const corpo = a
    ? `${ABERTURAS[tom]} ${a.charAt(0).toLowerCase()}${a.slice(1)}.`
    : `${ABERTURAS[tom]} tudo o que você precisa saber sobre ${titulo.trim().toLowerCase() || "isso"} em menos de um minuto.`;
  const cta = CTAS[tom][(primeira.length + angulo.length) % CTAS[tom].length];
  const tags = sugerirHashtags([titulo, gancho, angulo].join(" "));
  return `${primeira} 👇\n\n${corpo}\n\n${cta}\n\n${tags.join(" ")}`;
}

/**
 * Adapta a legenda ao limite de cada plataforma: corta hashtags excedentes
 * e, se ainda passar do limite, encurta o texto (YouTube Shorts usa só a 1ª linha como título).
 */
export function adaptarLegenda(legenda: string, plataforma: Plataforma) {
  const { limiteLegenda, maxHashtags } = PLATAFORMAS[plataforma];
  const tags = legenda.match(/#[\p{L}\p{N}_]+/gu) ?? [];
  let texto = legenda.replace(/#[\p{L}\p{N}_]+/gu, "").replace(/\n{3,}/g, "\n\n").trim();

  if (plataforma === "youtube") texto = texto.split("\n")[0].replace(" 👇", "");

  const tagsTexto = tags.slice(0, maxHashtags).join(" ");
  const reservado = tagsTexto ? tagsTexto.length + 2 : 0;
  if (texto.length + reservado > limiteLegenda) {
    texto = texto.slice(0, Math.max(0, limiteLegenda - reservado - 1)).trimEnd() + "…";
  }
  return tagsTexto ? `${texto}\n\n${tagsTexto}`.slice(0, limiteLegenda) : texto;
}
