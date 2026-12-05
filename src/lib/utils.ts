import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const compact = new Intl.NumberFormat("pt-BR", {
  notation: "compact",
  maximumFractionDigits: 1,
});
const full = new Intl.NumberFormat("pt-BR");
const pct = new Intl.NumberFormat("pt-BR", {
  style: "percent",
  maximumFractionDigits: 1,
  signDisplay: "exceptZero",
});

/** 12.400 → "12,4 mil" */
export const formatCompact = (n: number) => compact.format(n);
/** 12400 → "12.400" */
export const formatNumber = (n: number) => full.format(n);
/** 0.123 → "+12,3%" */
export const formatDelta = (ratio: number) => pct.format(ratio);

/** Datas sempre como string ISO "AAAA-MM-DD" nos dados; isto evita fuso. */
export function parseDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: "2-digit", month: "short" }) {
  return parseDate(iso).toLocaleDateString("pt-BR", opts).replace(/\./g, "");
}

/** "medo de perder" → "Medo de perder" (só a primeira letra) */
export const maiuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
