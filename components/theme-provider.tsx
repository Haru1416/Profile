"use client"

import * as React from "react"

type Theme = "light" | "dark" | "system"

interface ThemeContextType {
  theme: Theme
  resolvedTheme: "light" | "dark"
  setTheme: (theme: Theme) => void
}

const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined)

export function useTheme() {
  const context = React.useContext(ThemeContext)
  if (!context) {
    return { theme: "system" as Theme, resolvedTheme: "light" as const, setTheme: () => {} }
  }
  return context
}

interface ThemeProviderProps {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

export function ThemeProvider({ 
  children, 
  defaultTheme = "system",
  storageKey = "theme"
}: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState<Theme>(defaultTheme)
  const [resolvedTheme, setResolvedTheme] = React.useState<"light" | "dark">("light")
  const [mounted, setMounted] = React.useState(false)

  // Carregar tema do localStorage e detectar preferência do sistema
  React.useEffect(() => {
    const stored = localStorage.getItem(storageKey) as Theme | null
    const initialTheme = stored || defaultTheme
    setThemeState(initialTheme)
    
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const resolved = initialTheme === "system" 
      ? (systemPrefersDark ? "dark" : "light")
      : initialTheme === "dark" ? "dark" : "light"
    
    setResolvedTheme(resolved)
    document.documentElement.classList.toggle("dark", resolved === "dark")
    setMounted(true)
  }, [defaultTheme, storageKey])

  // Ouvir mudanças na preferência do sistema
  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    
    const handleChange = (e: MediaQueryListEvent) => {
      if (theme === "system") {
        const newResolved = e.matches ? "dark" : "light"
        setResolvedTheme(newResolved)
        document.documentElement.classList.toggle("dark", newResolved === "dark")
      }
    }
    
    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [theme])

  const setTheme = React.useCallback((newTheme: Theme) => {
    setThemeState(newTheme)
    localStorage.setItem(storageKey, newTheme)
    
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const resolved = newTheme === "system"
      ? (systemPrefersDark ? "dark" : "light")
      : newTheme === "dark" ? "dark" : "light"
    
    setResolvedTheme(resolved)
    document.documentElement.classList.toggle("dark", resolved === "dark")
  }, [storageKey])

  // Evitar flash de conteúdo não estilizado
  if (!mounted) {
    return <>{children}</>
  }

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
