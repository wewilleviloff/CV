"use client"

import { useTheme } from "next-themes"
import { Moon, Printer, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"

export function SiteControls() {
  const { resolvedTheme, setTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="lg"
        className="print-control"
        onClick={() => window.print()}
        aria-label="Сохранить резюме в PDF"
      >
        <Printer data-icon="inline-start" />
        PDF
      </Button>
      <Button
        variant="outline"
        size="icon-lg"
        onClick={() => setTheme(isDark ? "light" : "dark")}
        aria-label={isDark ? "Включить светлую тему" : "Включить тёмную тему"}
        title={isDark ? "Светлая тема" : "Тёмная тема"}
      >
        {isDark ? <Sun /> : <Moon />}
      </Button>
    </div>
  )
}
