"use client"

import { SocialLinks } from "@/components/social-links"
import { useEffect } from "react"

export default function Home() {
  useEffect(() => {
    document.documentElement.classList.add("no-transitions")
    
    const timeout = setTimeout(() => {
      document.documentElement.classList.remove("no-transitions")
    }, 100)

    return () => clearTimeout(timeout)
  }, [])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background text-foreground">
      <div className="w-full max-w-md mx-auto flex flex-col items-center space-y-8">
        {/* Cabeçalho */}
        <header 
          className="text-center space-y-2 animate-fade-in-up"
          style={{ opacity: 0 }}
        >
          <h1 className="text-3xl font-semibold tracking-tight">Meu Perfil</h1>
          <p className="text-muted-foreground text-sm">Nero - Conecte-se comigo nas redes sociais</p>
        </header>

        {/* Foto de perfil */}
        <div 
          className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary md3-elevation-3 animate-scale-in animation-delay-100"
          style={{ opacity: 0 }}
        >
          <img
            src="/images/profile.jpg"
            alt="Foto de perfil - Haku"
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
        </div>

        {/* Links de redes sociais */}
        <section 
          className="w-full bg-muted/60 backdrop-blur-sm rounded-3xl p-8 md3-elevation-1 animate-fade-in-up animation-delay-200"
          style={{ opacity: 0 }}
        >
          <SocialLinks />
        </section>

        {/* Rodapé */}
        <footer 
          className="text-xs text-muted-foreground animate-fade-in-up animation-delay-400"
          style={{ opacity: 0 }}
        >
          © {new Date().getFullYear()} Nero
        </footer>
      </div>
    </main>
  )
}
