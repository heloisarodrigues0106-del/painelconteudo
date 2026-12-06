import type { Config } from "tailwindcss";
const c = (v: string) => `hsl(var(--${v}) / <alpha-value>)`;
export default {
  darkMode: "class",
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: { extend: {
    colors: { background: c("background"), foreground: c("foreground"), card: c("card"), border: c("border"),
      muted: c("muted"), "muted-foreground": c("muted-foreground"), primary: c("primary"), "primary-foreground": c("primary-foreground"),
      rose: c("rose"), "accent-serif": c("accent-serif") },
    fontFamily: {
      display: ["var(--font-display)", "sans-serif"],
      serif: ["var(--font-serif)", "serif"],
      sans: ["var(--font-body)", "system-ui", "sans-serif"] } } },
} satisfies Config;
