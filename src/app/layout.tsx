import type { Metadata } from "next";
import { Noto_Serif, Manrope } from "next/font/google";
import "./globals.css";

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Shaan’s Resin Art | Premium Custom Resin Gifts & Artisanal Decor",
  description: "Bespoke handcrafted resin art by Shaan’s Resin. Discover unique personalized keychains, floral preservation frames, luxury home interior decor, and custom wedding souvenirs. Nigeria's finest resin artisan.",
  keywords: ["premium resin art", "custom resin gifts Nigeria", "personalized keychains", "floral preservation", "handmade luxury gifts", "wedding souvenirs", "home interior decor", "shaan's Resin Art Work", "epoxy resin candles"],
  authors: [{ name: "rukky_shaanono" }, { name: "Plannorium" }],
  openGraph: {
    title: "Shaan’s Resin | Premium Handmade Resin Art",
    description: "Bespoke resin art creations and custom gifts, handcrafted with gold leaf and premium materials.",
    url: "https://shaans-resin.plannorium.com",
    siteName: "Shaan’s Resin",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Shaan’s Resin Art Work",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${notoSerif.variable} ${manrope.variable}`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-brand-gold/30">
        {children}
      </body>
    </html>
  );
}
