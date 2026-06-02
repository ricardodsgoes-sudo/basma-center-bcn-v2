import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fraunces, Hanken_Grotesk, Fragment_Mono } from "next/font/google";
import "../globals.css";
import { isLocale, locales } from "@/i18n/config";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollReveal from "@/components/ScrollReveal";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const fragment = Fragment_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-fragment",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://basmacenter.es"),
  title: "Basma Center | Medicina estetica en Barcelona",
  description:
    "Tratamientos personalizados de medicina estetica en Barcelona con resultados naturales y armoniosos.",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html
      lang={locale}
      className={`${fraunces.variable} ${hanken.variable} ${fragment.variable}`}
    >
      <body>
        <SmoothScroll>{children}</SmoothScroll>
        <ScrollReveal />
      </body>
    </html>
  );
}
