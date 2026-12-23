import type { Metadata } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { AnalyticsConsent } from "@/components/analytics-consent";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_GB" },
  twitter: { card: "summary_large_image" },
  title: "A Pilgrim's Tour — Pilgrimages in Britain",
  description:
    "UK pilgrimages your way: an independent route pack, Walk Light with accommodation and baggage transfers, or a Guided Pilgrimage with spiritual reflection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ebGaramond.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-parchment font-body text-stone">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <AnalyticsConsent />
      </body>
    </html>
  );
}
