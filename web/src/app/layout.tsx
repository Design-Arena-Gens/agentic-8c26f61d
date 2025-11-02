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
  title:
    "Top 25 grafik na koszulki i bluzy 2025 · Bestsellerowy raport trendów",
  description:
    "Zestawienie 25 najlepiej sprzedających się grafik na koszulki i bluzy w 2025 roku wraz z insightami klientów, tipami produkcyjnymi i promptami AI.",
  manifest: "/site.webmanifest",
  keywords: [
    "grafika na koszulki",
    "bluzy 2025",
    "trendy print on demand",
    "bestsellerowe wzory",
    "dropshipping moda",
  ],
  authors: [{ name: "Agentic Trend Lab" }],
  openGraph: {
    title:
      "Top 25 grafik 2025 · Bestsellerowy raport dla koszulek i bluz",
    description:
      "Najlepsze projekty print-on-demand roku 2025 z wynikami sprzedaży, ocenami kupujących oraz gotowymi promptami AI.",
    type: "website",
    locale: "pl_PL",
    url: "https://agentic-8c26f61d.vercel.app",
    siteName: "Trend Atlas 2025",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Top 25 grafik 2025 · Bestsellerowy raport dla koszulek i bluz",
    description:
      "Najlepsze projekty print-on-demand z najwyższymi wynikami sprzedaży w 2025 roku.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
