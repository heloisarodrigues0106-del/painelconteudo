import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHash } from "crypto";
import { Button } from "@/components/ui/button";
async function entrar(f: FormData) {
  "use server";
  const { APP_PASSWORD: senha, AUTH_SECRET: segredo } = process.env;
  if (!senha || !segredo || f.get("senha") !== senha) redirect("/login?erro=1");
  (await cookies()).set("sessao", createHash("sha256").update(`${senha}:${segredo}`).digest("hex"), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 60 * 60 * 24 * 30, path: "/" });
  redirect("/sugestoes");
}
export default async function Page({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const { erro } = await searchParams;
  return (
    <form action={entrar} className="mx-auto mt-24 w-full max-w-sm space-y-4">
      <h1 className="text-4xl">entrar</h1>
      <p className="font-serif text-xl italic text-accent-serif">@heloisarodrigues.adv</p>
      <input name="senha" type="password" required autoFocus autoComplete="current-password" placeholder="senha" className="w-full rounded-md border border-border bg-card p-3 text-base" />
      {erro && <p className="text-sm text-rose">senha incorreta.</p>}
      <Button className="w-full py-3">entrar</Button>
    </form>
  );
}
