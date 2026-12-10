import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { TrackingHead, TrackingScripts } from "@/components/tracking/Scripts";
import { ConsentNotice } from "@/components/ConsentNotice";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";

// Fontes auto-hospedadas (o build não depende do Google Fonts no CI).
const fraunces = localFont({
  variable: "--font-fraunces",
  display: "swap",
  src: [
    { path: "./fonts/fraunces-latin.woff2", weight: "400 700", style: "normal" },
    { path: "./fonts/fraunces-latin-italic.woff2", weight: "400 700", style: "italic" },
  ],
});

const inter = localFont({
  variable: "--font-inter",
  display: "swap",
  src: [{ path: "./fonts/inter-latin.woff2", weight: "400 600", style: "normal" }],
});

export const metadata: Metadata = {
  title: "Caso Aberto · Aula ao vivo com a Dra. Aline Filgueiras · 21/12, 20h",
  description:
    "Caso Aberto: aula ao vivo e fechada para profissionais da estética. Um caso real de intercorrência vascular que chegou 72 horas depois e o Método Sangue-Frio, o raciocínio por trás de cada decisão. 21 de dezembro, 20h.",
  // [NEED] trocar pelo subdomínio definitivo da aula.
  metadataBase: new URL("https://alinefilgueiras.com.br"),
  openGraph: {
    title: "Caso Aberto · Aula ao vivo com a Dra. Aline Filgueiras",
    description:
      "Sua paciente está tendo uma intercorrência vascular. Você sabe o que fazer agora? Caso Aberto, 21/12, 20h, ao vivo.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${inter.variable}`} style={{ colorScheme: "dark" }}>
      <head>
        <TrackingHead />
      </head>
      <body className="min-h-screen bg-bg font-sans text-fg-soft antialiased">
        <TrackingScripts />
        {/* Sem JS: nada fica escondido pelo efeito de revelar ao rolar. */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        {children}
        <ConsentNotice />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
