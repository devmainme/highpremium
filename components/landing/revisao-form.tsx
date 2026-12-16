'use client'

import { useState } from 'react'
import { MessageCircle, ChevronRight, ChevronLeft, ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'

type FormData = {
  veiculo: string
  ano: string
  motivo: string
  prazo: string
  nome: string
  whatsapp: string
}

type FormErrors = Partial<Record<keyof FormData, string>>

const currentYear = new Date().getFullYear()
const maxYear = currentYear + 1 // contempla ano-modelo do próximo ano

function applyPhoneMask(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  if (digits.length <= 2) return digits.length ? `(${digits}` : ''
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}

function validateStep1(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.veiculo.trim()) errors.veiculo = 'Informe a marca e modelo do veículo.'
  const ano = Number(data.ano)
  if (!data.ano || ano < 1990 || ano > maxYear) errors.ano = `Informe um ano entre 1990 e ${maxYear}.`
  if (!data.motivo) errors.motivo = 'Selecione o motivo da revisão.'
  return errors
}

function validateStep2(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.prazo) errors.prazo = 'Selecione quando pretende realizar o serviço.'
  if (!data.nome.trim()) errors.nome = 'Informe seu nome.'
  const digits = data.whatsapp.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 11) errors.whatsapp = 'Informe um WhatsApp válido com DDD.'
  return errors
}

function pushPixelEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window !== 'undefined' && (window as unknown as Record<string, unknown>).fbq) {
    ;(window as unknown as Record<string, (...args: unknown[]) => void>).fbq('track', eventName, params)
  }
}

