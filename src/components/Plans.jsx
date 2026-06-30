import { useState } from 'react'
import SignUpModal from './SignUpModal'

const PLANS = [
  {
    name: 'Essencial',
    price: '89',
    featured: false,
    features: ['Acesso à área de musculação', 'Avaliação física inicial', 'Armário diário', 'Horário comercial'],
    cta: 'Assinar Essencial',
  },
  {
    name: 'Completo',
    price: '129',
    featured: true,
    features: [
      'Tudo do Essencial',
      'Aulas coletivas inclusas',
      'Acompanhamento mensal',
      'Acesso 24h',
      'Convite a eventos da casa',
    ],
    cta: 'Assinar Completo',
  },
  {
    name: 'Premium',
    price: '179',
    featured: false,
    features: [
      'Tudo do Completo',
      'Personal trainer semanal',
      'Plano nutricional',
      'Lounge & armário fixo',
      'Convidado livre',
    ],
    cta: 'Assinar Premium',
  },
]

function PlanCard({ plan, onAssinar }) {
  const featured = plan.featured
  return (
    <div
      className={`reveal relative rounded-sm p-8 md:p-10 flex flex-col transition-all duration-300 hover:-translate-y-1 ${
        featured
          ? 'bg-offwhite text-escuro shadow-punch md:-translate-y-4 scale-[1.02] border-4 border-verde'
          : 'bg-offwhite border border-escuro/10 text-escuro shadow-suave'
      }`}
    >
      {featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-verde text-escuro text-[10px] uppercase tracking-[0.25em] px-4 py-1 rounded-sm font-bold">
          Mais popular
        </span>
      )}
      <p className="text-xs uppercase tracking-[0.3em] text-terracota">
        {plan.name}
      </p>
      <div className="flex items-baseline gap-1 mt-5 mb-8">
        <span className="text-xl font-light align-top">R$</span>
        <span className="font-display text-5xl md:text-6xl">{plan.price}</span>
        <span className="text-sm opacity-70">/mês</span>
      </div>

      <span className={`h-px w-full mb-7 ${featured ? 'bg-escuro/20' : 'bg-escuro/10'}`} />

      <ul className="space-y-3 mb-10 flex-1">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm">
            <span
              className={`mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-sm text-xs ${
                featured ? 'bg-verde text-escuro' : 'bg-terracota/10 text-terracota'
              }`}
            >
              ✓
            </span>
            <span className={featured ? 'text-escuro/80' : 'text-escuro/70'}>{f}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => onAssinar(plan)}
        className={`inline-flex items-center justify-center px-6 py-3.5 rounded-sm font-medium tracking-wide transition-all duration-300 ${
          featured
            ? 'bg-escuro text-offwhite hover:bg-escuro/85'
            : 'bg-terracota text-offwhite hover:bg-escuro'
        }`}
      >
        {plan.cta}
      </button>
    </div>
  )
}

export default function Plans() {
  const [planoSelecionado, setPlanoSelecionado] = useState(null)

  return (
    <section id="planos" className="py-20 md:py-28 bg-escuro text-offwhite texture-grid">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal text-center mb-14">
          <p className="section-label mb-4">Planos</p>
          <h2 className="font-display text-offwhite text-4xl md:text-6xl uppercase leading-none">
            Escolha o seu <span className="text-verde">ritmo</span>.
          </h2>
          <p className="text-offwhite/60 mt-5 max-w-xl mx-auto font-light">
            Sem fidelidade, sem letras miúdas.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {PLANS.map((p) => (
            <PlanCard key={p.name} plan={p} onAssinar={setPlanoSelecionado} />
          ))}
        </div>
      </div>

      {planoSelecionado && (
        <SignUpModal plan={planoSelecionado} onClose={() => setPlanoSelecionado(null)} />
      )}
    </section>
  )
}