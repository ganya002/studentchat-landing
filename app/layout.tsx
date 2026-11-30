import type { Metadata, Viewport } from "next";
import { Doto, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

import "./globals.css";

/** Doto, a dot-matrix face, for headlines. The hero h1 is the LCP, so this is the one preload. */
const dots = Doto({
  variable: "--font-dots-face",
  subsets: ["latin"],
  display: "swap",
  weight: "variable",
  axes: ["ROND"],
});

/** IBM Plex Sans, variable on weight and width: body, plus the condensed quote. */
const sans = IBM_Plex_Sans({
  variable: "--font-sans-face",
  subsets: ["latin"],
  display: "swap",
  weight: "variable",
  axes: ["wdth"],
  preload: false,
});

/** Plex Mono for labels and the glyph atlas; not preloaded. */
const mono = IBM_Plex_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  preload: false,
});

export const metadata: Metadata = {
  title: "StudentChat · en iMessage-bot for elever",
  description:
    "En iMessage-bot for elever i Norge. Den henter læreplaner fra Udir og avganger fra Entur, og sjekker været hos MET.",
};

export const viewport: Viewport = {
  themeColor: "#05051a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nb" className={`dark ${dots.variable} ${sans.variable} ${mono.variable} antialiased`}>
      <body className="min-h-dvh bg-background text-foreground">{children}</body>
    </html>
  );
}
