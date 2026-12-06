import { NextRequest, NextResponse } from "next/server";
export const sha = async (s: string) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, "0")).join("");
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  // /api/publicar e /api/calendario têm chave própria (cron e /roteiro não têm cookie)
  if (pathname === "/login" || pathname.startsWith("/api/publicar") || pathname.startsWith("/api/calendario")) return NextResponse.next();
  const { APP_PASSWORD: senha, AUTH_SECRET: segredo } = process.env;
  if (!senha || !segredo) return process.env.NODE_ENV === "production" ? new NextResponse("Defina APP_PASSWORD e AUTH_SECRET nas variáveis da Vercel.", { status: 503 }) : NextResponse.next();
  if (req.cookies.get("sessao")?.value === (await sha(`${senha}:${segredo}`))) return NextResponse.next();
  return NextResponse.redirect(new URL("/login", req.url));
}
export const config = { matcher: ["/((?!_next/|icons/|manifest.webmanifest|favicon.ico|icon.png|apple-icon.png).*)"] };
