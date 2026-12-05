import {
  BarChart3,
  CalendarDays,
  Lightbulb,
  Newspaper,
  Send,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  titulo: string;
  descricao: string;
  icon: LucideIcon;
}

/**
 * Ordem do menu: Sugestões primeiro (é a entrega principal da semana),
 * depois as demais na ordem em que foram pedidas.
 */
export const NAV: NavItem[] = [
  { href: "/sugestoes", titulo: "Sugestões de conteúdo", descricao: "Pautas pesquisadas, já roteirizadas", icon: Lightbulb },
  { href: "/metricas", titulo: "Métricas", descricao: "Views, salvamentos, seguidores e o que bombou", icon: BarChart3 },
  { href: "/agendador", titulo: "Agendador", descricao: "Agende em várias plataformas com um clique", icon: Send },
  { href: "/calendario", titulo: "Calendário de conteúdo", descricao: "Preenchido pelo /roteiro", icon: CalendarDays },
  { href: "/tendencias", titulo: "Tendências", descricao: "Notícias de IA com potencial de gancho", icon: Newspaper },
];
