/**
 * Camada de dados. Hoje lê JSON local (src/data); amanhã pode ler de uma API
 * ou banco sem mudar as páginas — basta manter as assinaturas abaixo.
 */
import type {
  Concorrentes,
  EntradaCalendario,
  Gancho,
  Metricas,
  PostAgendado,
  Sugestoes,
  Tendencias,
} from "./types";

import ganchosJson from "@/data/ganchos.json";
import metricasJson from "@/data/metricas.json";
import concorrentesJson from "@/data/concorrentes.json";
import agendadosJson from "@/data/agendados.json";
import calendarioJson from "@/data/calendario.json";
import tendenciasJson from "@/data/tendencias.json";
import sugestoesJson from "@/data/sugestoes.json";

export const getGanchos = () => ganchosJson as Gancho[];
export const getMetricas = () => metricasJson as Metricas;
export const getConcorrentes = () => concorrentesJson as Concorrentes;
export const getAgendados = () => agendadosJson as PostAgendado[];
export const getCalendario = () => calendarioJson as EntradaCalendario[];
export const getTendencias = () => tendenciasJson as Tendencias;
export const getSugestoes = () => sugestoesJson as Sugestoes;
