import { ask } from "@/lib/claude";
import { ig } from "@/lib/instagram";
import { read, write } from "@/lib/store";

const DAY = 864e5;
const JANELA = 91; // 90 dias completos + hoje (hoje fica fora dos gráficos)

export type Dia = { d: string; views: number | null; saves: number | null; directs: number | null; novos: number | null };
type Cache = { atualizado: number; dias: Dia[] };
type Base = { id: string; caption: string; permalink: string; views: number; saves: number; shares: number; comments: number; watch: number | null };
export type Reel = Base & { mult: number; bombou: boolean; motivo?: string };

const key = (t: number) => new Date(t).toISOString().slice(0, 10);
const inicio = (k: string) => Date.parse(`${k}T00:00:00Z`);
export const mediana = (a: number[]) => {
  if (!a.length) return 0;
  const s = [...a].sort((x, y) => x - y), m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

// Séries diárias de 90 dias. Dias passados ficam em data/metricas.json e só o que falta (ou o dia de hoje, a cada hora) é buscado.
async function series(id: string, avisos: string[]): Promise<Dia[]> {
  const cache = await read<Cache>("metricas", { atualizado: 0, dias: [] });
  const mapa = new Map(cache.dias.map((d) => [d.d, d]));
  const get = (k: string): Dia => mapa.get(k) ?? { d: k, views: null, saves: null, directs: null, novos: null };
  const keys = Array.from({ length: JANELA }, (_, i) => key(Date.now() - (JANELA - 1 - i) * DAY));

  if (Date.now() - cache.atualizado > 36e5) {
    // views e salvamentos: a API só devolve total por intervalo, então 1 chamada por dia
    const dia = async (k: string) => {
      const s = Math.floor(inicio(k) / 1000);
      const r = await ig(`${id}/insights`, { metric: "views,saves", metric_type: "total_value", period: "day", since: String(s), until: String(s + 86400) });
      const v = (n: string) => r.data.find((x: any) => x.name === n)?.total_value?.value ?? 0;
      mapa.set(k, { ...get(k), views: v("views"), saves: v("saves") });
    };
    const alvo = keys.filter((k) => get(k).views === null || k >= keys[keys.length - 2]);
    try { for (let i = 0; i < alvo.length; i += 8) await Promise.all(alvo.slice(i, i + 8).map(dia)); }
    catch (e) { avisos.push(`views e salvamentos: ${(e as Error).message}`); }

    // novos seguidores: a API só guarda os últimos 30 dias
    try {
      const r = await ig(`${id}/insights`, { metric: "follower_count", period: "day", since: String(Math.floor((Date.now() - 29 * DAY) / 1000)), until: String(Math.floor(Date.now() / 1000)) });
      for (const v of r.data[0]?.values ?? []) { const k = key(Date.parse(v.end_time) - DAY); mapa.set(k, { ...get(k), novos: v.value }); }
    } catch (e) { avisos.push(`novos seguidores: ${(e as Error).message}`); }

    // directs recebidos: contados nas mensagens das 50 conversas mais recentes (100 mensagens cada)
    try {
      const r = await ig(`${process.env.IG_PAGE_ID ?? id}/conversations`, { platform: "instagram", limit: "50", fields: "updated_time,messages.limit(100){created_time,from}" });
      const cont: Record<string, number> = {};
      let desde = r.data.length >= 50 ? Date.parse(r.data[r.data.length - 1].updated_time) : 0;
      for (const c of r.data) {
        const ms: any[] = c.messages?.data ?? [];
        if (ms.length >= 100) desde = Math.max(desde, Date.parse(ms[ms.length - 1].created_time));
        for (const m of ms) if (m.from?.id !== id) { const k = key(Date.parse(m.created_time)); cont[k] = (cont[k] ?? 0) + 1; }
      }
      for (const k of keys) if (inicio(k) >= desde) mapa.set(k, { ...get(k), directs: cont[k] ?? 0 });
    } catch (e) { avisos.push(`directs: ${(e as Error).message}`); }

    await write("metricas", { atualizado: Date.now(), dias: [...mapa.values()].sort((a, b) => a.d.localeCompare(b.d)).slice(-180) });
  }
  return keys.map(get);
}

const rotulo = { saves: "salvamentos", shares: "compartilhamentos", comments: "comentários" } as const;
const taxa = (r: Base, k: keyof typeof rotulo) => (r.views ? r[k] / r.views : 0);
const x1 = (n: number) => n.toFixed(1).replace(".", ",");

function sinais(r: Base, todos: Base[]) {
  const c: { nome: string; x: number }[] = (Object.keys(rotulo) as (keyof typeof rotulo)[]).map((k) => { const b = mediana(todos.map((t) => taxa(t, k))); return { nome: rotulo[k], x: b ? taxa(r, k) / b : 0 }; });
  const w = mediana(todos.filter((t) => t.watch != null).map((t) => t.watch!));
  if (r.watch != null && w) c.push({ nome: "tempo médio assistido", x: r.watch / w });
  return c.sort((a, b) => b.x - a.x);
}
const motivoNumerico = (r: Base, todos: Base[]) => {
  const t = sinais(r, todos)[0];
  return t && t.x >= 1.3 ? `${t.nome} ${x1(t.x)}x acima do seu normal` : "engajamento na média: o ganho veio de alcance";
};

async function motivos(top: Reel[], todos: Base[]) {
  const cache = await read<Record<string, string>>("metricas-motivos", {});
  let mudou = false;
  for (const r of top) {
    if (!cache[r.id]) {
      const s = sinais(r, todos).filter((x) => x.x > 0).map((x) => `${x.nome} ${x1(x.x)}x o normal`).join("; ");
      const out = await ask(`Reel de uma advogada que ensina IA sem complicar. Teve ${x1(r.mult)}x a mediana de views. Sinais: ${s || "sem dados"}. Legenda: "${r.caption.slice(0, 300)}". Em UMA linha, minúsculas, até 22 palavras, diga o que provavelmente fez estourar (gancho, tema ou formato). É uma hipótese: sem afirmar certeza, sem aspas.`).catch(() => null);
      if (out) { cache[r.id] = out.trim().split("\n")[0]; mudou = true; }
    }
    r.motivo = cache[r.id] ?? motivoNumerico(r, todos);
  }
  if (mudou) await write("metricas-motivos", cache);
}

async function reels(id: string): Promise<{ todos: Reel[]; mediana: number }> {
  const lim = Date.now() - 30 * DAY;
  const m = await ig(`${id}/media`, { fields: "caption,permalink,timestamp,media_product_type", limit: "50" });
  const lista = (m.data as any[]).filter((x) => x.media_product_type === "REELS" && Date.parse(x.timestamp) >= lim);
  const base: Base[] = await Promise.all(lista.map(async (x) => {
    let d: any[] = [];
    try { d = (await ig(`${x.id}/insights`, { metric: "views,saved,shares,comments,ig_reels_avg_watch_time" })).data; }
    catch { try { d = (await ig(`${x.id}/insights`, { metric: "views,saved" })).data; } catch {} }
    const v = (n: string) => d.find((i) => i.name === n)?.values?.[0]?.value ?? null;
    return { id: x.id, caption: x.caption ?? "", permalink: x.permalink, views: v("views") ?? 0, saves: v("saved") ?? 0, shares: v("shares") ?? 0, comments: v("comments") ?? 0, watch: v("ig_reels_avg_watch_time") };
  }));
  const med = mediana(base.map((r) => r.views));
  const todos: Reel[] = base.map((r) => ({ ...r, mult: med ? r.views / med : 0, bombou: med > 0 && r.views > 2 * med })).sort((a, b) => b.views - a.views);
  await motivos(todos.filter((r) => r.bombou).slice(0, 5), base);
  return { todos, mediana: med };
}

export async function getMetricas() {
  const id = process.env.IG_USER_ID!, avisos: string[] = [];
  const [dias, rs] = await Promise.all([
    series(id, avisos),
    reels(id).catch((e) => { avisos.push(`reels: ${(e as Error).message}`); return { todos: [] as Reel[], mediana: 0 }; }),
  ]);
  return { dias, avisos, ...rs };
}
