import { AlertTriangle, CheckCircle2, Clock, PencilLine } from "lucide-react";

import type { StatusPost } from "@/lib/types";
import { cn } from "@/lib/utils";

const MAPA: Record<StatusPost, { rotulo: string; icon: typeof Clock; classe: string }> = {
  agendado: { rotulo: "Agendado", icon: Clock, classe: "border-brand-border bg-brand-soft text-foreground" },
  publicado: { rotulo: "Publicado", icon: CheckCircle2, classe: "border-success/40 bg-success/10 text-success" },
  rascunho: { rotulo: "Rascunho", icon: PencilLine, classe: "text-muted-foreground" },
  erro: { rotulo: "Erro", icon: AlertTriangle, classe: "border-destructive/40 bg-destructive/10 text-destructive" },
};

/** Status sempre com ícone + texto (nunca só cor). */
export function StatusBadge({ status }: { status: StatusPost }) {
  const { rotulo, icon: Icon, classe } = MAPA[status];
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium", classe)}>
      <Icon className="size-3" /> {rotulo}
    </span>
  );
}
