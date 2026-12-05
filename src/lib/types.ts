/**
 * Tipos de todos os dados do painel.
 * Os dados ficam em src/data/*.json e são lidos por src/lib/data.ts.
 * Se você (ou um comando como o /roteiro) editar um JSON, siga estes tipos.
 * Datas: sempre string ISO ("AAAA-MM-DD" ou "AAAA-MM-DDTHH:mm").
 */

export type Plataforma = "instagram" | "tiktok" | "youtube" | "linkedin" | "threads";

// ---------- Banco de ganchos ----------
export type CategoriaGancho =
  | "curiosidade"
  | "contraintuitivo"
  | "lista"
  | "história"
  | "autoridade"
  | "medo de perder"
  | "desafio";

export interface Gancho {
  id: string;
  /** Transcrição literal do gancho, como foi falado no vídeo original */
  transcricao: string;
  /** Versão reutilizável, com [VARIÁVEIS] entre colchetes */
  modelo: string;
  categoria: CategoriaGancho;
  origem: {
    criador: string;
    plataforma: Plataforma;
    url: string;
    views: number;
  };
  salvoEm: string;
  /** Quantas vezes você já usou esse modelo */
  usos: number;
  tags: string[];
}

// ---------- Métricas ----------
export interface DiaMetrica {
  data: string;
  views: number;
  salvamentos: number;
  novosSeguidores: number;
}

export interface ReelMetrica {
  id: string;
  titulo: string;
  publicadoEm: string;
  views: number;
  salvamentos: number;
  compartilhamentos: number;
  comentarios: number;
  novosSeguidores: number;
  url: string;
}

export interface Metricas {
  atualizadoEm: string;
  /** Média de views por Reel nas 4 semanas anteriores — base da regra "bombou" */
  mediaViewsPorReel4Semanas: number;
  /** 14 dias: 7 da semana anterior + 7 da semana atual, em ordem */
  dias: DiaMetrica[];
  /** Reels publicados na semana atual */
  reels: ReelMetrica[];
}

// ---------- Concorrentes ----------
export interface Criador {
  handle: string;
  nome: string;
  nicho: string;
  seguidores: number;
  /** Média de views por Reel do criador (base do "fator outlier") */
  mediaViews: number;
}

export interface ReelConcorrente {
  id: string;
  criador: string;
  gancho: string;
  formato: string;
  views: number;
  curtidas: number;
  comentarios: number;
  publicadoEm: string;
  url: string;
}

export interface Concorrentes {
  coletadoEm: string;
  semana: { inicio: string; fim: string };
  criadores: Criador[];
  reels: ReelConcorrente[];
}

// ---------- Agendador ----------
export type StatusPost = "rascunho" | "agendado" | "publicado" | "erro";

export interface PostAgendado {
  id: string;
  titulo: string;
  legenda: string;
  plataformas: Plataforma[];
  dataHora: string;
  status: StatusPost;
}

// ---------- Calendário ----------
export type FormatoConteudo = "reels" | "carrossel" | "shorts" | "stories" | "post" | "live";
export type StatusConteudo = "ideia" | "roteirizado" | "gravado" | "editado" | "agendado" | "publicado";

export interface EntradaCalendario {
  id: string;
  data: string;
  titulo: string;
  gancho: string;
  angulo: string;
  formato: FormatoConteudo;
  plataformas: Plataforma[];
  status: StatusConteudo;
  /** Quem criou a entrada: o comando /roteiro, a tela de Sugestões ou você */
  origem: "/roteiro" | "sugestões" | "manual";
  roteiro?: string;
}

// ---------- Tendências ----------
export interface Fonte {
  id: string;
  nome: string;
  url: string;
  idioma: "pt" | "en";
}

export interface Noticia {
  id: string;
  fonteId: string;
  titulo: string;
  resumo: string;
  url: string;
  publicadoEm: string;
  /** 1 a 5 — quanto essa notícia rende de gancho para o seu público */
  potencialGancho: 1 | 2 | 3 | 4 | 5;
  motivo: string;
  ganchoSugerido: string;
  tags: string[];
}

export interface Tendencias {
  atualizadoEm: string;
  fontes: Fonte[];
  noticias: Noticia[];
}

// ---------- Sugestões de conteúdo ----------
export interface CenaRoteiro {
  /** "0–3s" num vídeo, "Slide 1" num carrossel */
  marcador: string;
  /** O que você fala (ou o texto principal do slide) */
  fala: string;
  /** O que aparece na tela: texto, print, b-roll, gesto */
  naTela: string;
}

export interface FonteSugestao {
  titulo: string;
  veiculo: string;
  url: string;
  /** Data da publicação na fonte (ISO), quando confirmada */
  data?: string;
}

export interface Sugestao {
  id: string;
  titulo: string;
  /** A notícia/fato em 1–2 frases, como saiu nas fontes */
  pauta: string;
  /** Por que publicar agora (prazo de validade da pauta) */
  porQueAgora: string;
  potencialGancho: 1 | 2 | 3 | 4 | 5;
  formato: FormatoConteudo;
  plataformas: Plataforma[];
  dataSugerida: string;
  duracao: string;
  gancho: string;
  angulo: string;
  roteiro: CenaRoteiro[];
  cta: string;
  legenda: string;
  /** O que NÃO afirmar no vídeo: limites das fontes, coisas não confirmadas */
  cuidados: string[];
  fontes: FonteSugestao[];
  tags: string[];
  /** id do modelo do Banco de ganchos usado como base, se houver */
  ganchoBaseId?: string;
}

export interface Sugestoes {
  /** Quando a pesquisa foi feita (ISO) */
  pesquisadoEm: string;
  /** Período de notícias coberto pela pesquisa */
  periodo: { inicio: string; fim: string };
  /** Como a pesquisa foi feita, em uma frase (aparece na tela) */
  metodo: string;
  sugestoes: Sugestao[];
}
