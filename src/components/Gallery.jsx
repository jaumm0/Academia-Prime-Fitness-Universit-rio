import gal1 from '../../img/gal-1.jpg'
import gal2 from '../../img/gal-2.jpg'
import gal3 from '../../img/gal-3.jpg'
import gal4 from '../../img/gal-4.jpg'

const IMAGES = [
  {
    src: gal1,
    alt: 'Espaço interno',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    src: gal2,
    alt: 'Equipamentos',
    span: '',
  },
  {
    src: gal3,
    alt: 'Treino com halteres',
    span: '',
  },
  {
    src: gal4,
    alt: 'Área social',
    span: 'md:col-span-2',
  },
]

export default function Gallery() {
  return (
    <section id="galeria" className="py-20 md:py-28 bg-offwhite">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal text-center mb-14">
          <p className="section-label mb-4">Galeria</p>
          <h2 className="font-display text-escuro text-4xl md:text-6xl uppercase leading-none">
            O ambiente <span className="text-terracota">da casa</span>.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {IMAGES.map((img, i) => (
            <div
              key={i}
              className={`reveal group relative overflow-hidden rounded-sm border border-escuro/10 shadow-suave ${img.span}`}
              style={{ transitionDelay: `${i * 0.06}s` }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-escuro/0 group-hover:bg-escuro/25 transition-colors duration-500" />
              <span className="absolute bottom-0 left-0 right-0 p-4 text-offwhite text-xs uppercase tracking-[0.25em] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                {img.alt}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}