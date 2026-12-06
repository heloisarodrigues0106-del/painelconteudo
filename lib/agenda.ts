import { read, write } from "@/lib/store";
import { igReady, publishReel } from "@/lib/instagram";
export type A = { id: number; tema: string; quando: string; plataformas: string[]; legenda: string; videoUrl?: string; status?: "publicado" | "erro"; detalhe?: string };
export async function publishItem(id: number) {
  const all = await read<A[]>("agenda", []);
  const a = all.find((x) => x.id === id);
  if (!a || a.status === "publicado") return;
  try {
    if (!igReady()) throw new Error("Faltam IG_ACCESS_TOKEN e IG_USER_ID");
    if (!a.plataformas.includes("Instagram")) throw new Error("Item sem Instagram");
    if (!a.videoUrl) throw new Error("Falta o link público do vídeo");
    a.detalhe = await publishReel(a.videoUrl, a.legenda); a.status = "publicado";
  } catch (e) { a.status = "erro"; a.detalhe = (e as Error).message; }
  await write("agenda", all);
}
export async function publishDue() {
  const all = await read<A[]>("agenda", []);
  const due = all.filter((a) => !a.status && a.plataformas.includes("Instagram") && new Date(a.quando) <= new Date());
  for (const a of due) await publishItem(a.id);
  return due.length;
}
