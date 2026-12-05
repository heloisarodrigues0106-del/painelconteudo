"use client";

import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from "recharts";
import type { NameType, ValueType } from "recharts/types/component/DefaultTooltipContent";

import type { DiaMetrica } from "@/lib/types";
import { ROTULOS, type ChaveMetrica } from "@/lib/metricas";
import { formatCompact, formatNumber } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DIAS_SEMANA = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
// Cinza-azulado neutro (5,3:1 sobre o cartão marinho); a diferença para "esta semana" também vem do tracejado
const COR_ANTERIOR = "oklch(0.66 0.02 255)";

interface Ponto {
  dia: string;
  atual: number;
  anterior: number;
  dataAtual: string;
  dataAnterior: string;
}

function Dica({ active, payload }: TooltipContentProps<ValueType, NameType>) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload as Ponto;
  const fmt = (iso: string) => iso.slice(8, 10) + "/" + iso.slice(5, 7);
  return (
    <div className="bg-popover rounded-md border px-3 py-2 text-xs shadow-md">
      <p className="mb-1.5 font-medium">{p.dia}</p>
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-2 gap-y-1">
        <span className="bg-brand size-2.5 rounded-full" />
        <span className="text-muted-foreground">Esta semana ({fmt(p.dataAtual)})</span>
        <span className="text-right font-medium tabular-nums">{formatNumber(p.atual)}</span>
        <span className="size-2.5 rounded-full" style={{ background: COR_ANTERIOR }} />
        <span className="text-muted-foreground">Semana anterior ({fmt(p.dataAnterior)})</span>
        <span className="text-right font-medium tabular-nums">{formatNumber(p.anterior)}</span>
      </div>
    </div>
  );
}

export function GraficoSemana({ atual, anterior }: { atual: DiaMetrica[]; anterior: DiaMetrica[] }) {
  const [chave, setChave] = useState<ChaveMetrica>("views");

  const dados: Ponto[] = atual.map((d, i) => ({
    dia: DIAS_SEMANA[i] ?? d.data,
    atual: d[chave],
    anterior: anterior[i]?.[chave] ?? 0,
    dataAtual: d.data,
    dataAnterior: anterior[i]?.data ?? "",
  }));

  return (
    <Card className="gap-4">
      <CardHeader className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div className="space-y-1.5">
          <CardTitle>{ROTULOS[chave]} por dia</CardTitle>
          <CardDescription>Esta semana comparada com a anterior, dia a dia</CardDescription>
        </div>
        <Tabs value={chave} onValueChange={(v) => setChave(v as ChaveMetrica)} className="w-full md:w-auto">
          <TabsList className="w-full md:w-fit">
            {(Object.keys(ROTULOS) as ChaveMetrica[]).map((k) => (
              <TabsTrigger key={k} value={k} className="text-xs sm:text-sm">
                {ROTULOS[k]}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent>
        {/* Legenda: 2 séries → sempre presente, identidade não depende só da cor */}
        <div className="text-muted-foreground mb-3 flex flex-wrap gap-4 text-xs">
          <span className="flex items-center gap-1.5">
            <span className="bg-brand h-0.5 w-4 rounded-full" /> Esta semana
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-0 w-4 border-t-2 border-dashed" style={{ borderColor: COR_ANTERIOR }} /> Semana anterior
          </span>
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dados} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="preenchimento-marca" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--brand)" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="var(--brand)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="var(--border)" />
              <XAxis
                dataKey="dia"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={48}
                tickFormatter={(v: number) => formatCompact(v)}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              />
              <Tooltip
                content={Dica}
                cursor={{ stroke: "var(--muted-foreground)", strokeWidth: 1, strokeDasharray: "3 3" }}
              />
              <Line
                type="monotone"
                dataKey="anterior"
                stroke={COR_ANTERIOR}
                strokeWidth={2}
                strokeDasharray="5 4"
                dot={false}
                activeDot={{ r: 4, fill: COR_ANTERIOR, stroke: "var(--card)", strokeWidth: 2 }}
                isAnimationActive={false}
              />
              <Area
                type="monotone"
                dataKey="atual"
                stroke="var(--brand)"
                strokeWidth={2}
                fill="url(#preenchimento-marca)"
                dot={false}
                activeDot={{ r: 5, fill: "var(--brand)", stroke: "var(--card)", strokeWidth: 2 }}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
