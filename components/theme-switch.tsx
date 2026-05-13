"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isDark = resolvedTheme === "dark"

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        onClick={toggleTheme}
        aria-label={isDark ? "Mudar para tema claro" : "Mudar para tema escuro"}
        className="theme-switch-button"
      >
        <div className="sun-moon-container">
          {/* Sol - design simplificado */}
          <div className={`sun ${isDark ? "sun-hidden" : ""}`}>
            <div className="sun-circle"></div>
          </div>

          {/* Lua */}
          <div className={`moon ${isDark ? "" : "moon-hidden"}`}>
            <div className="moon-circle"></div>
            <div className="moon-crater moon-crater-1"></div>
            <div className="moon-crater moon-crater-2"></div>
            <div className="moon-crater moon-crater-3"></div>
          </div>
        </div>
      </button>
    </div>
  )
}
