import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const tiroDevanagari = Tiro_Devanagari_Hindi({
  variable: "--font-tiro-devanagari",
  subsets: ["devanagari"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Astroverse · Your Vedic Life Map",
  description:
    "A personalised Vedic kundli reading rooted in classical Jyotish, guided by KN Rao's tradition. Your chart is not a verdict. It is a map.",
  keywords: [
    "vedic astrology",
    "kundli",
    "jyotish",
    "horoscope india",
    "astroverse",
    "personalised astrology report",
  ],
  openGraph: {
    title: "Astroverse · Your Vedic Life Map",
    description: "A personalised Vedic reading rooted in classical Jyotish.",
    images: ["/assets/logo.png"],
    locale: "en_IN",
    type: "website",
  },
  icons: { icon: "/assets/logo.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${tiroDevanagari.variable}`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
