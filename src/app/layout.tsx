import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Playfair_Display,
  Inter,
  Caveat,
  Kalam,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-handwriting",
  display: "swap",
});

const kalam = Kalam({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-kalam",
  display: "swap",
});

export const metadata: Metadata = {
  title: "A Small Archive of You — For Shreja",
  description:
    "An intimate Letter Writing Day archive: a letter, a small bouquet of tulips and sunflowers, and a few moments worth keeping.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${inter.variable} ${caveat.variable} ${kalam.variable}`}
    >
      <body className="bg-[#F2E9D9] text-[#211711] antialiased selection:bg-[#D8C19B]/50 selection:text-[#211711]">
        {children}
      </body>
    </html>
  );
}
