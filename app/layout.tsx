import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

import "./globals.css";

/**
 * IBM Plex Sans, variable on weight and width: one file sets the condensed
 * display (font-stretch 80%) and the body. It is the only preloaded font.
 */
const sans = IBM_Plex_Sans({
  variable: "--font-sans-face",
  subsets: ["latin"],
  display: "swap",
  weight: "variable",
  axes: ["wdth"],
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
  title: "StudentChat · skole, buss og vær på iMessage",
  description:
    "StudentChat er en iMessage-bot for elever i Norge. Spør om kompetansemål, eksamen, bussen eller været, og få svar hentet fra Udir, Entur og MET.",
};

export const viewport: Viewport = {
  themeColor: "#05051a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nb" className={`dark ${sans.variable} ${mono.variable} antialiased`}>
      <body className="min-h-dvh bg-background text-foreground">{children}</body>
    </html>
  );
}
