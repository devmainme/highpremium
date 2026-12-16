'use client'

import { useState } from 'react'
import { MessageCircle } from 'lucide-react'

type FormData = {
  nome: string
  whatsapp: string
  veiculo: string
  ano: string
  motivo: string
  prazo: string
}

type FormErrors = Partial<Record<keyof FormData, string>>

function applyPhoneMask(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  if (digits.length <= 2) return digits.length ? `(${digits}` : ''
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.nome.trim()) errors.nome = 'Informe seu nome.'
  const digits = data.whatsapp.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 11) errors.whatsapp = 'Informe um WhatsApp válido com DDD.'
  if (!data.veiculo.trim()) errors.veiculo = 'Informe a marca e modelo do veículo.'
  const ano = Number(data.ano)
  if (!data.ano || ano < 1990 || ano > 2026) errors.ano = 'Informe um ano entre 1990 e 2026.'
  if (!data.motivo) errors.motivo = 'Selecione o motivo da revisão.'
  if (!data.prazo) errors.prazo = 'Selecione quando pretende realizar o serviço.'
  return errors
}

export function RevisaoForm() {
  const [form, setForm] = useState<FormData>({
    nome: '',
    whatsapp: '',
    veiculo: '',
    ano: '',
    motivo: '',
    prazo: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target
    if (name === 'whatsapp') {
      setForm((prev) => ({ ...prev, whatsapp: applyPhoneMask(value) }))
    } else {
      setForm((prev) => ({ ...prev, [name]: value }))
    }
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    const message = `Olá! Vim pelo site da High Premium e gostaria de solicitar um orçamento para revisão do meu veículo.\n\nNome: ${form.nome}\nVeículo: ${form.veiculo}\nAno: ${form.ano}\nMotivo da revisão: ${form.motivo}\nPretendo realizar o serviço: ${form.prazo}\n\nGostaria de saber mais sobre o orçamento e a disponibilidade para atendimento.`

    window.open(`https://wa.me/5522992135394?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-10 grid gap-5 md:grid-cols-2">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="nome" className="text-sm font-semibold text-white/80">
          Nome <span className="text-brand">*</span>
        </label>
        <input
          id="nome"
          name="nome"
          type="text"
          autoComplete="name"
          placeholder="Seu nome completo"
          value={form.nome}
          onChange={handleChange}
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-brand/60"
        />
        {errors.nome && <p className="text-xs text-red-400">{errors.nome}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="whatsapp" className="text-sm font-semibold text-white/80">
          WhatsApp com DDD <span className="text-brand">*</span>
        </label>
        <input
          id="whatsapp"
          name="whatsapp"
          type="tel"
          autoComplete="tel"
          placeholder="(22) 99999-9999"
          value={form.whatsapp}
          onChange={handleChange}
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-brand/60"
        />
        {errors.whatsapp && <p className="text-xs text-red-400">{errors.whatsapp}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="veiculo" className="text-sm font-semibold text-white/80">
          Marca e modelo do veículo <span className="text-brand">*</span>
        </label>
        <input
          id="veiculo"
          name="veiculo"
          type="text"
          placeholder="Ex: Chevrolet Onix"
          value={form.veiculo}
          onChange={handleChange}
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-brand/60"
        />
        {errors.veiculo && <p className="text-xs text-red-400">{errors.veiculo}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="ano" className="text-sm font-semibold text-white/80">
          Ano do veículo <span className="text-brand">*</span>
        </label>
        <input
          id="ano"
          name="ano"
          type="number"
          min={1990}
          max={2026}
          placeholder="Ex: 2020"
          value={form.ano}
          onChange={handleChange}
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-brand/60"
        />
        {errors.ano && <p className="text-xs text-red-400">{errors.ano}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="motivo" className="text-sm font-semibold text-white/80">
          Qual é o motivo da sua revisão? <span className="text-brand">*</span>
        </label>
        <select
          id="motivo"
          name="motivo"
          value={form.motivo}
          onChange={handleChange}
          className="rounded-xl border border-white/10 bg-ink px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand/60"
        >
          <option value="" disabled>
            Selecione uma opção
          </option>
          <option value="Minha revisão está atrasada">Minha revisão está atrasada</option>
          <option value="Quero realizar uma manutenção preventiva">Quero realizar uma manutenção preventiva</option>
          <option value="Vou viajar e preciso revisar meu carro">Vou viajar e preciso revisar meu carro</option>
          <option value="Meu veículo está apresentando problemas">Meu veículo está apresentando problemas</option>
          <option value="Gostaria de receber um orçamento">Gostaria de receber um orçamento</option>
        </select>
        {errors.motivo && <p className="text-xs text-red-400">{errors.motivo}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="prazo" className="text-sm font-semibold text-white/80">
          Quando pretende realizar o serviço? <span className="text-brand">*</span>
        </label>
        <select
          id="prazo"
          name="prazo"
          value={form.prazo}
          onChange={handleChange}
          className="rounded-xl border border-white/10 bg-ink px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand/60"
        >
          <option value="" disabled>
            Selecione uma opção
          </option>
          <option value="O mais breve possível">O mais breve possível</option>
          <option value="Nesta semana">Nesta semana</option>
          <option value="Nos próximos 15 dias">Nos próximos 15 dias</option>
          <option value="Nos próximos 30 dias">Nos próximos 30 dias</option>
          <option value="Ainda estou pesquisando">Ainda estou pesquisando</option>
        </select>
        {errors.prazo && <p className="text-xs text-red-400">{errors.prazo}</p>}
      </div>

      <div className="md:col-span-2">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-base font-bold uppercase tracking-wide text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5 animate-pulse-button"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
          SOLICITAR ORÇAMENTO PELO WHATSAPP
        </button>
        <p className="mt-3 text-center text-xs text-white/40">
          Seus dados serão utilizados exclusivamente para atendimento da sua solicitação.
        </p>
      </div>
    </form>
  )
}
