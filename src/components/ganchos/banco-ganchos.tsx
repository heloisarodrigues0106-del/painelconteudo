"use client";

import { useMemo, useState } from "react";
import { Check, Copy, ExternalLink, Search } from "lucide-react";

import type { CategoriaGancho, Gancho } from "@/lib/types";
import { CATEGORIAS } from "@/lib/ganchos";
import { cn, formatCompact, formatDate, maiuscula } from "@/lib/utils";
import { usePersistedState } from "@/hooks/use-persisted-state";
import { PlataformaChip } from "@/components/plataforma-chip";
import { ModeloTexto } from "@/components/ganchos/modelo-texto";
import { NovoGanchoDialog } from "@/components/ganchos/novo-gancho-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Ordem = "recentes" | "views" | "usos";
const SEM_EXTRAS: Gancho[] = [];

function BotaoCopiar({ texto }: { texto: string }) {
  const [copiado, setCopiado] = useState(false);
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(texto);
          setCopiado(true);
          setTimeout(() => setCopiado(false), 1500);
        } catch {
          // navegador/moldura recusou a área de transferência: não faz nada
        }
      }}
    >
      {copiado ? <Check className="text-success" /> : <Copy />}
      {copiado ? "Copiado" : "Copiar modelo"}
    </Button>
  );
}

export function BancoGanchos({ base }: { base: Gancho[] }) {
  const [extras, setExtras] = usePersistedState<Gancho[]>("painel:ganchos-extras", SEM_EXTRAS);
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState<CategoriaGancho | "todas">("todas");
  const [ordem, setOrdem] = useState<Ordem>("recentes");

  const todos = useMemo(() => [...extras, ...base], [extras, base]);

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return todos
      .filter((g) => categoria === "todas" || g.categoria === categoria)
      .filter(
        (g) =>
          !q ||
          [g.transcricao, g.modelo, g.origem.criador, ...g.tags].some((t) => t.toLowerCase().includes(q)),
      )
      .sort((a, b) =>
        ordem === "views"
          ? b.origem.views - a.origem.views
          : ordem === "usos"
            ? b.usos - a.usos
            : b.salvoEm.localeCompare(a.salvoEm),
      );
  }, [todos, busca, categoria, ordem]);

  const contagem = (c: CategoriaGancho | "todas") =>
    c === "todas" ? todos.length : todos.filter((g) => g.categoria === c).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
          <Input
            aria-label="Buscar ganchos"
            placeholder="Buscar por palavra, criador ou tag…"
            className="pl-9"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
        <Select value={ordem} onValueChange={(v) => setOrdem(v as Ordem)}>
          <SelectTrigger className="w-full md:w-48" aria-label="Ordenar">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recentes">Salvos recentemente</SelectItem>
            <SelectItem value="views">Mais views no original</SelectItem>
            <SelectItem value="usos">Mais usados por mim</SelectItem>
          </SelectContent>
        </Select>
        <NovoGanchoDialog onSalvar={(g) => setExtras((prev) => [g, ...prev])} />
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
        {(["todas", ...CATEGORIAS] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategoria(c)}
            aria-pressed={categoria === c}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
              categoria === c
                ? "border-brand-border bg-brand-soft text-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-accent/50",
            )}
          >
            {c === "todas" ? "Todas" : maiuscula(c)} <span className="text-muted-foreground ml-1 tabular-nums">{contagem(c)}</span>
          </button>
        ))}
      </div>

      {filtrados.length === 0 ? (
        <p className="text-muted-foreground py-16 text-center text-sm">Nenhum gancho encontrado com esses filtros.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtrados.map((g) => (
            <Card key={g.id} className="gap-4">
              <CardHeader className="flex flex-wrap items-center gap-2">
                <Badge variant="brand">
                  {maiuscula(g.categoria)}
                </Badge>
                {g.tags.map((t) => (
                  <Badge key={t} variant="outline" className="text-muted-foreground">
                    #{t}
                  </Badge>
                ))}
                <span className="text-muted-foreground ml-auto text-xs">salvo {formatDate(g.salvoEm)}</span>
              </CardHeader>
              <CardContent className="space-y-3">
                <ModeloTexto modelo={g.modelo} />
                <blockquote className="text-muted-foreground border-l-2 pl-3 text-sm italic">“{g.transcricao}”</blockquote>
              </CardContent>
              <CardFooter className="mt-auto flex-wrap gap-x-3 gap-y-2 border-t pt-4 [.border-t]:pt-4">
                <PlataformaChip plataforma={g.origem.plataforma} />
                <span className="text-sm font-medium">{g.origem.criador}</span>
                {g.origem.views > 0 && (
                  <span className="text-muted-foreground text-xs">{formatCompact(g.origem.views)} views</span>
                )}
                <span className="text-muted-foreground text-xs">
                  · usado {g.usos}×
                </span>
                <div className="ml-auto flex items-center gap-1">
                  {g.origem.url && (
                    <Button variant="ghost" size="icon-sm" asChild>
                      <a href={g.origem.url} target="_blank" rel="noreferrer" aria-label="Abrir vídeo original">
                        <ExternalLink />
                      </a>
                    </Button>
                  )}
                  <BotaoCopiar texto={g.modelo} />
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
