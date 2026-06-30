import { useEffect, useState } from 'react'
import faixaPrincipal from '../../img/faixa principal.png'

function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-escuro/90 backdrop-blur-sm shadow-suave' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#topo" className="font-display text-offwhite tracking-[0.25em] text-lg">
          PRIME<span className="text-verde">.</span>
        </a>
        <div className="hidden sm:flex items-center gap-8">
          <a href="#sobre" className="text-sm text-offwhite/80 hover:text-verde transition-colors">
            Sobre
          </a>
          <a href="#beneficios" className="text-sm text-offwhite/80 hover:text-verde transition-colors">
            Benefícios
          </a>
          <a href="#planos" className="text-sm text-offwhite/80 hover:text-verde transition-colors">
            Planos
          </a>
          <a href="#galeria" className="text-sm text-offwhite/80 hover:text-verde transition-colors">
            Galeria
          </a>
        </div>
        <a
          href="#localizacao"
          className="text-xs uppercase tracking-[0.2em] text-offwhite border border-offwhite/40 px-4 py-2 rounded-sm hover:bg-verde hover:border-verde transition-all"
        >
          Aula Experimental
        </a>
      </nav>
    </header>
  )
}

export default function Hero() {
  return (
    <section id="topo" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={faixaPrincipal}
          alt="Interior da academia com madeira e ferro"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-escuro/85 via-escuro/55 to-transparent" />
      </div>

      <Nav />

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 sm:ml-16 lg:ml-24 text-left pt-24">
        <div className="animate-rise">
          <p className="section-label text-verde mb-6">Academia · Campo Grande · MS</p>
        </div>
        <h1
          className="animate-rise font-display text-offwhite text-5xl sm:text-6xl md:text-8xl leading-[0.95] uppercase"
          style={{ animationDelay: '0.15s' }}
        >
          Treine forte.
          <br />
          <span className="text-verde">Viva melhor.</span>
        </h1>

        <p
          className="animate-rise max-w-lg text-offwhite text-lg md:text-xl leading-relaxed font-normal mt-8 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
          style={{ animationDelay: '0.3s' }}
        >
          Ambiente climatizado, instrutor do seu lado e planos a partir de <strong className="font-semibold text-verde">R$ 89/mês</strong>.
        </p>

        <div
          className="animate-rise flex flex-col sm:flex-row items-center justify-start gap-4 mt-12"
          style={{ animationDelay: '0.45s' }}
        >
          <a
            href="#planos"
            className="btn-primary w-full sm:w-auto text-base px-10 py-4 shadow-punch"
          >
            Ver planos
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-offwhite/60 text-xs tracking-[0.3em] uppercase animate-pulse">
        Role para descobrir
      </div>
    </section>
  )
}