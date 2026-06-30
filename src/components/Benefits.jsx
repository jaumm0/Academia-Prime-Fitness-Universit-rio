const BENEFITS = [
  { icon: '🏋️', title: 'Equipamentos premium', desc: 'Máquinas e pesos livres de alto padrão.' },
  { icon: '👨‍🏫', title: 'Instrutor do seu lado', desc: 'Personal e acompanhamento incluso.' },
  { icon: '❄️', title: 'Ambiente climatizado', desc: 'Clima controlado o ano todo.' },
  { icon: '🔥', title: 'Treino personalizado', desc: 'Plano ajustado ao seu objetivo.' },
  { icon: '🕒', title: 'Acesso 24h', desc: 'Treine cedo ou feche a noite.' },
  { icon: '🤝', title: 'Comunidade forte', desc: 'Gente que treina e cresce junto.' },
]

export default function Benefits() {
  return (
    <section id="beneficios" className="py-20 md:py-28 bg-areia">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal text-center mb-14">
          <p className="section-label mb-4">Por que treinar aqui</p>
          <h2 className="font-display text-escuro text-4xl md:text-6xl uppercase leading-none">
            O essencial, <span className="text-terracota">bem feito.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BENEFITS.map((b, i) => (
            <article
              key={b.title}
              className="reveal group bg-offwhite border-l-4 border-verde rounded-sm p-7 shadow-suave
                hover:-translate-y-1 hover:border-terracota transition-all duration-300"
              style={{ transitionDelay: `${i * 0.06}s` }}
            >
              <div className="text-3xl mb-4">{b.icon}</div>
              <h3 className="font-display text-escuro text-xl uppercase tracking-wide mb-2">{b.title}</h3>
              <p className="text-escuro/65 text-sm leading-relaxed font-light">{b.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}