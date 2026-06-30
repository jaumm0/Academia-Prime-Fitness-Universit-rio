import { useState } from 'react'

// Número do WhatsApp que recebe as inscrições (DDI + DDD + número).
// Troque pelo número real da academia. Ex.: 5567999999999
const WHATSAPP_NUMBER = '5567993404143'

export default function SignUpModal({ plan, onClose }) {
  const [form, setForm] = useState({
    nome: '',
    telefone: '',
    email: '',
    nascimento: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const formatarData = (valor) => {
    const apenasDigitos = valor.replace(/\D/g, '').slice(0, 8)
    let formatado = apenasDigitos
    if (apenasDigitos.length > 4) {
      formatado = `${apenasDigitos.slice(0, 2)}/${apenasDigitos.slice(2, 4)}/${apenasDigitos.slice(4)}`
    } else if (apenasDigitos.length > 2) {
      formatado = `${apenasDigitos.slice(0, 2)}/${apenasDigitos.slice(2)}`
    }
    return formatado
  }

  const handleDataChange = (e) => {
    setForm({ ...form, nascimento: formatarData(e.target.value) })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const mensagem =
      `*Nova inscrição - Plano ${plan.name}*%0A` +
      `*Valor:* R$ ${plan.price}/mês%0A` +
      `---------------------%0A` +
      `*Nome:* ${form.nome}%0A` +
      `*Telefone:* ${form.telefone}%0A` +
      `*E-mail:* ${form.email}%0A` +
      `*Nascimento/Idade:* ${form.nascimento}`

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensagem}`
    window.open(url, '_blank')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-escuro/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-offwhite rounded-sm border border-escuro/10 shadow-suave p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Fechar"
          className="absolute top-4 right-4 text-escuro/60 hover:text-escuro transition-colors text-2xl leading-none"
        >
          ×
        </button>

        <p className="text-xs uppercase tracking-[0.3em] text-terracota mb-2">Inscrição</p>
        <h3 className="font-display text-escuro text-3xl uppercase leading-none mb-1">
          Plano {plan.name}
        </h3>
        <p className="text-escuro/60 text-sm mb-6">
          R$ {plan.price}/mês · preencha seus dados e envie no WhatsApp para confirmar.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-[0.2em] text-escuro/70 mb-1">
              Nome completo
            </label>
            <input
              name="nome"
              value={form.nome}
              onChange={handleChange}
              required
              className="w-full rounded-sm border border-escuro/15 px-3 py-2.5 text-escuro focus:outline-none focus:border-verde"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.2em] text-escuro/70 mb-1">
              Telefone / WhatsApp
            </label>
            <input
              name="telefone"
              value={form.telefone}
              onChange={handleChange}
              required
              className="w-full rounded-sm border border-escuro/15 px-3 py-2.5 text-escuro focus:outline-none focus:border-verde"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.2em] text-escuro/70 mb-1">
              E-mail
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full rounded-sm border border-escuro/15 px-3 py-2.5 text-escuro focus:outline-none focus:border-verde"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.2em] text-escuro/70 mb-1">
              Nascimento / Idade
            </label>
            <input
              name="nascimento"
              value={form.nascimento}
              onChange={handleDataChange}
              required
              placeholder="DD/MM/AAAA"
              inputMode="numeric"
              className="w-full rounded-sm border border-escuro/15 px-3 py-2.5 text-escuro focus:outline-none focus:border-verde"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-sm font-bold uppercase tracking-wide bg-verde text-escuro hover:bg-escuro hover:text-verde transition-all duration-300"
          >
            Enviar no WhatsApp
          </button>
        </form>
      </div>
    </div>
  )
}