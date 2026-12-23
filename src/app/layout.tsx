import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const ibmPlexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-serif",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alphalensai.site"),
  title: {
    default: "AlphaLens AI — AI-Native Financial Research & Quantitative Systems",
    template: "%s | AlphaLens AI",
  },
  description:
    "Pre-launch AI-native financial technology startup developing custom time-series models, domain-specific LLM research tooling, and systematic analytics infrastructure on AWS.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://alphalensai.site",
    siteName: "AlphaLens AI",
    title: "AlphaLens AI — AI-Native Financial Research & Quantitative Systems",
    description:
      "Custom financial time-series models, domain-specific LLM research tooling, and quantitative analytics infrastructure planned on Amazon Web Services.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "AlphaLens AI — AI-Native Financial Research & Quantitative Systems",
    description:
      "Custom financial time-series models, domain-specific LLM research tooling, and quantitative analytics infrastructure planned on AWS.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${ibmPlexSans.variable} ${ibmPlexSerif.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-paper text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-navy focus:text-paper focus:px-4 focus:py-2 focus:text-sm focus:rounded-[2px]"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
