import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Fraunces,
  Libre_Franklin,
  Oswald,
  Outfit,
  Source_Serif_4,
} from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const libre = Libre_Franklin({
  subsets: ["latin"],
  variable: "--font-libre",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tourstack — websites for travel agencies",
  description:
    "A parent platform that gives travel agencies a branded booking site, an admin desk, seat maps, and a finance ledger. One backend, three front-end themes, billed monthly.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${outfit.variable} ${sourceSerif.variable} ${oswald.variable} ${cormorant.variable} ${libre.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
