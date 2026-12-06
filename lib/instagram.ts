const G = "https://graph.facebook.com/v25.0";
export const igReady = () => !!(process.env.IG_ACCESS_TOKEN && process.env.IG_USER_ID);
export async function ig(path: string, params: Record<string, string> = {}) {
  const q = new URLSearchParams({ ...params, access_token: process.env.IG_ACCESS_TOKEN! });
  const r = await fetch(`${G}/${path}?${q}`, { cache: "no-store" });
  const d = await r.json();
  if (d.error) throw new Error(d.error.message);
  return d;
}
async function post(path: string, params: Record<string, string>) {
  const r = await fetch(`${G}/${path}`, { method: "POST", body: new URLSearchParams({ ...params, access_token: process.env.IG_ACCESS_TOKEN! }) });
  const d = await r.json();
  if (d.error) throw new Error(d.error.message);
  return d;
}
// videoUrl precisa ser um link público direto para o arquivo .mp4
export async function publishReel(videoUrl: string, caption: string) {
  const uid = process.env.IG_USER_ID!;
  const { id } = await post(`${uid}/media`, { media_type: "REELS", video_url: videoUrl, caption });
  for (let i = 0; i < 30; i++) {
    const s = await ig(id, { fields: "status_code" });
    if (s.status_code === "FINISHED") return (await post(`${uid}/media_publish`, { creation_id: id })).id as string;
    if (s.status_code === "ERROR") throw new Error("O Instagram recusou o vídeo (formato ou link)");
    await new Promise((r) => setTimeout(r, 5000));
  }
  throw new Error("Tempo esgotado processando o vídeo");
}
