"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, CalendarDays, Lightbulb, Newspaper, Send } from "lucide-react";
import { cn } from "@/lib/utils";
const nav = [["/sugestoes", "Sugestões de conteúdo", "sugestões", Lightbulb], ["/metricas", "Métricas", "métricas", BarChart3], ["/agendador", "Agendador", "agendador", Send], ["/calendario", "Calendário de conteúdo", "calendário", CalendarDays], ["/tendencias", "Tendências", "tendências", Newspaper]] as const;
const handle = "@heloisarodrigues.adv";
const useOculto = () => usePathname() === "/login";

export function Sidebar() {
  const path = usePathname();
  if (useOculto()) return null;
  return (
    <aside className="hidden w-60 shrink-0 border-r border-border p-4 md:block">
      <div className="mb-6 font-display text-lg font-extrabold tracking-tight">{handle}</div>
      <nav className="flex flex-col gap-1">
        {nav.map(([href, label]) => (
          <Link key={href} href={href} className={cn("rounded-md px-3 py-2 text-sm lowercase text-muted-foreground hover:bg-muted", path.startsWith(href) && "bg-primary/20 text-foreground")}>{label}</Link>
        ))}
      </nav>
    </aside>
  );
}
export function MobileHeader() {
  if (useOculto()) return null;
  return <div className="border-b border-border px-4 pb-3 pt-[calc(env(safe-area-inset-top)+0.75rem)] font-display font-extrabold tracking-tight md:hidden">{handle}</div>;
}
export function BottomNav() {
  const path = usePathname();
  if (useOculto()) return null;
  return (
    <nav aria-label="principal" className="fixed inset-x-0 bottom-0 z-10 flex border-t border-border bg-background pb-[env(safe-area-inset-bottom)] md:hidden">
      {nav.map(([href, , curto, Icon]) => (
        <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined}
          className={cn("flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px]", path.startsWith(href) ? "text-rose" : "text-muted-foreground")}>
          <Icon size={20} aria-hidden />{curto}
        </Link>
      ))}
    </nav>
  );
}
