import type { Metadata } from "next";
import { Playfair_Display, Open_Sans } from "next/font/google";
import "./globals.css";
import { ClientEnhancements } from "@/components/site/ClientEnhancements";
import { ConsentProvider } from "@/components/site/ConsentProvider";

export const runtime = "nodejs";

const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Open_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Éclat Traiteur",
  description: "Éclat Traiteur — Traiteur premium, Tunis",
  icons: {
    icon: "/favicon.ico?v=2",
    apple: "/apple-icon.png?v=2",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-theme="light" className={`${display.variable} ${body.variable}`}>
      <body className="antialiased">
        <ConsentProvider>
          {children}
          <ClientEnhancements />
        </ConsentProvider>
      </body>
    </html>
  );
}
