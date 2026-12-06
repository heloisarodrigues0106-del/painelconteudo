import { revalidatePath } from "next/cache";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ask } from "@/lib/claude";
import { read, write } from "@/lib/store";
import { type A, publishItem } from "@/lib/agenda";
export const dynamic = "force-dynamic";
export const maxDuration = 180;
const PLATAFORMAS = ["Instagram", "TikTok", "YouTube Shorts", "LinkedIn"];
async function agendar(f: FormData) {
  "use server";
  const tema = String(f.get("tema"));
  const legenda = (await ask(`Escreva uma legenda curta e direta em português, com a voz de uma advogada que explica IA sem complicar, para um vídeo sobre: ${tema}. Termine com uma chamada para ação.`)) ?? "(configure ANTHROPIC_API_KEY para gerar a legenda)";
  const all = await read<A[]>("agenda", []);
  await write("agenda", [...all, { id: Date.now(), tema, quando: String(f.get("quando")), plataformas: f.getAll("plat").map(String), legenda, videoUrl: String(f.get("video") || "") }]);
  revalidatePath("/agendador");
}
async function publicar(f: FormData) { "use server"; await publishItem(Number(f.get("id"))); revalidatePath("/agendador"); }
export default async function Page() {
  const all = (await read<A[]>("agenda", [])).sort((a, b) => a.quando.localeCompare(b.quando));
  return (<div className="space-y-4"><h1 className="text-2xl font-semibold">Agendador</h1>
    <form action={agendar} className="space-y-2"><input name="tema" required placeholder="Tema do vídeo" className="w-full rounded-md border border-border bg-card p-2 text-sm" />
      <input name="video" type="url" placeholder="Link público do vídeo (.mp4), necessário para publicar no Instagram" className="w-full rounded-md border border-border bg-card p-2 text-sm" />
      <input name="quando" type="datetime-local" required className="rounded-md border border-border bg-card p-2 text-sm" />
      <div className="flex gap-4 text-sm">{PLATAFORMAS.map((p) => <label key={p}><input type="checkbox" name="plat" value={p} defaultChecked={p === "Instagram"} className="mr-1" />{p}</label>)}</div>
      <p className="text-xs text-muted-foreground">Só o Instagram é publicado automaticamente. As outras plataformas ficam apenas na fila.</p><Button>Agendar e gerar legenda</Button></form>
    {all.map((a) => (<Card key={a.id} className="space-y-1"><div className="flex flex-wrap items-center gap-2"><span className="font-medium">{a.tema}</span><span className="text-sm text-muted-foreground">{a.quando.replace("T", " ")}</span>{a.plataformas.map((p) => <Badge key={p}>{p}</Badge>)}
      {a.status === "publicado" && <Badge className="bg-green-500/20 text-green-300">Publicado</Badge>}{a.status === "erro" && <Badge className="bg-red-500/20 text-red-300">Erro</Badge>}</div>
      <p className="text-sm text-muted-foreground">{a.legenda}</p>{a.status === "erro" && <p className="text-sm text-red-300">{a.detalhe}</p>}
      {a.status !== "publicado" && a.plataformas.includes("Instagram") && <form action={publicar}><input type="hidden" name="id" value={a.id} /><Button>Publicar agora no Instagram</Button></form>}</Card>))}</div>);
}
