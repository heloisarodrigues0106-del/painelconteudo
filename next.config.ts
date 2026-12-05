import type { NextConfig } from "next";

/**
 * EXPORTAR_ARTEFATO=1 gera um site estático (pasta out/) com caminhos relativos
 * ("./_next/…"), para publicar a rota /artefato no app do Claude.
 * Sem a variável, o app roda normalmente (next dev / next start).
 * Use `npm run artefato`, que liga a variável e monta a pasta final.
 */
const exportarArtefato = process.env.EXPORTAR_ARTEFATO === "1";

const nextConfig: NextConfig = {
  // cacheComponents/partialPrefetching ainda não funcionam com output: "export";
  // o painel não depende deles (só páginas estáticas), então desligam no export.
  ...(exportarArtefato
    ? { output: "export" as const, assetPrefix: ".", cacheComponents: false, partialPrefetching: false }
    : { cacheComponents: true, partialPrefetching: true }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
