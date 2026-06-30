const INFO = [
  {
    icon: '📍',
    titulo: 'Endereço',
    linhas: ['Av. Guaicurus, 3414', 'Universitário · Campo Grande — MS'],
    accent: 'verde',
  },
  {
    icon: '💵',
    titulo: 'Planos',
    linhas: ['A partir de R$ 89/mês', 'Sem fidelidade'],
    accent: 'laranja',
    href: '#planos',
  },
  {
    icon: '📝',
    titulo: 'Como começar',
    linhas: ['1 · Escolha o plano', '2 · Agende a avaliação', '3 · Comece a treinar'],
    accent: 'verde',
    href: '#cta',
  },
  {
    icon: '👨‍🏫',
    titulo: 'Instrutor',
    linhas: ['Sim — personal e', 'acompanhamento incluso'],
    accent: 'laranja',
  },
  {
    icon: '❄️',
    titulo: 'Climatizado',
    linhas: ['Sim — ambiente', 'climatizado o ano todo'],
    accent: 'verde',
  },
]

export default function InfoRapida() {
  return (
    <section id="info" className="bg-escuro text-offwhite texture-grid py-14 md:py-20 border-t-4 border-verde">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <h2 className="font-display text-3xl md:text-5xl uppercase leading-none">
            Tudo que você precisa <span className="text-verde">em um olhar</span>
          </h2>
          <p className="text-offwhite/60 text-sm uppercase tracking-[0.2em]">Informação direta · sem enrolação</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {INFO.map((item, i) => {
            const isLime = item.accent === 'verde'
            const ring = isLime ? 'hover:border-verde' : 'hover:border-terracota'
            const iconBg = isLime ? 'bg-verde text-escuro' : 'bg-terracota text-offwhite'
            const content = (
              <>
                <div className={`w-11 h-11 flex items-center justify-center text-xl rounded-sm mb-4 ${iconBg}`}>
                  {item.icon}
                </div>
                <p className="font-display text-lg uppercase tracking-wide mb-2">{item.titulo}</p>
                <ul className="space-y-0.5 text-sm text-offwhite/70 font-light">
                  {item.linhas.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </>
            )
            return item.href ? (
              <a
                key={item.titulo}
                href={item.href}
                className={`reveal block bg-cinza rounded-sm p-6 border border-cinza transition-all duration-300 hover:-translate-y-1 ${ring}`}
                style={{ transitionDelay: `${i * 0.06}s` }}
              >
                {content}
              </a>
            ) : (
              <div
                key={item.titulo}
                className={`reveal bg-cinza rounded-sm p-6 border border-cinza transition-all duration-300 hover:-translate-y-1 ${ring}`}
                style={{ transitionDelay: `${i * 0.06}s` }}
              >
                {content}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}