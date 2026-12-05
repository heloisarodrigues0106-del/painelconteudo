import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";

import { cn, formatDelta } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export function StatCard({
  titulo,
  valor,
  delta,
  detalhe,
  icon: Icon,
  destaque,
}: {
  titulo: string;
  valor: string;
  delta?: number;
  detalhe?: string;
  icon: LucideIcon;
  destaque?: boolean;
}) {
  const subiu = (delta ?? 0) >= 0;
  return (
    <Card className={cn("gap-3 px-5 py-5", destaque && "border-brand-border bg-brand-soft")}>
      <div className="text-muted-foreground flex items-center justify-between text-sm">
        <span>{titulo}</span>
        <Icon className={cn("size-4", destaque && "text-brand")} aria-hidden />
      </div>
      <p className="text-3xl font-semibold tracking-tight tabular-nums">{valor}</p>
      <div className="flex items-center gap-1.5 text-xs">
        {delta !== undefined && (
          <span className={cn("flex items-center gap-0.5 font-medium", subiu ? "text-success" : "text-destructive")}>
            {subiu ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
            {formatDelta(delta)}
          </span>
        )}
        {detalhe && <span className="text-muted-foreground">{detalhe}</span>}
      </div>
    </Card>
  );
}
