import { useEffect, useRef, useState } from 'react'
import { tours } from '../data/tours'
import { Clock, Users, ChevronRight, ChevronLeft } from 'lucide-react'
import type { Tour } from '../data/tours'
import { useLang } from '../context/LangContext'
import { t } from '../data/i18n'

function TourCard({ tour, index }: { tour: Tour, index: number }) {
  const { lang } = useLang()
  const images = [tour.image, tour.image2 || tour.image, tour.image3 || tour.image]
  const [current, setCurrent] = useState(0)
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const timer = setInterval(() => setCurrent(c => (c + 1) % images.length), 3500)
    return () => clearInterval(timer)
  }, [])

  const prev = (e: React.MouseEvent) => { e.preventDefault(); setCurrent(c => (c - 1 + images.length) % images.length) }
  const next = (e: React.MouseEvent) => { e.preventDefault(); setCurrent(c => (c + 1) % images.length) }

  const waUrl = "https://wa.me/50688888888?text=" + encodeURIComponent(
    lang === 'en'
      ? "Hi! I'm interested in the " + tour.titleEn + " tour."
      : "Hola! Me interesa el tour " + tour.title + "."
  )

  return (
    <div
      ref={ref}
      style={{ transitionDelay: index * 120 + 'ms' }}
      className={"group relative bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-700 " + (visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10")}
    >
      <div className="relative h-64 overflow-hidden">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={lang === 'en' ? tour.titleEn : tour.title}
            className={"absolute inset-0 w-full h-full object-cover transition-all duration-700 " + (i === current ? "opacity-100 scale-100" : "opacity-0 scale-105")}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/20 backdrop-blur-sm hover:bg-white/40 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
          <ChevronLeft size={16} />
        </button>
        <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/20 backdrop-blur-sm hover:bg-white/40 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
          <ChevronRight size={16} />
        </button>
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, i) => (
            <button key={i} onClick={(e) => { e.preventDefault(); setCurrent(i) }} className={"w-1.5 h-1.5 rounded-full transition-all " + (i === current ? "bg-white w-4" : "bg-white/50")} />
          ))}
        </div>
        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-forest-600 text-xs font-medium px-3 py-1 rounded-full">
          {lang === 'en' ? tour.categoryEn : tour.category}
        </span>
        <div className="absolute bottom-8 left-4 right-4">
          <h3 className="font-serif text-2xl text-white font-bold drop-shadow-lg">
            {lang === 'en' ? tour.titleEn : tour.title}
          </h3>
        </div>
      </div>
      <div className="p-5">
        <p className="text-stone-500 text-sm leading-relaxed mb-4 line-clamp-2">
          {lang === 'en' ? tour.descriptionEn : tour.description}
        </p>
        <div className="flex items-center gap-4 text-stone-400 text-xs mb-4">
          <span className="flex items-center gap-1.5"><Clock size={13} className="text-forest-400" />{tour.duration}</span>
          <span className="flex items-center gap-1.5"><Users size={13} className="text-forest-400" />{tour.groupSize}</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-stone-400">{t.tours.from[lang]}</span>
            <div className="font-serif text-2xl font-bold text-forest-600">${tour.price}</div>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-forest-400 hover:bg-forest-600 text-white px-5 py-3 rounded-2xl text-sm font-medium transition-all duration-300 hover:gap-3"
          >
            {t.tours.book[lang]}
            <ChevronRight size={15} />
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Tours() {
  const { lang } = useLang()

  return (
    <section id="tours" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-4">
          <span className="text-forest-400 text-sm font-medium tracking-[2px] uppercase">{t.tours.label[lang]}</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <h2 className="font-serif text-4xl md:text-5xl text-stone-900 leading-tight max-w-lg">
            {t.tours.title[lang]}
          </h2>

        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {tours.map((tour, i) => (
            <TourCard key={tour.id} tour={tour} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}