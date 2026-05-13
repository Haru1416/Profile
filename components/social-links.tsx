"use client"

// Links das redes sociais com ícones oficiais
const socialLinks = [
  {
    name: "Instagram",
    url: "https://instagram.com/seuusuario",
    icon: "/icons/instagram.png",
  },
  {
    name: "TikTok",
    url: "https://tiktok.com/@seuusuario",
    icon: "/icons/tiktok.png",
  },
  {
    name: "X",
    url: "https://x.com/seuusuario",
    icon: "/icons/x.png",
  },
]

export function SocialLinks() {
  return (
    <div className="flex items-center justify-center gap-6">
      {socialLinks.map((link, index) => (
        <a 
          key={link.name} 
          href={link.url} 
          target="_blank" 
          rel="noopener noreferrer"
          aria-label={link.name}
          className="
            w-16 h-16 
            flex items-center justify-center 
            rounded-2xl 
            overflow-hidden
            md3-elevation-2 
            transition-all duration-300 
            hover:md3-elevation-4 
            hover:scale-110
            social-button
            animate-scale-in
          "
          style={{ animationDelay: `${(index + 1) * 100}ms`, opacity: 0 }}
        >
          <img 
            src={link.icon} 
            alt={link.name} 
            className="w-full h-full object-cover"
          />
        </a>
      ))}
    </div>
  )
}
