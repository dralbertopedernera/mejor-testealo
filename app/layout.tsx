import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Mejor Testealo | Reducción de Daños en Argentina",
  description:
    "Fundación sin fines de lucro dedicada a la reducción de daños mediante el testeo de sustancias. Información basada en ciencia para decisiones conscientes.",
  keywords: [
    "reducción de daños",
    "testeo de sustancias",
    "Argentina",
    "salud pública",
    "educación",
    "prevención",
  ],
  authors: [{ name: "Mejor Testealo" }],
  openGraph: {
    title: "Mejor Testealo | Tu seguridad, nuestra prioridad",
    description:
      "Promovemos la reducción de daños de forma profesional y gratuita.",
    type: "website",
    locale: "es_AR",
    siteName: "Mejor Testealo",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable} suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
