import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";

import "./globals.css";

const sans = Schibsted_Grotesk({
  variable: "--font-sans-face",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "StudentChat · læreplanen rett på iMessage",
  description:
    "StudentChat er en iMessage-bot for elever i Norge. Spør om kompetansemål, eksamen, hva «drøft» betyr eller når bussen går. Svar hentet fra Udir, Entur og MET.",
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
