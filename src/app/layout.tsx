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
  title: "Shaan’s Resin | Premium Handmade Resin Art & Custom Gifts",
  description: "Custom-made resin keychains, frames, candles, and luxury personalized gifts by Shaan’s Resin. Making the ordinary, extraordinary.",
  keywords: ["resin art", "custom gifts", "handmade resin", "personalized keychains", "luxury gifts", "epoxy resin", "Shaan's Resin"],
  authors: [{ name: "rukky_shanono" }],
  openGraph: {
    title: "Shaan’s Resin | Premium Handmade Resin Art",
    description: "Bespoke resin art creations and custom gifts, handcrafted with gold leaf and premium materials.",
    url: "https://shans-resin.com",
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
