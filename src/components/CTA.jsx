const MAPS_QUERY = 'Av. Guaicurus, 3414, Universitário, Campo Grande - MS'

// Embed do Google Maps (sem chave) para o endereço da academia.
const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(
  'Av. Guaicurus, 3414, Universitário, Campo Grande - MS, 79063-080'
)}&output=embed`

const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAPS_QUERY)}`

export default function CTA() {
  return (
    <section id="localizacao" className="py-20 md:py-28 bg-cinza text-offwhite">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal text-center mb-12">
          <p className="section-label mb-4">Localização</p>
          <h2 className="font-display text-4xl md:text-6xl uppercase leading-none">
            Onde nos <span className="text-verde">encontrar</span>.
          </h2>
        </div>

        <div className="grid md:grid-cols-5 gap-8 items-stretch">
          {/* Endereço */}
          <div className="md:col-span-2 flex flex-col justify-center">
            <p className="text-offwhite/85 text-lg leading-relaxed font-light">
              Av. Guaicurus, 3414 — Universitário
              <br />
              Campo Grande — MS · CEP 79063-080
            </p>
            <ul className="mt-6 space-y-2 text-sm text-offwhite/70 font-light">
              <li>Seg–Sex · 06h às 23h</li>
              <li>Sábado · 08h às 18h</li>
              <li>Domingo · 09h às 13h</li>
              <li className="text-verde/80">Plano Completo · 24h</li>
            </ul>
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center mt-8 self-start px-8 py-3.5 bg-verde text-escuro font-bold uppercase tracking-wide rounded-sm transition-all duration-300 hover:bg-escuro hover:text-verde shadow-punch"
            >
              Abrir no Google Maps
            </a>
          </div>

          {/* Mapa */}
          <div className="md:col-span-3 rounded-sm overflow-hidden border border-offwhite/10 shadow-suave min-h-[320px]">
            <iframe
              src={MAPS_EMBED}
              title="Localização da Prime Fitness Universitário"
              className="w-full h-full min-h-[320px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}