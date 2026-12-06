import { read, write } from "@/lib/store";
// origem: quem criou ("/roteiro" ou "sugestões"); roteiro: texto completo, quando veio das Sugestões.
export type Item = { data: string; titulo: string; gancho: string; angulo: string; pilar?: string; origem?: string; roteiro?: string };
export const lerCalendario = () => read<Item[]>("calendario", []);
const ok = (i: any): i is Item => i && /^\d{4}-\d{2}-\d{2}$/.test(i.data) && ["titulo", "gancho", "angulo"].every((k) => typeof i[k] === "string" && i[k].trim());
// Upsert por data + título, para o /roteiro poder rodar de novo sem duplicar.
export async function salvarItens(novos: unknown[]) {
  const validos = novos.filter(ok);
  const all = await lerCalendario();
  for (const n of validos) {
    const i = all.findIndex((x) => x.data === n.data && x.titulo === n.titulo);
    if (i >= 0) all[i] = n; else all.push(n);
  }
  await write("calendario", all);
  return { salvos: validos.length, ignorados: novos.length - validos.length };
}
