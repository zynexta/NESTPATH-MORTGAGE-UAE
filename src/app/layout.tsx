import type { Metadata } from "next";
import { Cairo, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/common/BackToTop";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { LanguageProvider } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";

/**
 * Typography configuration:
 * Primary Font: TT Firs Neue Bold (ready for next/font/local when .woff2 files are placed in public/fonts/).
 * Currently using Plus Jakarta Sans Bold as the closest geometric sans-serif fallback.
 * Secondary Font: Inter Regular for body copy, navigation, and form labels.
 */
const headingFont = Plus_Jakarta_Sans({
  variable: "--font-heading-family",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "NESTPATH – Mortgage Brokers UAE | A Clear Path Home",
    template: "%s | NESTPATH Mortgage Brokers",
  },
  description:
    "NESTPATH is a UAE mortgage brokerage helping residents, non-residents, and investors navigate home loans, refinancing, and Sharia-compliant property finance.",
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: "NESTPATH Mortgage Brokers",
    title: "NESTPATH – Mortgage Brokers UAE | A Clear Path Home",
    description:
      "Clear, structured mortgage guidance across the UAE for first-time buyers, off-plan purchasers, non-residents, and refinancing clients.",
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
      className={`${headingFont.variable} ${inter.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-black font-sans selection:bg-[#303030] selection:text-white">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomNav />
          <BackToTop />
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}
