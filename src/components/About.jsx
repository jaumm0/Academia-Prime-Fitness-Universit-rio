export default function About() {
  return (
    <section id="sobre" className="py-20 md:py-28 bg-offwhite">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Text */}
        <div className="reveal">
          <p className="section-label mb-5">A academia</p>
          <h2 className="font-display text-escuro text-4xl md:text-6xl leading-none uppercase mb-6">
            Um ambiente feito <span className="text-terracota">para evoluir</span>.
          </h2>
          <p className="text-escuro/75 text-base md:text-lg leading-relaxed font-light">
            Estrutura completa, equipamentos premium e instrutor do seu lado. Aqui você treina sério,
            com clima e horário que cabem na sua rotina.
          </p>

          <div className="mt-10 flex items-center gap-8">
            <div>
              <p className="font-display text-4xl text-terracota">2</p>
              <p className="text-xs uppercase tracking-[0.2em] text-escuro/55 mt-1">Anos</p>
            </div>
            <span className="h-10 w-px bg-escuro/15" />
            <div>
              <p className="font-display text-4xl text-terracota">600+</p>
              <p className="text-xs uppercase tracking-[0.2em] text-escuro/55 mt-1">Membros</p>
            </div>
            <span className="h-10 w-px bg-escuro/15" />
            <div>
              <p className="font-display text-4xl text-terracota">12h</p>
              <p className="text-xs uppercase tracking-[0.2em] text-escuro/55 mt-1">Acesso</p>
            </div>
          </div>
        </div>

        {/* Image with frame */}
        <div className="reveal relative" style={{ transitionDelay: '0.15s' }}>
          <div className="absolute -inset-3 border border-areia rounded-sm" />
          <div className="absolute -inset-1 border border-verde rounded-sm" />
          <img
            src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=900&q=80"
            alt="Ambiente acolhedor da academia"
            className="relative w-full h-[460px] md:h-[560px] object-cover rounded-sm shadow-suave"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}