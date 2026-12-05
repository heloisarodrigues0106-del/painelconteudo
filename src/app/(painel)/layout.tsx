import { MobileHeader, Sidebar } from "@/components/layout/sidebar";

/** Moldura das seis páginas: barra lateral + conteúdo (navegação por rotas). */
export default function PainelLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-svh">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileHeader />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