export function RevisaoForm() {
  const [step, setStep] = useState<1 | 2>(1)
  const [form, setForm] = useState<FormData>({
    veiculo: '',
    ano: '',
    motivo: '',
    prazo: '',
    nome: '',
    whatsapp: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [formStarted, setFormStarted] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target
    if (!formStarted) {
      setFormStarted(true)
      pushPixelEvent('FormStart')
    }
    if (name === 'whatsapp') {
      setForm((prev) => ({ ...prev, whatsapp: applyPhoneMask(value) }))
    } else {
      setForm((prev) => ({ ...prev, [name]: value }))
    }
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  function handleNext(e: React.FormEvent) {
    e.preventDefault()
    const errs = validateStep1(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})
    setStep(2)
    window.scrollTo({ top: document.getElementById('formulario')?.offsetTop ?? 0, behavior: 'smooth' })
  }

  function handleBack() {
    setStep(1)
    setErrors({})
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validateStep2(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    // Evento Lead — disparado antes de abrir o WhatsApp
    pushPixelEvent('Lead', {
      content_name: 'revisao-preventiva',
      content_category: 'formulario-qualificacao',
    })

    const message = [
      'Olá! Vim pelo site da High Premium e gostaria de solicitar um orçamento para revisão do meu veículo.',
      '',
      `Nome: ${form.nome}`,
      `Veículo: ${form.veiculo}`,
      `Ano: ${form.ano}`,
      `Motivo da revisão: ${form.motivo}`,
      `Pretendo realizar o serviço: ${form.prazo}`,
      '',
      'Gostaria de saber mais sobre o orçamento e a disponibilidade para atendimento.',
    ].join('\n')

    // Evento WhatsAppClick — secundário, disparado no redirecionamento
    pushPixelEvent('WhatsAppClick')

    window.open(`https://wa.me/5522992135394?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  const inputClass =
    'rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-brand/60 w-full'
  const selectClass =
    'rounded-xl border border-white/10 bg-ink px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand/60 w-full'
  const errorClass = 'text-xs text-red-400 mt-1'
  const labelClass = 'text-sm font-semibold text-white/80 mb-1.5 block'

  return (
    <div className="mt-10">
      {/* Indicador de progresso */}
      <div className="mb-8 flex items-center gap-3">
        <div className="flex flex-1 items-center gap-2">
          <span
            className={cn(
              'flex size-7 items-center justify-center rounded-full text-xs font-bold',
              step === 1 ? 'bg-brand text-ink' : 'bg-brand/20 text-brand',
            )}
          >
            1
          </span>
          <span className={cn('text-sm font-semibold', step === 1 ? 'text-white' : 'text-white/40')}>
            Seu veículo
          </span>
        </div>
        <div className="h-px flex-1 bg-white/10" />
        <div className="flex flex-1 items-center gap-2">
          <span
            className={cn(
              'flex size-7 items-center justify-center rounded-full text-xs font-bold',
              step === 2 ? 'bg-brand text-ink' : 'bg-white/10 text-white/40',
            )}
          >
            2
          </span>
          <span className={cn('text-sm font-semibold', step === 2 ? 'text-white' : 'text-white/40')}>
            Seus dados
          </span>
        </div>
      </div>

      {step === 1 && (
        <form onSubmit={handleNext} noValidate className="grid gap-5">
          <div>
            <label htmlFor="veiculo" className={labelClass}>
              Marca e modelo do veículo <span className="text-brand">*</span>
            </label>
            <input
              id="veiculo"
              name="veiculo"
              type="text"
              placeholder="Ex: Chevrolet Onix"
              value={form.veiculo}
              onChange={handleChange}
              className={inputClass}
            />
            {errors.veiculo && <p className={errorClass}>{errors.veiculo}</p>}
          </div>

          <div>
            <label htmlFor="ano" className={labelClass}>
              Ano do veículo <span className="text-brand">*</span>
            </label>
            <input
              id="ano"
              name="ano"
              type="number"
              inputMode="numeric"
              min={1990}
              max={maxYear}
              placeholder={`Ex: ${currentYear}`}
              value={form.ano}
              onChange={handleChange}
              className={inputClass}
            />
            {errors.ano && <p className={errorClass}>{errors.ano}</p>}
          </div>

          <div>
            <label htmlFor="motivo" className={labelClass}>
              Qual é o motivo da sua revisão? <span className="text-brand">*</span>
            </label>
            <select
              id="motivo"
              name="motivo"
              value={form.motivo}
              onChange={handleChange}
              className={selectClass}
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
            {errors.motivo && <p className={errorClass}>{errors.motivo}</p>}
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-base font-bold uppercase tracking-wide text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5"
          >
            Continuar
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmit} noValidate className="grid gap-5">
          <div>
            <label htmlFor="prazo" className={labelClass}>
              Quando pretende realizar o serviço? <span className="text-brand">*</span>
            </label>
            <select
              id="prazo"
              name="prazo"
              value={form.prazo}
              onChange={handleChange}
              className={selectClass}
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
            {errors.prazo && <p className={errorClass}>{errors.prazo}</p>}
          </div>

          <div>
            <label htmlFor="nome" className={labelClass}>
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
              className={inputClass}
            />
            {errors.nome && <p className={errorClass}>{errors.nome}</p>}
          </div>

          <div>
            <label htmlFor="whatsapp" className={labelClass}>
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
              className={inputClass}
            />
            {errors.whatsapp && <p className={errorClass}>{errors.whatsapp}</p>}
          </div>

          <div className="flex flex-col gap-3">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-base font-bold uppercase tracking-wide text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              SOLICITAR ORÇAMENTO PELO WHATSAPP
            </button>

            <button
              type="button"
              onClick={handleBack}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 px-7 py-3 text-sm font-semibold text-white/60 transition-colors hover:border-white/20 hover:text-white/80"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
              Voltar
            </button>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs text-white/40">
            <p>
              Seus dados serão utilizados exclusivamente para atendimento da sua solicitação de orçamento. Não
              compartilhamos suas informações com terceiros.{' '}
              <a
                href="/politica-de-privacidade"
                className="inline-flex items-center gap-1 text-brand/70 underline underline-offset-2 hover:text-brand"
              >
                Política de privacidade
                <ExternalLink className="size-2.5" aria-hidden="true" />
              </a>
              .
            </p>
            <p className="mt-2">
              Após o envio, nossa equipe entrará em contato via WhatsApp no horário de atendimento (seg–sex, 08:00 às
              17:00).
            </p>
          </div>
        </form>
      )}
    </div>
  )
}
