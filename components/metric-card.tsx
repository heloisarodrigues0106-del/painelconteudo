"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";

type Serie = (number | null)[];
const JANELAS = [7, 30, 90] as const;
const soma = (a: Serie) => a.reduce<number>((s, v) => s + (v ?? 0), 0);

function Spark({ v, label }: { v: Serie; label: string }) {
  const nums = v.filter((x): x is number => x !== null);
  if (!nums.length) return <p className="py-4 text-sm text-muted-foreground">sem dados ainda</p>;
  const W = 240, H = 56, min = Math.min(...nums), span = Math.max(...nums) - min || 1;
  const x = (i: number) => (v.length > 1 ? 6 + (i / (v.length - 1)) * (W - 12) : W / 2);
  const y = (n: number) => H - 4 - ((n - min) / span) * (H - 10);
  let d = "";
  v.forEach((n, i) => {
    if (n === null) return;
    const novo = v[i - 1] == null, solo = novo && v[i + 1] == null;
    d += `${novo ? "M" : "L"}${x(i).toFixed(1)} ${y(n).toFixed(1)} ${solo ? "h0 " : ""}`;
  });
  const i = v.length - 1 - [...v].reverse().findIndex((n) => n !== null);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="w-full">
      <path d={d} fill="none" stroke="hsl(var(--rose))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={x(i)} cy={y(v[i]!)} r="4" fill="hsl(var(--primary))" stroke="hsl(var(--rose))" strokeWidth="2" />
    </svg>
  );
}

export function MetricCard({ titulo, serie }: { titulo: string; serie: Serie }) {
  const [n, setN] = useState<(typeof JANELAS)[number]>(30);
  const atual = serie.slice(-n), ant = serie.slice(-2 * n, -n);
  const comDados = atual.filter((v) => v !== null).length;
  const total = soma(atual), totalAnt = soma(ant);
  const comparavel = ant.length === n && ant.every((v) => v !== null) && comDados === n && totalAnt > 0;
  const delta = comparavel ? ((total - totalAnt) / totalAnt) * 100 : null;
  return (
    <div className="rounded-[24px] border border-border bg-card p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg">{titulo}</h2>
        <div role="group" aria-label={`período de ${titulo}`} className="flex gap-1">
          {JANELAS.map((j) => (
            <button key={j} aria-pressed={j === n} onClick={() => setN(j)}
              className={cn("rounded-full px-2.5 py-1 text-xs font-bold", j === n ? "bg-primary text-foreground" : "text-muted-foreground hover:bg-muted")}>{j} dias</button>
          ))}
        </div>
      </div>
      <p className="mt-3 font-serif text-5xl leading-none text-foreground">{total.toLocaleString("pt-BR")}</p>
      <p className="mb-2 mt-1 min-h-5 text-sm text-muted-foreground">
        {delta !== null ? `${delta >= 0 ? "+" : "−"}${Math.abs(delta).toFixed(0)}% em relação aos ${n} dias antes` : comDados < n ? `só ${comDados} de ${n} dias com dado` : " "}
      </p>
      <Spark v={atual} label={`${titulo} por dia, últimos ${n} dias`} />
    </div>
  );
}
