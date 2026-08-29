import type { Metadata } from "next";
import { Cormorant_Garamond, Fraunces, Nunito, Oswald, Outfit, Space_Grotesk } from "next/font/google";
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

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tourstack — websites for travel agencies",
  description:
    "A parent platform that gives travel agencies a branded booking site, an admin desk, seat maps, and a finance ledger. One backend, four front-end templates, billed monthly.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${outfit.variable} ${oswald.variable} ${cormorant.variable} ${nunito.variable} ${space.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
