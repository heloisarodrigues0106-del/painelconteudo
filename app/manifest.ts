import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Painel de conteúdo", short_name: "conteúdo", start_url: "/sugestoes", display: "standalone", lang: "pt-BR",
    background_color: "#1e1416", theme_color: "#1e1416",
    icons: [{ src: "/icons/192.png", sizes: "192x192", type: "image/png" }, { src: "/icons/512.png", sizes: "512x512", type: "image/png", purpose: "any" }, { src: "/icons/512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }],
  };
}
