import type { Metadata } from "next"
import { Geist_Mono, Inter, Instrument_Sans } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import "@/app/globals.css"
import { cn } from "@/lib/utils"

const instrumentSansHeading = Instrument_Sans({
  subsets: ["latin", "cyrillic"],
  variable: "--font-heading",
})

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Александр Евменов — Frontend Engineer",
  description:
    "Frontend Engineer с 6+ годами коммерческого опыта. React, TypeScript, архитектура веб-приложений. Опыт в МойОфис, Mailion, Roistat и Ozon.",
  metadataBase: new URL("https://wewilleviloff.github.io/CV/"),
  openGraph: {
    title: "Александр Евменов — Frontend Engineer",
    description:
      "React · TypeScript · Frontend Architecture · 6+ лет коммерческого опыта",
    type: "profile",
    locale: "ru_RU",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable,
        instrumentSansHeading.variable
      )}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
