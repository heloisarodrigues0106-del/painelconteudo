import { lerCalendario, salvarItens } from "@/lib/calendario";
// O /roteiro e o /sugestoes usam esta rota (header x-key: ROTEIRO_KEY; fica fora do login).
//   GET  /api/calendario  → lista atual (para não repetir datas e temas)
//   POST /api/calendario  corpo: [{data:"2026-12-10", titulo, gancho, angulo, pilar?, origem?, roteiro?}]  (upsert por data + título)
const negado = (req: Request) => {
  if (!process.env.ROTEIRO_KEY) return Response.json({ erro: "defina ROTEIRO_KEY nas variáveis de ambiente" }, { status: 503 });
  if (req.headers.get("x-key") !== process.env.ROTEIRO_KEY) return Response.json({ erro: "negado" }, { status: 401 });
  return null;
};
export async function GET(req: Request) {
  return negado(req) ?? Response.json(await lerCalendario());
}
export async function POST(req: Request) {
  const n = negado(req);
  if (n) return n;
  const corpo = await req.json().catch(() => null);
  return Response.json(await salvarItens(Array.isArray(corpo) ? corpo : [corpo]));
}
