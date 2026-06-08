import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { useLang } from '../context/LangContext'
import { t } from '../data/i18n'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { lang, setLang } = useLang()

  const links = [
    { label: t.nav.tours[lang],   href: "#tours" },
    { label: t.nav.about[lang],   href: "#nosotros" },
    { label: t.nav.gallery[lang], href: "#galeria" },
    { label: t.nav.contact[lang], href: "#contacto" },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-forest-900/95 backdrop-blur-md shadow-lg" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="/" className="flex items-center">
          <img
            src="/logo.png"
            alt="Fortuna Tours"
            className="h-10 w-auto object-contain"
            onError={(e) => {
              const target = e.currentTarget
              target.style.display = "none"
              const span = document.createElement("span")
              span.className = "font-serif font-bold text-lg text-white tracking-wide"
              span.textContent = "Fortuna Tours"
              target.parentElement?.appendChild(span)
            }}
          />
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l.label} href={l.href} className="text-white/80 hover:text-white text-sm tracking-wide transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
            className="text-white/70 hover:text-white text-sm font-medium border border-white/30 hover:border-white px-3 py-1.5 rounded-full transition-all duration-200"
          >
            {lang === 'en' ? 'ES' : 'EN'}
          </button>
          <a href="#contacto" className="hidden md:block border border-white/40 hover:bg-white hover:text-forest-900 text-white text-sm font-medium px-5 py-2 rounded-full transition-all duration-300">
            {t.nav.book[lang]}
          </a>
          <button onClick={() => setOpen(!open)} className="md:hidden text-white" aria-label="Menu">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-forest-900/98 backdrop-blur-md px-6 py-6 flex flex-col gap-5 border-t border-white/10">
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="text-white/80 hover:text-white text-sm tracking-wide transition-colors">
              {l.label}
            </a>
          ))}
          <a href="#contacto" className="bg-forest-400 text-white text-sm font-medium px-5 py-3 rounded-full text-center">
            {t.nav.book[lang]}
          </a>
        </div>
      )}
    </header>
  )
}