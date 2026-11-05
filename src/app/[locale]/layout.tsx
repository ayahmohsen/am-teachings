import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "../globals.css";
import {
  Amiri,
  Noto_Naskh_Arabic,
  Noto_Sans_Arabic,
  Nunito_Sans,
  Source_Serif_4,
} from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
// import SplashOverlay from '@/components/ui/SplashOverlay';

// Arabic typefaces: Amiri for display headings (pairs with the English serif),
// Noto Naskh Arabic for longer quoted text.
const arabicDisplay = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-arabic-display",
});
const arabicText = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-arabic-text",
});

const arabicSans = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-arabic-sans",
});

// Bundled Latin fallbacks so devices without Avenir Next or Georgia
// (Android, many Windows setups) keep a close match to the intended type.
const latinSans = Nunito_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-latin-sans",
});
const latinSerif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-latin-serif",
});

export const metadata: Metadata = {
  title: "AM Teachings | English & IELTS lessons with Aya Mohsen",
  description:
    "General English, conversation practice and IELTS preparation with Aya Mohsen, an English teacher with an IELTS score of 8.0 and a TEFL training certificate.",
  keywords:
    "English lessons, IELTS preparation, General English, Spoken English, Aya Mohsen, TEFL, English teacher",
  authors: [{ name: "Aya Mohsen" }],
  creator: "AM Teachings",
  publisher: "AM Teachings",
  metadataBase: new URL(
    process.env.SITE_URL || "https://amteachings.ayamohsen.com"
  ),
  openGraph: {
    title: "AM Teachings | English & IELTS lessons with Aya Mohsen",
    description:
      "General English, conversation practice and IELTS preparation with Aya Mohsen.",
    url: process.env.SITE_URL || "https://amteachings.ayamohsen.com",
    siteName: "AM Teachings",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "AM Teachings – English & IELTS lessons with Aya Mohsen",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AM Teachings | English & IELTS lessons with Aya Mohsen",
    description:
      "Learn General English, Spoken English, and IELTS preparation with Aya Mohsen.",
    images: ["/opengraph-image"],
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();
  const t = await getTranslations("refinement");

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={[
        latinSans.variable,
        latinSerif.variable,
        locale === "ar"
          ? `${arabicDisplay.variable} ${arabicText.variable} ${arabicSans.variable}`
          : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <body className="antialiased">
        <NextIntlClientProvider messages={messages}>
          {/* <SplashOverlay /> */}
          <a className="skip-link" href="#main-content">
            {t("skipContent")}
          </a>
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
