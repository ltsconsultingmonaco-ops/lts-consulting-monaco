import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { SITE } from "@/config/site";

const titleFont = Cormorant_Garamond({
  variable: "--font-title",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: SITE.brand,
  description: "Accompagnement premium pour vos autorisations et démarches administratives à Monaco.",
  metadataBase: new URL(`https://${SITE.domain}`),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${titleFont.variable} ${bodyFont.variable} bg-ink-900 text-sand-50 antialiased`}>{children}</body>
    </html>
  );
}
