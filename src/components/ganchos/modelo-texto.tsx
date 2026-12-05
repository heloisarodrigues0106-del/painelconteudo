import { partesDoModelo } from "@/lib/ganchos";

/** Mostra o modelo com as [VARIÁVEIS] destacadas na cor da marca. */
export function ModeloTexto({ modelo }: { modelo: string }) {
  return (
    <p className="text-base leading-relaxed font-medium">
      {partesDoModelo(modelo).map((p, i) =>
        p.variavel ? (
          <span key={i} className="bg-brand-soft border-brand-border rounded border px-1 py-px text-[0.9em] font-semibold">
            {p.texto}
          </span>
        ) : (
          <span key={i}>{p.texto}</span>
        ),
      )}
    </p>
  );
}
