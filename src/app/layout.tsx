import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { siteConfig } from "@/config/site";
import { MobileHeader, Sidebar } from "@/components/layout/sidebar";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: siteConfig.name, template: `%s · ${siteConfig.handle}` },
  description: "Painel de conteúdo: ganchos, métricas, concorrentes, agendador, calendário e tendências.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // A cor de destaque vem da config e vira variável CSS no <html>.
  const brand = {
    "--brand": siteConfig.accent,
    "--brand-foreground": siteConfig.accentForeground,
  } as CSSProperties;

  return (
    <html
      lang="pt-BR"
      className={`dark ${geistSans.variable} ${geistMono.variable} antialiased`}
      style={brand}
    >
      <body className="font-sans">
        <div className="flex min-h-svh">
          <Sidebar />
          <div className="flex min-w-0 flex-1 flex-col">
            <MobileHeader />
            <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
