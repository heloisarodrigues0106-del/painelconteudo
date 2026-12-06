import { cn } from "@/lib/utils";
const NIVEL = ["", "baixo", "baixo", "médio", "alto", "muito alto"];
/** Potencial de gancho de 1 a 5: medidor de 5 segmentos + o número em texto (não depende só da cor). */
export function Potencial({ valor, compacto }: { valor: number; compacto?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs text-muted-foreground" title={`potencial de gancho ${valor} de 5`}>
      <span className="flex gap-0.5" aria-hidden>
        {[1, 2, 3, 4, 5].map((i) => <span key={i} className={cn("h-2 w-3 rounded-sm", i <= valor ? "bg-rose" : "bg-muted")} />)}
      </span>
      <span className="font-bold text-foreground">{valor}/5</span>
      {!compacto && <span>· {NIVEL[valor]}</span>}
      <span className="sr-only">potencial de gancho</span>
    </span>
  );
}
