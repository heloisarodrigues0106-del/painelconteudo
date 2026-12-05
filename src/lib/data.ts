/**
 * Camada de dados. Hoje lê JSON local (src/data); amanhã pode ler de uma API
 * ou banco sem mudar as páginas — basta manter as assinaturas abaixo.
 */
import type {
  EntradaCalendario,
  Metricas,
  PostAgendado,
  Sugestoes,
  Tendencias,
} from "./types";

import metricasJson from "@/data/metricas.json";
import agendadosJson from "@/data/agendados.json";
import calendarioJson from "@/data/calendario.json";
import tendenciasJson from "@/data/tendencias.json";
import sugestoesJson from "@/data/sugestoes.json";

export const getMetricas = () => metricasJson as Metricas;
export const getAgendados = () => agendadosJson as PostAgendado[];
export const getCalendario = () => calendarioJson as EntradaCalendario[];
export const getTendencias = () => tendenciasJson as Tendencias;
export const getSugestoes = () => sugestoesJson as Sugestoes;
