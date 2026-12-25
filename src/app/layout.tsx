import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import { ExhibitionProvider } from "@/components/exhibition/ExhibitionContext";
import { PortfolioConcierge } from "@/components/chat/PortfolioConcierge";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0E0D0B",
};

export const metadata: Metadata = {
  title: "Priyanshu Panwar · Software Engineer & Full-Stack Developer",
  description:
    "An interactive gallery portfolio chronicling the craft, systems architecture, and engineering work of Priyanshu Panwar.",
  keywords: [
    "Priyanshu Panwar",
    "Software Engineer",
    "Full-Stack Developer",
    "Portfolio",
    "Systems Architecture",
  ],
  authors: [{ name: "Priyanshu Panwar" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen bg-background text-text-primary antialiased flex flex-col selection:bg-gallery-gold/30 selection:text-gallery-ivory">
        <ExhibitionProvider>
          {children}
          <PortfolioConcierge />
        </ExhibitionProvider>
      </body>
    </html>
  );
}
