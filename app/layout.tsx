import "./globals.css";
import { Inter_Tight, Instrument_Serif, Nunito } from "next/font/google";
import type { Viewport } from "next";
import { Sidebar, BottomNav, MobileHeader } from "@/components/sidebar";
const display = Inter_Tight({ subsets: ["latin"], weight: ["800"], variable: "--font-display" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const body = Nunito({ subsets: ["latin"], variable: "--font-body" });
export const metadata = { title: "Painel de conteúdo", appleWebApp: { capable: true, title: "conteúdo", statusBarStyle: "black-translucent" as const } };
export const viewport: Viewport = { themeColor: "#1e1416", viewportFit: "cover" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`dark ${display.variable} ${serif.variable} ${body.variable}`}>
      <body className="min-h-screen md:flex"><Sidebar /><div className="min-w-0 flex-1"><MobileHeader /><main className="p-4 pb-28 md:p-8">{children}</main></div><BottomNav /></body>
    </html>
  );
}
