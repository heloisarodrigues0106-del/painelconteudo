import { cn } from "@/lib/utils";

const ROTULO: Record<number, string> = { 5: "Altíssimo", 4: "Alto", 3: "Médio", 2: "Baixo", 1: "Muito baixo" };

/** Medidor discreto de 5 segmentos + "4/5 · Alto" em texto (nunca só cor). */
export function PotencialGancho({ valor, compacto = false }: { valor: 1 | 2 | 3 | 4 | 5; compacto?: boolean }) {
  return (
    <div className="flex items-center gap-2" aria-label={`Potencial de gancho ${valor} de 5: ${ROTULO[valor]}`}>
      <div className="flex gap-0.5" aria-hidden>
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={cn("h-3 w-1.5 rounded-sm", i <= valor ? "bg-brand" : "bg-muted")} />
        ))}
      </div>
      <span className="text-xs font-medium tabular-nums">
        {valor}/5{!compacto && <span className="text-muted-foreground font-normal"> · {ROTULO[valor]}</span>}
      </span>
    </div>
  );
}
