import { promises as fs } from "fs";
import path from "path";
// Na Vercel (SUPABASE_URL definido) os dados ficam na tabela kv do Supabase; local, em data/*.json.
const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_KEY;
const head = { apikey: key ?? "", Authorization: `Bearer ${key}`, "content-type": "application/json" };
const file = (n: string) => path.join(process.cwd(), "data", `${n}.json`);

export async function read<T>(n: string, fallback: T): Promise<T> {
  if (url) {
    const r = await fetch(`${url}/rest/v1/kv?key=eq.${encodeURIComponent(n)}&select=value`, { headers: head, cache: "no-store" });
    if (!r.ok) throw new Error(`Supabase ${r.status} ao ler ${n}`); // não devolve o padrão: evitaria sobrescrever dados numa falha
    return ((await r.json())[0]?.value ?? fallback) as T;
  }
  try { return JSON.parse(await fs.readFile(file(n), "utf8")); } catch { return fallback; }
}
export async function write(n: string, v: unknown) {
  if (url) {
    const r = await fetch(`${url}/rest/v1/kv?on_conflict=key`, { method: "POST", headers: { ...head, Prefer: "resolution=merge-duplicates" }, body: JSON.stringify({ key: n, value: v, updated_at: new Date().toISOString() }) });
    if (!r.ok) throw new Error(`Supabase ${r.status} ao gravar ${n}: ${await r.text()}`);
    return;
  }
  await fs.mkdir(path.dirname(file(n)), { recursive: true });
  await fs.writeFile(file(n), JSON.stringify(v, null, 2));
}
