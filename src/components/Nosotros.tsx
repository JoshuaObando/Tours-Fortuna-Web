import { useLang } from '../context/LangContext';
import { t } from '../data/i18n';

const Nosotros = () => {
  const { lang } = useLang();
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <>
      {/* HERO MÁS COMERCIAL Y PREMIUM */}
      <section id="nosotros" className="relative min-h-[92vh] flex items-center overflow-hidden scroll-mt-24">
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-emerald-950/70 to-black/90" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <div className="inline-flex items-center gap-3 bg-emerald-600/90 backdrop-blur-md px-8 py-4 rounded-2xl border border-emerald-400/30">
              <div className="w-3 h-3 bg-emerald-300 rounded-full animate-pulse" />
              <span className="uppercase tracking-[3px] text-emerald-100 text-sm font-semibold">Guía Local • La Fortuna, Costa Rica</span>
            </div>

            <h2 className="font-serif text-6xl md:text-7xl lg:text-[82px] leading-none tracking-tighter text-white">
              {t.nosotros.title[lang]}
            </h2>

            <p className="text-3xl md:text-4xl text-white/90 font-light max-w-lg">
              {t.nosotros.subtitle?.[lang]}
            </p>

            <div className="flex flex-wrap gap-4 pt-6">
              <a href="#tours" 
                 className="bg-white text-emerald-950 font-semibold px-12 py-6 rounded-2xl text-xl hover:bg-emerald-100 hover:scale-105 transition-all shadow-xl">
                {t.nosotros.ctaButton[lang]}
              </a>
              <a href="#contacto" 
                 className="border-2 border-white/80 text-white font-medium px-10 py-6 rounded-2xl text-xl hover:bg-white/10 transition-all">
                {lang === 'es' ? 'Hablar con el Guía' : 'Talk to the Guide'}
              </a>
            </div>
          </div>

          {/* Imagen Hero Mejorada */}
          <div className="relative group">
            <div className="absolute -inset-6 bg-gradient-to-br from-emerald-500/30 to-transparent rounded-[3rem] rotate-3 group-hover:rotate-6 transition-all duration-700" />
            <img
              src={`${baseUrl}assets/nosotros/rana.jpg`}
              alt="Experiencia única en La Fortuna"
              className="relative rounded-3xl shadow-2xl w-full aspect-square lg:aspect-[4/3.5] object-cover group-hover:scale-[1.03] transition-transform duration-700"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* CONTENIDO PRINCIPAL - MÁS COMERCIAL */}
      <section className="py-28 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Historia */}
          <div className="max-w-3xl mx-auto text-center mb-24">
            <div className="prose prose-xl text-stone-600 leading-relaxed tracking-wide">
              {t.nosotros.history[lang]}
            </div>
          </div>

          {/* Fotos del Guía - Más Premium */}
          <div className="mb-28">
            <h3 className="text-5xl font-serif text-center mb-6 text-stone-900 tracking-tight">
              {t.nosotros.meetGuide[lang]}
            </h3>
            <p className="text-center text-stone-600 mb-16 max-w-lg mx-auto text-xl">
              {t.nosotros.guideSubtitle[lang]}
            </p>

            <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
              <div className="group relative rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500">
                <img 
                  src={`${baseUrl}assets/nosotros/cunado1.jpeg`} 
                  alt="Guía Local La Fortuna"
                  className="w-full aspect-[16/13] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all flex items-end p-10">
                  <p className="text-white text-2xl font-semibold">Autenticidad 100% Local</p>
                </div>
              </div>

              <div className="group relative rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500">
                <img 
                  src={`${baseUrl}assets/nosotros/cunado2.jpeg`} 
                  alt="Guía en el Volcán Arenal"
                  className="w-full aspect-[16/13] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all flex items-end p-10">
                  <p className="text-white text-2xl font-semibold">+10 Años de Experiencia</p>
                </div>
              </div>
            </div>
          </div>

          {/* Beneficios - Diseño Más Comercial */}
          <div className="mb-28">
            <h3 className="text-4xl font-semibold text-center mb-16 text-stone-900">
              {t.nosotros.benefitsTitle[lang]}
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  emoji: "🌋", 
                  title: {en:"Expert Local Knowledge", es:"Conocimiento Local Experto"}, 
                  desc: {en:"Born and raised here. We know every trail, waterfall, and hidden spot.", es:"Nacido aquí. Conocemos cada sendero, cascada y rincón secreto."} 
                },
                { 
                  emoji: "👥", 
                  title: {en:"Small & Personal Groups", es:"Grupos Pequeños y Personales"}, 
                  desc: {en:"Maximum 8 people. More attention, better photos, real connection.", es:"Máximo 8 personas. Más atención, mejores fotos y conexión real."} 
                },
                { 
                  emoji: "🌿", 
                  title: {en:"Responsible & Sustainable", es:"Responsable y Sostenible"}, 
                  desc: {en:"We protect the environment and support local families.", es:"Protegemos el medio ambiente y apoyamos a las familias locales."} 
                }
              ].map((benefit, i) => (
                <div key={i} className="group bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border border-stone-100">
                  <div className="text-7xl mb-8 group-hover:scale-110 transition-transform duration-300">{benefit.emoji}</div>
                  <h4 className="font-semibold text-3xl mb-5 text-stone-900">
                    {benefit.title[lang]}
                  </h4>
                  <p className="text-stone-600 text-lg leading-relaxed">
                    {benefit.desc[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA FINAL - Muy Comercial */}
          <div className="bg-gradient-to-br from-emerald-900 to-stone-950 text-white rounded-3xl p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff15_0%,transparent_60%)]" />
            
            <h3 className="text-5xl md:text-6xl font-serif tracking-tighter mb-8 relative z-10">
              {t.nosotros.ctaTitle[lang]}
            </h3>
            
            <p className="text-emerald-100 text-2xl max-w-lg mx-auto mb-12 relative z-10 font-light">
              {lang === 'es' 
                ? 'Transforma tu viaje en una experiencia inolvidable con el mejor guía local.' 
                : 'Turn your trip into an unforgettable experience with the best local guide.'}
            </p>
            
            <a 
              href="#tours" 
              className="relative z-10 inline-block bg-white text-emerald-900 font-bold px-16 py-7 rounded-2xl text-2xl hover:bg-emerald-50 hover:scale-105 active:scale-95 transition-all shadow-2xl"
            >
              {t.nosotros.ctaButton[lang]} →
            </a>
          </div>

        </div>
      </section>
    </>
  );
};

export default Nosotros;