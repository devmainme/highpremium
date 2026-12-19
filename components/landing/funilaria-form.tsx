'use client'

import { useState, useEffect, useRef } from 'react'
import { MessageCircle, ChevronLeft, Check, ExternalLink, Car } from 'lucide-react'
import { cn } from '@/lib/utils'

// ─── Tipos ────────────────────────────────────────────────────────────────────

type QuizData = {
  tipoServico: string
  faixaAno: string
  prazo: string
  nome: string
  whatsapp: string
}

type Errors = { nome?: string; whatsapp?: string }

// ─── Helpers ──────────────────────────────────────────────────────────────────

const currentYear = new Date().getFullYear()

function recentRange(): string {
  return `${currentYear - 2} a ${currentYear + 1}`
}

function applyPhoneMask(value: string): string {
  const d = value.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d.length ? `(${d}` : ''
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

function pushPixel(event: string, params?: Record<string, unknown>) {
  if (typeof window !== 'undefined' && (window as unknown as Record<string, unknown>).fbq) {
    ;(window as unknown as Record<string, (...a: unknown[]) => void>).fbq('track', event, params)
  }
}

function pushGtm(event: string, params?: Record<string, unknown>) {
  if (typeof window !== 'undefined') {
    const dl = ((window as unknown as Record<string, unknown>).dataLayer ??= []) as unknown[]
    ;(dl as Array<Record<string, unknown>>).push({ event, ...params })
  }
}

function getUtms(): Record<string, string> {
  if (typeof window === 'undefined') return {}
  const p = new URLSearchParams(window.location.search)
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid']
  const result: Record<string, string> = {}
  keys.forEach((k) => { const v = p.get(k); if (v) result[k] = v })
  return result
}

// ─── Configuração das etapas ──────────────────────────────────────────────────

const TIPOS_SERVICO = [
  'Reparo de amassado',
  'Troca de peça danificada',
  'Pintura total do veículo',
  'Pintura de parte do veículo',
  'Polimento e proteção',
  'Outro serviço',
]

const FAIXAS_ANO = [
  recentRange(),
  `${currentYear - 6} a ${currentYear - 3}`,
  '2015 a 2019',
  '2010 a 2014',
  'Anterior a 2010',
]

const PRAZOS = [
  'O mais breve possível',
  'Nesta semana',
  'Nos próximos 15 dias',
  'Nos próximos 30 dias',
  'Ainda estou pesquisando',
]

const TOTAL_STEPS = 4 // tipoServico, faixaAno, prazo, captura

// ─── Componente ───────────────────────────────────────────────────────────────

export function FunilariaPinturaForm() {
  const [step, setStep] = useState(0) // 0=não iniciado, 1-3=quiz, 4=captura
  const [data, setData] = useState<QuizData>({
    tipoServico: '', faixaAno: '', prazo: '', nome: '', whatsapp: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)
  const startedRef = useRef(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (step > 0) {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [step])

  function startQuiz() {
    if (!startedRef.current) {
      startedRef.current = true
      pushPixel('ViewContent', { content_name: 'quiz-funilaria' })
      pushGtm('quiz_start')
    }
    setStep(1)
  }

  function selectOption(field: keyof QuizData, value: string) {
    setData((prev) => ({ ...prev, [field]: value }))
    setTimeout(() => {
      pushGtm('quiz_step_complete', { step, field, value: '[resposta_selecionada]' })
      setStep((s) => s + 1)
    }, 220)
  }

  function goBack() {
    if (step > 1) setStep((s) => s - 1)
  }

  function handleContactChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    if (name === 'whatsapp') {
      setData((prev) => ({ ...prev, whatsapp: applyPhoneMask(value) }))
    } else {
      setData((prev) => ({ ...prev, [name]: value }))
    }
    if (errors[name as keyof Errors]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs: Errors = {}
    if (!data.nome.trim()) errs.nome = 'Informe seu nome.'
    const digits = data.whatsapp.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 11) errs.whatsapp = 'Informe um WhatsApp válido com DDD.'
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    setSubmitting(true)
    const utms = getUtms()

    pushPixel('Lead', { content_name: 'quiz-funilaria-pintura', content_category: 'quiz' })
    pushGtm('quiz_lead_complete', { step: TOTAL_STEPS })

    const message = [
      'Olá! Vim pelo site da High Premium e gostaria de solicitar um orçamento para funilaria e pintura.',
      '',
      `Nome: ${data.nome}`,
      `Tipo de serviço: ${data.tipoServico}`,
      `Faixa de ano do veículo: ${data.faixaAno}`,
      `Pretendo realizar o serviço: ${data.prazo}`,
      '',
      'Gostaria de saber mais sobre o orçamento e a disponibilidade para atendimento.',
      utms.utm_campaign ? `\n(Origem: ${utms.utm_source ?? ''} / ${utms.utm_campaign})` : '',
    ].filter(Boolean).join('\n')

    pushPixel('WhatsAppClick')
    pushGtm('whatsapp_click', { source: 'quiz-formulario' })

    window.open(`https://wa.me/5522992135394?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    setSubmitting(false)
  }

  const progress = step === 0 ? 0 : Math.round((step / TOTAL_STEPS) * 100)

  // ── Tela inicial ─────────────────────────────────────────────────────────────
  if (step === 0) {
    return (
      <div ref={sectionRef} className="mt-10 flex flex-col items-center gap-6 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-brand/10 text-brand">
          <Car className="size-8" aria-hidden="true" />
        </div>
        <div>
          <p className="text-lg font-semibold text-white">Responda 3 perguntas rápidas</p>
          <p className="mt-1 text-sm text-white/50">Leva menos de 1 minuto. Sem digitação.</p>
        </div>
        <button
          type="button"
          onClick={startQuiz}
          className="inline-flex w-full max-w-sm items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-base font-bold uppercase tracking-wide text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5"
        >
          Iniciar avaliação
        </button>
      </div>
    )
  }

  return (
    <div ref={sectionRef} className="mt-10">
      {/* Progresso */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-xs text-white/40">
          <span>Etapa {step} de {TOTAL_STEPS}</span>
          <span>{progress}% concluído</span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-brand transition-all duration-300"
            style={{ width: `${progress}%` }}
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>
      </div>

      {/* Voltar */}
      {step > 1 && (
        <button
          type="button"
          onClick={goBack}
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-white/40 transition-colors hover:text-white/70"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          Voltar
        </button>
      )}

      {/* Etapa 1: Tipo de serviço */}
      {step === 1 && (
        <QuizStep question="Qual serviço você precisa?">
          <div className="grid gap-3">
            {TIPOS_SERVICO.map((tipo) => (
              <OptionButton
                key={tipo}
                label={tipo}
                selected={data.tipoServico === tipo}
                onClick={() => selectOption('tipoServico', tipo)}
                wide
              />
            ))}
          </div>
        </QuizStep>
      )}

      {/* Etapa 2: Faixa de ano */}
      {step === 2 && (
        <QuizStep question="Qual é a faixa de ano do seu veículo?">
          <div className="grid gap-3">
            {FAIXAS_ANO.map((faixa) => (
              <OptionButton
                key={faixa}
                label={faixa}
                selected={data.faixaAno === faixa}
                onClick={() => selectOption('faixaAno', faixa)}
                wide
              />
            ))}
          </div>
        </QuizStep>
      )}

      {/* Etapa 3: Prazo */}
      {step === 3 && (
        <QuizStep question="Quando pretende realizar o serviço?">
          <div className="grid gap-3">
            {PRAZOS.map((prazo) => (
              <OptionButton
                key={prazo}
                label={prazo}
                selected={data.prazo === prazo}
                onClick={() => selectOption('prazo', prazo)}
                wide
              />
            ))}
          </div>
        </QuizStep>
      )}

      {/* Etapa 4: Captura */}
      {step === 4 && (
        <div>
          <div className="mb-6 text-center">
            <div className="mb-3 flex justify-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                <Check className="size-6" aria-hidden="true" />
              </span>
            </div>
            <h3 className="text-xl font-bold text-white">Tudo pronto para solicitar seu orçamento!</h3>
            <p className="mt-2 text-sm text-white/50">
              Nossa equipe atenderá você com base nas informações fornecidas.
            </p>
          </div>

          {/* Resumo */}
          <div className="mb-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand/70">Suas respostas</p>
            <ul className="grid gap-2">
              {[
                ['Tipo de serviço', data.tipoServico],
                ['Faixa de ano', data.faixaAno],
                ['Quando realizar', data.prazo],
              ].filter(([, v]) => v).map(([label, value]) => (
                <li key={label} className="flex items-start gap-2 text-white/70">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-brand" aria-hidden="true" />
                  <span><span className="text-white/40">{label}:</span> {value}</span>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleSubmit} noValidate className="grid gap-4">
            <div>
              <label htmlFor="nome" className="mb-1.5 block text-sm font-semibold text-white/80">
                Nome <span className="text-brand">*</span>
              </label>
              <input
                id="nome"
                name="nome"
                type="text"
                autoComplete="name"
                placeholder="Seu nome completo"
                value={data.nome}
                onChange={handleContactChange}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-brand/60"
              />
              {errors.nome && <p className="mt-1 text-xs text-red-400">{errors.nome}</p>}
            </div>

            <div>
              <label htmlFor="whatsapp" className="mb-1.5 block text-sm font-semibold text-white/80">
                WhatsApp com DDD <span className="text-brand">*</span>
              </label>
              <input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="(22) 99999-9999"
                value={data.whatsapp}
                onChange={handleContactChange}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-brand/60"
              />
              {errors.whatsapp && <p className="mt-1 text-xs text-red-400">{errors.whatsapp}</p>}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-base font-bold uppercase tracking-wide text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5 disabled:opacity-70"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              {submitting ? 'Aguarde...' : 'SOLICITAR MEU ORÇAMENTO'}
            </button>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs text-white/40">
              <p>
                Seus dados serão utilizados exclusivamente para atendimento da sua solicitação. Não compartilhamos
                informações com terceiros.{' '}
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
                Nossa equipe entrará em contato via WhatsApp no horário de atendimento (seg–sex, 08:00 às 17:00).
              </p>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

// ─── Sub-componentes ──────────────────────────────────────────────────────────

function QuizStep({ question, children }: { question: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-6 text-xl font-bold leading-snug text-white md:text-2xl">{question}</p>
      {children}
    </div>
  )
}

function OptionButton({
  label,
  selected,
  onClick,
  wide = false,
}: {
  label: string
  selected: boolean
  onClick: () => void
  wide?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex items-center gap-3 rounded-2xl border px-5 py-4 text-left text-sm font-semibold transition-all duration-150',
        wide ? 'w-full' : '',
        selected
          ? 'border-brand bg-brand/10 text-white ring-1 ring-brand'
          : 'border-white/10 bg-white/[0.03] text-white/80 hover:border-white/20 hover:bg-white/[0.06]',
      )}
    >
      <span
        className={cn(
          'flex size-5 shrink-0 items-center justify-center rounded-full border',
          selected ? 'border-brand bg-brand text-ink' : 'border-white/20',
        )}
      >
        {selected && <Check className="size-3" aria-hidden="true" />}
      </span>
      {label}
    </button>
  )
}
