/**
 * Gera a versão de página única do painel para publicar no app do Claude.
 *
 *   npm run artefato
 *
 * 1. `next build` com EXPORTAR_ARTEFATO=1 → site estático em out/ (caminhos "./_next/…")
 * 2. Monta artefato-dist/: index.html (a rota /artefato) + assets/static/
 *    O servidor de artefatos reserva nomes que começam com "_", então a pasta
 *    _next/ vira assets/ e toda referência "./_next/" é reescrita.
 * Depois é só publicar o conteúdo de artefato-dist/ como artefato (ver CLAUDE.md).
 */
import { execSync } from "node:child_process";
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

const raiz = new URL("..", import.meta.url).pathname;
const out = join(raiz, "out");
const dist = join(raiz, "artefato-dist");

rmSync(out, { recursive: true, force: true });
execSync("npx next build", { cwd: raiz, stdio: "inherit", env: { ...process.env, EXPORTAR_ARTEFATO: "1" } });

rmSync(dist, { recursive: true, force: true });
// Os manifestos em _next/static/<buildId>/ (_buildManifest etc.) são do Pages Router
// e não são carregados aqui; só chunks/ (JS e CSS) e media/ (fontes) importam.
for (const pasta of ["chunks", "media"]) {
  cpSync(join(out, "_next", "static", pasta), join(dist, "assets", "static", pasta), { recursive: true });
}

const reescrever = (texto) => texto.replaceAll("./_next/", "./assets/");

const html = reescrever(readFileSync(join(out, "artefato.html"), "utf8"));
if (/["'(]\.?\/_next\//.test(html)) {
  throw new Error("index.html ainda aponta para _next/ — confira o assetPrefix no next.config.ts");
}
writeFileSync(join(dist, "index.html"), html);

const listar = (dir) =>
  readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? listar(join(dir, n)) : [join(dir, n)]));
const arquivos = listar(dist);
for (const f of arquivos.filter((f) => /\.(js|css)$/.test(f))) {
  writeFileSync(f, reescrever(readFileSync(f, "utf8")));
}
const reservado = arquivos.find((f) => f.slice(dist.length + 1).split("/").some((parte) => parte.startsWith("_")));
if (reservado) throw new Error(`Nome reservado (começa com "_"): ${basename(reservado)}`);
const total = arquivos.reduce((t, f) => t + statSync(f).size, 0);
console.log(`\nartefato-dist/ pronto: ${arquivos.length} arquivos, ${(total / 1024).toFixed(0)} KB`);
if (!existsSync(join(dist, "index.html"))) process.exit(1);
