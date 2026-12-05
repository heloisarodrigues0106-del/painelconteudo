import type { Plataforma } from "@/lib/types";
import { PLATAFORMAS } from "@/lib/plataformas";
import { cn } from "@/lib/utils";

/**
 * Chip de plataforma com sigla + nome acessível.
 * Sem logos de marca (o lucide-react removeu ícones de marcas; e siglas
 * mantêm o visual neutro e consistente).
 */
export function PlataformaChip({ plataforma, comNome = false, className }: { plataforma: Plataforma; comNome?: boolean; className?: string }) {
  const p = PLATAFORMAS[plataforma];
  return (
    <span
      title={p.nome}
      className={cn(
        "bg-muted text-muted-foreground inline-flex h-5 items-center gap-1 rounded px-1.5 text-[10px] font-semibold tracking-wide",
        className,
      )}
    >
      {p.sigla}
      {comNome ? <span className="font-medium tracking-normal">{p.nome}</span> : <span className="sr-only">{p.nome}</span>}
    </span>
  );
}
