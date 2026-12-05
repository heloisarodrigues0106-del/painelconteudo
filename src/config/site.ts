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
  accent: "#5b9bff", // azul claro: contraste 6:1 sobre o fundo marinho
  accentForeground: "#0a1530", // texto marinho sobre o azul (6,5:1)
  locale: "pt-BR",
  timeZone: "America/Sao_Paulo",
} as const;
