const INSTAGRAM_URL = 'https://www.instagram.com/primefitnessuniversitario/'
const WHATSAPP_NUMBER = '5567993424949'

function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 1.62c-3.15 0-3.5.01-4.74.07-.9.04-1.39.19-1.71.32-.43.17-.74.37-1.06.69-.32.32-.52.63-.69 1.06-.13.32-.28.81-.32 1.71-.06 1.24-.07 1.59-.07 4.74s.01 3.5.07 4.74c.04.9.19 1.39.32 1.71.17.43.37.74.69 1.06.32.32.63.52 1.06.69.32.13.81.28 1.71.32 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c.9-.04 1.39-.19 1.71-.32.43-.17.74-.37 1.06-.69.32-.32.52-.63.69-1.06.13-.32.28-.81.32-1.71.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.04-.9-.19-1.39-.32-1.71a2.85 2.85 0 0 0-.69-1.06 2.85 2.85 0 0 0-1.06-.69c-.32-.13-.81-.28-1.71-.32-1.24-.06-1.59-.07-4.74-.07Zm0 2.76a5.46 5.46 0 1 1 0 10.92 5.46 5.46 0 0 1 0-10.92Zm0 9a3.54 3.54 0 1 0 0-7.08 3.54 3.54 0 0 0 0 7.08Zm6.95-9.22a1.27 1.27 0 1 1-2.55 0 1.27 1.27 0 0 1 2.55 0Z" />
    </svg>
  )
}

function IconWhatsapp() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M.06 24l1.68-6.13a11.86 11.86 0 0 1-1.6-5.95C.14 5.34 5.5 0 12.07 0a11.82 11.82 0 0 1 8.4 3.49 11.78 11.78 0 0 1 3.48 8.4c0 6.56-5.35 11.9-11.92 11.9a11.96 11.96 0 0 1-5.7-1.45L.06 24Zm6.6-3.8c1.68.99 3.28 1.58 5.4 1.58 5.45 0 9.89-4.43 9.9-9.87a9.82 9.82 0 0 0-2.89-6.99 9.8 9.8 0 0 0-6.98-2.9c-5.46 0-9.9 4.43-9.9 9.87 0 2.23.65 3.9 1.74 5.65l-1 3.63 3.73-.97Zm11.4-5.65c-.07-.12-.27-.2-.57-.35-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47 0 1.46 1.06 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.28.17-1.41Z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-escuro text-offwhite/70">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <p className="font-display text-offwhite tracking-[0.25em] text-xl">
              PRIME<span className="text-verde">.</span>
            </p>
            <p className="mt-4 text-sm leading-relaxed font-light max-w-xs">
              Força, tradição e comunidade sob o mesmo teto. Uma academia no coração do Universitário,
              Campo Grande — MS.
            </p>

            <div className="flex items-center gap-3 mt-6">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Prime Fitness"
                className="inline-flex items-center justify-center h-10 w-10 rounded-sm border border-offwhite/20 text-offwhite/80 hover:bg-verde hover:text-escuro hover:border-verde transition-all duration-300"
              >
                <IconInstagram />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar no WhatsApp"
                className="inline-flex items-center justify-center h-10 w-10 rounded-sm border border-offwhite/20 text-offwhite/80 hover:bg-verde hover:text-escuro hover:border-verde transition-all duration-300"
              >
                <IconWhatsapp />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-offwhite/50 mb-4">Navegação</p>
            <ul className="space-y-2 text-sm">
              <li><a href="#sobre" className="hover:text-verde transition-colors">Sobre</a></li>
              <li><a href="#beneficios" className="hover:text-verde transition-colors">Benefícios</a></li>
              <li><a href="#planos" className="hover:text-verde transition-colors">Planos</a></li>
              <li><a href="#galeria" className="hover:text-verde transition-colors">Galeria</a></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-offwhite/50 mb-4">Contato</p>
            <ul className="space-y-2 text-sm">
              <li>Av. Guaicurus, 3414</li>
              <li>Universitário · Campo Grande — MS</li>
              <li>CEP 79063-080</li>
              <li>ola@primefitness.com.br</li>
            </ul>
          </div>

          {/* Horários */}
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-offwhite/50 mb-4">Horários</p>
            <ul className="space-y-2 text-sm">
              <li>Seg–Sex · 06h às 23h</li>
              <li>Sábado · 08h às 18h</li>
              <li>Domingo · 09h às 13h</li>
              <li className="text-verde/80">Completo · 24h</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-offwhite/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-offwhite/40">
          <p>© {new Date().getFullYear()} Prime Fitness Universitário. Todos os direitos reservados.</p>
          <p className="tracking-[0.2em] uppercase">Força · Tradição · Disciplina</p>
        </div>
      </div>
    </footer>
  )
}