import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HotelPet | Hospedagem VIP para Cães e Gatos",
  description:
    "Hospedagem para cães e gatos com acompanhamento em tempo real, rotina de exercícios e muito carinho. Reserve online em minutos.",
  openGraph: {
    title: "HotelPet | Hospedagem VIP para Cães e Gatos",
    description:
      "O conforto que o seu pet merece: rotina de exercícios, acompanhamento em tempo real e cuidado de verdade.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
