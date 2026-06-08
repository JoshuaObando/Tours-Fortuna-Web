import { useLang } from '../context/LangContext'
import { t } from '../data/i18n'

export default function Hero() {
  const { lang } = useLang()
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src="https://www.pexels.com/download/video/36662662/"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <p className="text-forest-100 text-sm font-medium tracking-[3px] uppercase mb-6">
          {t.hero.badge[lang]}
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-6">
          {t.hero.title1[lang]}<br />
          <em className="text-forest-100 not-italic">{t.hero.title2[lang]}</em>
        </h1>
        <p className="text-white/75 text-lg md:text-xl max-w-xl mx-auto leading-relaxed mb-10 font-light">
          {t.hero.sub[lang]}
        </p>
        <a href="#tours" className="inline-block bg-forest-400 hover:bg-forest-600 text-white px-10 py-4 rounded-full font-medium transition-all duration-300 hover:scale-105">
          {t.hero.cta[lang]}
        </a>
      </div>

    </section>
  )
}