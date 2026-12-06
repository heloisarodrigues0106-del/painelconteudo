"use server";
import { revalidatePath } from "next/cache";
import { salvarItens } from "@/lib/calendario";
import { getSugestoes, paraCalendario } from "@/lib/sugestoes";

// Grava pelo mesmo upsert do /roteiro (data + título): clicar duas vezes não duplica.
export async function adicionarAoCalendario(id: string) {
  const s = getSugestoes().sugestoes.find((x) => x.id === id);
  if (!s) return { ok: false, erro: "sugestão não encontrada" };
  try {
    await salvarItens([paraCalendario(s)]);
  } catch (e) {
    return { ok: false, erro: (e as Error).message };
  }
  revalidatePath("/sugestoes");
  revalidatePath("/calendario");
  return { ok: true };
}
