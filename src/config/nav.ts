import {
  BarChart3,
  CalendarDays,
  Flame,
  Lightbulb,
  Newspaper,
  Send,
  Users,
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
 * depois as seis páginas na ordem em que foram pedidas.
 */
export const NAV: NavItem[] = [
  { href: "/sugestoes", titulo: "Sugestões de conteúdo", descricao: "Pautas pesquisadas, já roteirizadas", icon: Lightbulb },
  { href: "/ganchos", titulo: "Banco de ganchos", descricao: "Ganchos virais transcritos e virados modelo", icon: Flame },
  { href: "/metricas", titulo: "Métricas", descricao: "Views, salvamentos, seguidores e o que bombou", icon: BarChart3 },
  { href: "/concorrentes", titulo: "Concorrentes", descricao: "Melhores Reels de quem você acompanha", icon: Users },
  { href: "/agendador", titulo: "Agendador", descricao: "Agende em várias plataformas com um clique", icon: Send },
  { href: "/calendario", titulo: "Calendário de conteúdo", descricao: "Preenchido pelo /roteiro", icon: CalendarDays },
  { href: "/tendencias", titulo: "Tendências", descricao: "Notícias de IA com potencial de gancho", icon: Newspaper },
];
