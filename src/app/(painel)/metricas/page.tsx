import type { Metadata } from "next";
import { Bookmark, Eye, Flame, UserPlus } from "lucide-react";

import { getMetricas } from "@/lib/data";
import { bombou, FATOR_BOMBOU, fatorMedia, resumoSemana } from "@/lib/metricas";
import { formatCompact, formatDate, formatNumber } from "@/lib/utils";
import { PageHeader } from "@/components/layout/page-header";
import { StatCard } from "@/components/metricas/stat-card";
import { GraficoSemana } from "@/components/metricas/grafico-semana";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const metadata: Metadata = { title: "Métricas" };

export default function MetricasPage() {
  const m = getMetricas();
  const { atual, anterior, totais, inicio, fim } = resumoSemana(m);
  const media = m.mediaViewsPorReel4Semanas;
  const reels = [...m.reels].sort((a, b) => b.views - a.views);
  const qtdBombou = reels.filter((r) => bombou(r, media)).length;

  return (
    <>
      <PageHeader
        titulo="Métricas"
        descricao={`Semana de ${formatDate(inicio)} a ${formatDate(fim)} · comparada à semana anterior`}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard titulo="Views" valor={formatCompact(totais.views.atual)} delta={totais.views.delta} detalhe="vs. semana anterior" icon={Eye} />
        <StatCard
          titulo="Salvamentos"
          valor={formatCompact(totais.salvamentos.atual)}
          delta={totais.salvamentos.delta}
          detalhe="vs. semana anterior"
          icon={Bookmark}
        />
        <StatCard
          titulo="Novos seguidores"
          valor={formatNumber(totais.novosSeguidores.atual)}
          delta={totais.novosSeguidores.delta}
          detalhe="vs. semana anterior"
          icon={UserPlus}
        />
        <StatCard
          titulo="Reels que bombaram"
          valor={`${qtdBombou} de ${reels.length}`}
          detalhe={`≥ ${FATOR_BOMBOU}× sua média (${formatCompact(media)} views)`}
          icon={Flame}
          destaque
        />
      </div>

      <div className="mt-6">
        <GraficoSemana atual={atual} anterior={anterior} />
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Reels da semana</CardTitle>
          <CardDescription>
            Bombou = pelo menos {FATOR_BOMBOU}× a sua média de views por Reel nas últimas 4 semanas.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reel</TableHead>
                <TableHead>Publicado</TableHead>
                <TableHead className="text-right">Views</TableHead>
                <TableHead className="text-right">× média</TableHead>
                <TableHead className="text-right">Salvamentos</TableHead>
                <TableHead className="text-right">Compart.</TableHead>
                <TableHead className="text-right">Seguidores</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reels.map((r) => {
                const b = bombou(r, media);
                return (
                  <TableRow key={r.id} className={b ? "bg-brand-soft hover:bg-brand-soft" : undefined}>
                    <TableCell className="max-w-[22rem]">
                      <div className="flex items-center gap-2">
                        <a href={r.url} target="_blank" rel="noreferrer" className="truncate font-medium hover:underline">
                          {r.titulo}
                        </a>
                        {b && (
                          <Badge variant="brand">
                            <Flame /> Bombou
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(r.publicadoEm)}</TableCell>
                    <TableCell className="text-right font-medium tabular-nums">{formatNumber(r.views)}</TableCell>
                    <TableCell className="text-right tabular-nums">{fatorMedia(r, media).toFixed(1).replace(".", ",")}×</TableCell>
                    <TableCell className="text-right tabular-nums">{formatNumber(r.salvamentos)}</TableCell>
                    <TableCell className="text-right tabular-nums">{formatNumber(r.compartilhamentos)}</TableCell>
                    <TableCell className="text-right tabular-nums">+{formatNumber(r.novosSeguidores)}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
