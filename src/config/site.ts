/**
 * Configuração da marca — o ÚNICO lugar para trocar seu @ e sua cor.
 *
 * - handle: aparece no topo da barra lateral.
 * - accent: cor de destaque (botões, gráficos, item ativo do menu, foco).
 * - accentForeground: cor do texto em cima da cor de destaque.
 *   Use quase-preto para cores claras/vibrantes e branco para cores escuras.
 *   Confira o contraste (mínimo 4.5:1) ao trocar.
 */
export const siteConfig = {
  name: "Painel de Conteúdo",
  handle: "@seuarroba", // TODO: troque pelo seu @
  displayName: "Seu Nome", // TODO: troque pelo seu nome
  accent: "#ff4f8b", // TODO: troque pela sua cor (hex)
  accentForeground: "#160a0f",
  locale: "pt-BR",
  timeZone: "America/Sao_Paulo",
} as const;
