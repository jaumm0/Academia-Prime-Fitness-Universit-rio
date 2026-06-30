const TESTIMONIALS = [
  {
    name: 'Marina Costa',
    role: 'Membro há 3 anos',
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    quote:
      'É o único lugar onde eu realmente desacelero para treinar. O ambiente acolhe, e a comunidade empurra sem pressionar.',
  },
  {
    name: 'Rafael Andrade',
    role: 'Membro há 5 anos',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    quote:
      'Saí de treinos sem rumo para um plano sério. Aqui a disciplina virou hábito, e o hábito virou resultado que ficou.',
  },
  {
    name: 'Helena Martins',
    role: 'Membro há 2 anos',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80',
    quote:
      'Mais que academia, virei parte de uma casa. O café da manhã depois do treino virou o melhor momento do meu dia.',
  },
]

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 md:py-28 bg-areia">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal text-center mb-14">
          <p className="section-label mb-4">Depoimentos</p>
          <h2 className="font-display text-escuro text-4xl md:text-6xl uppercase leading-none">Quem treina, fala.</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              className="reveal bg-offwhite border border-escuro/10 rounded-sm p-8 shadow-suave flex flex-col"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <span className="font-display text-terracota text-5xl leading-none mb-2">“</span>
              <blockquote className="text-escuro/75 leading-relaxed font-light italic mb-8 flex-1">
                {t.quote}
              </blockquote>
              <figcaption className="flex items-center gap-4 pt-6 border-t border-escuro/10">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border border-escuro/15"
                  style={{ filter: 'grayscale(1) sepia(0.35)' }}
                  loading="lazy"
                />
                <div>
                  <p className="font-display text-escuro text-base">{t.name}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-escuro/50 mt-0.5">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}