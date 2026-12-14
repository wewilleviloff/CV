import type { Metadata } from "next";
import { Archivo, Barlow_Condensed, Geist_Mono, Inter, Nunito_Sans, Share_Tech_Mono } from "next/font/google";

import "@/app/globals.css";

const interHeading = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-heading",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const barlowCondensed = Barlow_Condensed({
  // Barlow Condensed does not expose a Cyrillic subset in next/font/google.
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-barlow-condensed",
});

const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-share-tech",
});

const archivo = Archivo({
  // Archivo does not expose a Cyrillic subset in next/font/google.
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: "Александр Евменов — Frontend Engineer",
  description:
    "Middle+ Frontend-разработчик. 6 лет 11 месяцев опыта: React, TypeScript, архитектура веб-приложений, МойОфис, Mailion, Ozon и собственные fullstack-проекты.",
  metadataBase: new URL("https://wewilleviloff.github.io/CV/"),
  openGraph: {
    title: "Александр Евменов — Frontend Engineer",
    description:
      "React · TypeScript · Frontend Architecture · 6 лет 11 месяцев коммерческого опыта",
    type: "profile",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={[
        "antialiased",
        interHeading.variable,
        nunitoSans.variable,
        geistMono.variable,
        barlowCondensed.variable,
        shareTechMono.variable,
        archivo.variable,
      ].join(" ")}
    >
      <body>{children}</body>
    </html>
  );
}
