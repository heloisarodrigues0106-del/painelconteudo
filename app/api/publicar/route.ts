import { publishDue } from "@/lib/agenda";
// Chame por um cron externo a cada ~15 min: GET /api/publicar?key=CRON_SECRET (ou header Authorization: Bearer CRON_SECRET)
export const maxDuration = 300;
export async function GET(req: Request) {
  const s = process.env.CRON_SECRET;
  const ok = s && (new URL(req.url).searchParams.get("key") === s || req.headers.get("authorization") === `Bearer ${s}`);
  if (!ok) return new Response("negado", { status: 401 });
  return Response.json({ publicados: await publishDue() });
}
