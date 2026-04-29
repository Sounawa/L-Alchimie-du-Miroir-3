import type { Metadata } from "next";
import { Amiri, Cormorant_Garamond, Inter, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const notoNaskh = Noto_Naskh_Arabic({
  variable: "--font-naskh",
  subsets: ["arabic"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "L'Alchimie du Miroir — Niveau 3 : Maîtrise",
  description: "Guide Pratique Interactif — Techniques Avancées & Pratique Nocturne. Le Point Noir, Les Noms Divins, Le Dhikr du Cœur, Les États Spirituels, Qiyam al-Layl, Tahajjud.",
  keywords: ["soufisme", "méditation coranique", "dhikr", "qiyam al-layl", "tadabbur", "spiritualité islamique"],
  authors: [{ name: "L'Alchimie du Miroir" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="theme-dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${amiri.variable} ${cormorant.variable} ${inter.variable} ${notoNaskh.variable} antialiased starfield-bg`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
