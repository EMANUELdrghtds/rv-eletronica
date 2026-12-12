
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RV Eletrônica | Assistência e serviços",
  description:
    "Entre em contato com a RV Eletrônica para conversar sobre serviços em celulares e televisores. Atendimento pelo WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
