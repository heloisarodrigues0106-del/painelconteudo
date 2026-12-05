"use client";

import { useState } from "react";
import { Plus, Wand2 } from "lucide-react";

import type { CategoriaGancho, Gancho, Plataforma } from "@/lib/types";
import { CATEGORIAS, rascunhoDeModelo } from "@/lib/ganchos";
import { LISTA_PLATAFORMAS, PLATAFORMAS } from "@/lib/plataformas";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { maiuscula } from "@/lib/utils";

const hoje = () => new Date().toISOString().slice(0, 10);

export function NovoGanchoDialog({ onSalvar }: { onSalvar: (g: Gancho) => void }) {
  const [aberto, setAberto] = useState(false);
  const [url, setUrl] = useState("");
  const [criador, setCriador] = useState("");
  const [plataforma, setPlataforma] = useState<Plataforma>("instagram");
  const [categoria, setCategoria] = useState<CategoriaGancho>("curiosidade");
  const [transcricao, setTranscricao] = useState("");
  const [modelo, setModelo] = useState("");

  const limpar = () => {
    setUrl("");
    setCriador("");
    setTranscricao("");
    setModelo("");
  };

  const salvar = () => {
    onSalvar({
      id: `local-${Date.now()}`,
      transcricao: transcricao.trim(),
      modelo: (modelo || rascunhoDeModelo(transcricao)).trim(),
      categoria,
      origem: { criador: criador.trim() || "@desconhecido", plataforma, url: url.trim(), views: 0 },
      salvoEm: hoje(),
      usos: 0,
      tags: [],
    });
    limpar();
    setAberto(false);
  };

  return (
    <Dialog open={aberto} onOpenChange={setAberto}>
      <DialogTrigger asChild>
        <Button>
          <Plus /> Salvar gancho
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Salvar gancho viral</DialogTitle>
          <DialogDescription>
            Cole o link e a fala de abertura. A transcrição automática do vídeo entra quando a integração estiver ligada
            (veja o CLAUDE.md).
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="g-url">Link do vídeo</Label>
            <Input id="g-url" placeholder="https://instagram.com/reel/..." value={url} onChange={(e) => setUrl(e.target.value)} />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="grid gap-2">
              <Label htmlFor="g-criador">Criador</Label>
              <Input id="g-criador" placeholder="@criador" value={criador} onChange={(e) => setCriador(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label>Plataforma</Label>
              <Select value={plataforma} onValueChange={(v) => setPlataforma(v as Plataforma)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {LISTA_PLATAFORMAS.map((p) => (
                    <SelectItem key={p} value={p}>
                      {PLATAFORMAS[p].nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Categoria</Label>
              <Select value={categoria} onValueChange={(v) => setCategoria(v as CategoriaGancho)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIAS.map((c) => (
                    <SelectItem key={c} value={c}>
                      {maiuscula(c)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="g-transcricao">Transcrição do gancho</Label>
            <Textarea
              id="g-transcricao"
              placeholder="O que a pessoa fala nos primeiros 3 segundos…"
              value={transcricao}
              onChange={(e) => setTranscricao(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="g-modelo">Modelo reutilizável</Label>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={!transcricao.trim()}
                onClick={() => setModelo(rascunhoDeModelo(transcricao))}
              >
                <Wand2 /> Gerar rascunho
              </Button>
            </div>
            <Textarea
              id="g-modelo"
              placeholder="Use [VARIÁVEIS] entre colchetes"
              value={modelo}
              onChange={(e) => setModelo(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setAberto(false)}>
            Cancelar
          </Button>
          <Button onClick={salvar} disabled={!transcricao.trim()}>
            Salvar no banco
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
