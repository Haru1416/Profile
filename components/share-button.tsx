"use client"

import { Share2, Copy, X, Instagram } from "lucide-react"
import { useState, useRef, useEffect, useCallback } from "react"

// Ícone do TikTok
function TiktokIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z" />
    </svg>
  )
}

// Ícone do WhatsApp
function WhatsappIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  )
}

// Ícone do X (Twitter)
function XTwitterIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M16.99 0H20.298L13.071 8.26L21.573 19.5H14.916L9.702 12.683L3.736 19.5H0.426L8.156 10.665L0 0H6.826L11.539 6.231L16.99 0ZM15.829 17.52H17.662L5.83 1.876H3.863L15.829 17.52Z" />
    </svg>
  )
}

// Lista de opções de compartilhamento
const shareOptions = [
  {
    name: "WhatsApp",
    icon: WhatsappIcon,
    bgColor: "bg-[#25D366] hover:bg-[#20BD5C]",
    getUrl: (url: string) => `https://wa.me/?text=${encodeURIComponent("Confira meu perfil! " + url)}`,
  },
  {
    name: "Twitter",
    icon: XTwitterIcon,
    bgColor: "bg-black hover:bg-zinc-800",
    getUrl: (url: string) => `https://twitter.com/intent/tweet?text=${encodeURIComponent("Confira meu perfil!")}&url=${encodeURIComponent(url)}`,
  },
  {
    name: "Instagram",
    icon: Instagram,
    bgColor: "bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCAF45] hover:opacity-90",
    copyOnly: true,
    message: "Link copiado! Compartilhe no Instagram via Stories ou DM.",
  },
  {
    name: "TikTok",
    icon: TiktokIcon,
    bgColor: "bg-gradient-to-r from-[#FF0050] to-[#00F2EA] hover:opacity-90",
    copyOnly: true,
    message: "Link copiado! Compartilhe no TikTok via mensagem.",
  },
]

export function ShareButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Fechar o menu quando clicar fora dele
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
      return () => document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen])

  // Fechar menu com tecla Escape
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false)
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      return () => document.removeEventListener("keydown", handleEscape)
    }
  }, [isOpen])

  const copyToClipboard = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback para navegadores antigos
      const textArea = document.createElement("textarea")
      textArea.value = window.location.href
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand("copy")
      document.body.removeChild(textArea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }, [])

  const handleShare = useCallback((option: typeof shareOptions[0]) => {
    const url = window.location.href
    
    if (option.copyOnly) {
      copyToClipboard()
      return
    }
    
    if (option.getUrl) {
      window.open(option.getUrl(url), "_blank", "noopener,noreferrer")
    }
    
    setIsOpen(false)
  }, [copyToClipboard])

  return (
    <div className="fixed top-4 left-4 z-50" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Compartilhar perfil"
        aria-expanded={isOpen}
        className="p-2 rounded-full bg-primary text-primary-foreground transition-all duration-300 md3-elevation-1 hover:md3-elevation-2 md3-ripple"
      >
        <Share2 className="h-5 w-5" />
      </button>

      {isOpen && (
        <div 
          className="absolute top-12 left-0 bg-background border border-border rounded-lg p-3 md3-elevation-3 w-56"
          role="menu"
        >
          <div className="flex justify-between items-center mb-3">
            <p className="text-sm font-medium">Compartilhar</p>
            <button 
              onClick={() => setIsOpen(false)} 
              className="text-muted-foreground hover:text-foreground p-1 rounded-full hover:bg-muted transition-colors"
              aria-label="Fechar menu"
            >
              <X size={14} />
            </button>
          </div>

          <div className="space-y-2">
            {shareOptions.map((option) => {
              const IconComponent = option.icon
              return (
                <button
                  key={option.name}
                  onClick={() => handleShare(option)}
                  className={`share-option w-full text-sm text-white py-2 px-3 rounded-lg flex items-center transition-all ${option.bgColor}`}
                  role="menuitem"
                >
                  <IconComponent className="mr-2 h-4 w-4" />
                  {option.name}
                </button>
              )
            })}

            <button
              onClick={copyToClipboard}
              className="share-option w-full text-sm bg-muted hover:bg-muted/80 text-foreground py-2 px-3 rounded-lg flex items-center transition-all"
              role="menuitem"
            >
              <Copy className="h-4 w-4 mr-2" />
              {copied ? "Copiado!" : "Copiar link"}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
