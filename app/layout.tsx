import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { ThemeSwitch } from "@/components/theme-switch"
import { ShareButton } from "@/components/share-button"

// Pré-carregar a fonte para melhorar o tempo de carregamento
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
})

export const metadata: Metadata = {
  title: "Nero - Minhas Redes Sociais",
  description: "Site minimalista com links para minhas redes sociais",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={inter.className}>
      <body>
        <ThemeProvider 
          attribute="class" 
          defaultTheme="system" 
          enableSystem={true} 
          storageKey="theme-preference"
          disableTransitionOnChange={false}
        >
          <ThemeSwitch />
          <ShareButton />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
