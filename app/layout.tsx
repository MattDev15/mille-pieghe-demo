import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";
import MobileBottomBar from "@/components/layout/mobile-bottom-bar";

export const metadata: Metadata = {
  title: "Mille Pieghe — Parrucchiere a Fidene, Roma",
  description:
    "Piega, taglio, colore ed extension da Mille Pieghe, il salone di fiducia a Fidene dal 1993. Prenota online senza telefonare.",
  openGraph: {
    title: "Mille Pieghe — Parrucchiere a Fidene, Roma",
    description: "Prenota online piega, taglio, colore ed extension.",
    type: "website",
    locale: "it_IT",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: "Mille Pieghe",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via Riparbella 13",
    addressLocality: "Roma",
    postalCode: "00138",
    addressRegion: "RM",
    addressCountry: "IT",
  },
  telephone: "+39 06 8819056",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className="h-full antialiased">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-charcoal">
        <SiteHeader />
        <main className="flex-1 pb-24 md:pb-0">{children}</main>
        <SiteFooter />
        <MobileBottomBar />
      </body>
    </html>
  );
}
