"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useState } from "react";

import { useHash } from "@/hooks/use-hash";

import { NAV } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

function Perfil() {
  const inicial = siteConfig.handle.replace("@", "").charAt(0).toUpperCase() || "@";
  return (
    <div className="flex items-center gap-3 px-3 py-4">
      <div
        aria-hidden
        className="bg-primary text-primary-foreground flex size-10 shrink-0 items-center justify-center rounded-full text-base font-bold"
      >
        {inicial}
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold">{siteConfig.handle}</p>
        <p className="text-muted-foreground truncate text-xs">{siteConfig.name}</p>
      </div>
    </div>
  );
}

/**
 * "rotas": cada página é uma URL (/metricas…) — o app normal.
 * "hash": todas as páginas num documento só, trocadas por #metricas… —
 * a versão publicada como artefato no app do Claude (ver CLAUDE.md).
 */
export type ModoNavegacao = "rotas" | "hash";

/** Página inicial: Métricas (é o que se olha primeiro na semana). */
export const PAGINA_INICIAL = "metricas";

function Navegacao({ onNavigate, modo }: { onNavigate?: () => void; modo: ModoNavegacao }) {
  const pathname = usePathname();
  const hash = useHash(PAGINA_INICIAL);
  return (
    <nav aria-label="Páginas do painel" className="flex flex-col gap-1 px-2">
      {NAV.map(({ href, titulo, icon: Icon }) => {
        const ativo =
          modo === "hash" ? hash === href.slice(1) : pathname === href || pathname.startsWith(href + "/");
        const Comp = modo === "hash" ? "a" : Link;
        return (
          <Comp
            key={href}
            href={modo === "hash" ? `#${href.slice(1)}` : href}
            onClick={onNavigate}
            aria-current={ativo ? "page" : undefined}
            className={cn(
              "group relative flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              ativo
                ? "bg-brand-soft text-foreground"
                : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
            )}
          >
            {ativo && <span aria-hidden className="bg-primary absolute inset-y-1.5 left-0 w-1 rounded-r-full" />}
            <Icon className={cn("size-4 shrink-0", ativo && "text-brand")} />
            <span className="truncate">{titulo}</span>
          </Comp>
        );
      })}
    </nav>
  );
}

function Rodape() {
  return (
    <div className="text-muted-foreground mt-auto px-5 py-4 text-xs leading-relaxed">
      <span className="bg-warning/15 text-warning rounded px-1.5 py-0.5 font-medium">Dados de exemplo</span>
      <p className="mt-2">Troque o @ e a cor em <code className="text-foreground">src/config/site.ts</code>.</p>
    </div>
  );
}

/** Barra lateral fixa no desktop. */
export function Sidebar({ modo = "rotas" }: { modo?: ModoNavegacao }) {
  return (
    <aside className="bg-sidebar border-sidebar-border sticky top-0 hidden h-svh w-64 shrink-0 flex-col border-r lg:flex">
      <Perfil />
      <div className="border-sidebar-border mx-3 mb-3 border-t" />
      <Navegacao modo={modo} />
      <Rodape />
    </aside>
  );
}

/** Topo com botão de menu no celular/tablet. */
export function MobileHeader({ modo = "rotas" }: { modo?: ModoNavegacao }) {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="bg-sidebar/95 border-sidebar-border sticky top-0 z-40 flex h-14 items-center gap-3 border-b px-4 backdrop-blur lg:hidden">
      <Sheet open={aberto} onOpenChange={setAberto}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Abrir menu">
            <Menu />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="gap-0 p-0">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <Perfil />
          <div className="border-sidebar-border mx-3 mb-3 border-t" />
          <Navegacao modo={modo} onNavigate={() => setAberto(false)} />
          <Rodape />
        </SheetContent>
      </Sheet>
      <span className="text-sm font-semibold">{siteConfig.handle}</span>
    </header>
  );
}
