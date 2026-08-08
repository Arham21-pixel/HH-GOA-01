import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, DM_Serif_Display, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  weight: ["700", "900"],
  subsets: ["devanagari"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hacker House Goa 2026 — Builder ID Card Generator",
  description:
    "Create your personalized Hacker House Goa 2026 Builder ID card. Upload your photo, pick your builder title, download & share to X. #FrameInGoa",
  openGraph: {
    title: "Hacker House Goa 2026 — Builder ID Card Generator",
    description:
      "Create your personalized builder badge for Hacker House Goa 2026. Upload, customize, download & share. #FrameInGoa",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hacker House Goa 2026 — Builder ID Card Generator",
    description:
      "Create your personalized builder badge for Hacker House Goa 2026. #FrameInGoa",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${dmSerifDisplay.variable} ${notoSansDevanagari.variable} font-sans antialiased bg-goa-green`}
      >
        {children}
      </body>
    </html>
  );
}
