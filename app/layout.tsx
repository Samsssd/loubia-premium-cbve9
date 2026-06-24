import type { Metadata } from "next";
import { Fraunces, Geist } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { frFR } from "@clerk/localizations";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Loubia — La recette secrète d'Algérie",
  description:
    "La véritable loubia algérienne, transmise de génération en génération. Recette complète, liste de courses personnelle et accès à vie.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider localization={frFR}>
      <html
        lang="fr"
        className={`${fraunces.variable} ${geist.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col bg-cream text-espresso font-sans">
          <Header />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
        </body>
      </html>
    </ClerkProvider>
  );
}
