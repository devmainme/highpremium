'use client'

import { useState, useEffect, useRef } from 'react'
import { MessageCircle, ChevronLeft, Check, ExternalLink, Car } from 'lucide-react'
import { cn } from '@/lib/utils'

// ─── Tipos ────────────────────────────────────────────────────────────────────

type QuizData = {
  marca: string
  faixaAno: string
  motivo: string
  ultimaRevisao: string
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

const MARCAS = [
  'Chevrolet', 'Volkswagen', 'Fiat', 'Toyota', 'Honda',
  'Hyundai', 'Jeep', 'Ford', 'Renault', 'Nissan',
  'BMW', 'Mercedes-Benz', 'Audi', 'Outra marca',
]

const FAIXAS_ANO = [
  recentRange(),
  `${currentYear - 6} a ${currentYear - 3}`,
  '2015 a 2019',
  '2010 a 2014',
  'Anterior a 2010',
]

const MOTIVOS = [
  'Minha revisão está atrasada',
  'Quero evitar problemas futuros',
  'Vou viajar com meu carro',
  'Meu carro apresenta problemas',
  'Quero saber o valor da revisão',
]

const ULTIMA_REVISAO = [
  'Há menos de 6 meses',
  'Entre 6 meses e 1 ano',
  'Há mais de 1 ano',
  'Não me lembro',
]

const PRAZOS = [
  'O mais breve possível',
  'Nesta semana',
  'Nos próximos 15 dias',
  'Nos próximos 30 dias',
  'Ainda estou pesquisando',
]

const TOTAL_STEPS = 6

// ─── Componente ───────────────────────────────────────────────────────────────

export function RevisaoForm() {
  const [step, setStep] = useState(0) // 0=não iniciado, 1-5=quiz, 6=captura
  const [data, setData] = useState<QuizData>({
    marca: '', faixaAno: '', motivo: '', ultimaRevisao: '', prazo: '', nome: '', whatsapp: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)
  const startedRef = useRef(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  // Scroll suave ao mudar de etapa
  useEffect(() => {
    if (step > 0) {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [step])

  function startQuiz() {
    if (!startedRef.current) {
      startedRef.current = true
      pushPixel('ViewContent', { content_name: 'quiz-revisao' })
      pushGtm('quiz_start')
    }
    setStep(1)
  }

  function selectOption(field: keyof QuizData, value: string) {
    setData((prev) => ({ ...prev, [field]: value }))
    // Avança automaticamente após seleção
    setTimeout(() => {
      const next = step + 1
      pushGtm('quiz_step_complete', { step, field, value: '[resposta_selecionada]' })
      setStep(next)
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

    // Dispara Lead ANTES do redirecionamento
    pushPixel('Lead', { content_name: 'quiz-revisao-preventiva', content_category: 'quiz' })
    pushGtm('quiz_lead_complete', { step: 6 })

    const message = [
      'Olá! Vim pelo site da High Premium e gostaria de solicitar um orçamento para revisão do meu veículo.',
      '',
      `Nome: ${data.nome}`,
      `Marca: ${data.marca}`,
      `Faixa de ano: ${data.faixaAno}`,
      `Motivo da revisão: ${data.motivo}`,
      `Última revisão: ${data.ultimaRevisao}`,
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

  // ── Tela inicial (antes de iniciar) ─────────────────────────────────────────
  if (step === 0) {
    return (
      <div ref={sectionRef} className="mt-10 flex flex-col items-center gap-6 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-brand/10 text-brand">
          <Car className="size-8" aria-hidden="true" />
        </div>
        <div>
          <p className="text-lg font-semibold text-white">Responda 5 perguntas rápidas</p>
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

  // ── Wrapper com barra de progresso e voltar ──────────────────────────────────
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

      {/* Botão voltar */}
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

      {/* ── Etapa 1: Marca ─────────────────────────────────────────────────── */}
      {step === 1 && (
        <QuizStep question="Qual é a marca do seu veículo?">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {MARCAS.map((marca) => (
              <OptionButton
                key={marca}
                label={marca}
                selected={data.marca === marca}
                onClick={() => selectOption('marca', marca)}
              />
            ))}
          </div>
        </QuizStep>
      )}

      {/* ── Etapa 2: Faixa de ano ──────────────────────────────────────────── */}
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

      {/* ── Etapa 3: Motivo ────────────────────────────────────────────────── */}
      {step === 3 && (
        <QuizStep question="O que motivou você a procurar uma revisão?">
          <div className="grid gap-3">
            {MOTIVOS.map((motivo) => (
              <OptionButton
                key={motivo}
                label={motivo}
                selected={data.motivo === motivo}
                onClick={() => selectOption('motivo', motivo)}
                wide
              />
            ))}
          </div>
        </QuizStep>
      )}

      {/* ── Etapa 4: Última revisão ────────────────────────────────────────── */}
      {step === 4 && (
        <QuizStep question="Quando foi sua última revisão?">
          <div className="grid gap-3">
            {ULTIMA_REVISAO.map((opt) => (
              <OptionButton
                key={opt}
                label={opt}
                selected={data.ultimaRevisao === opt}
                onClick={() => selectOption('ultimaRevisao', opt)}
                wide
              />
            ))}
          </div>
        </QuizStep>
      )}

      {/* ── Etapa 5: Prazo ─────────────────────────────────────────────────── */}
      {step === 5 && (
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

      {/* ── Etapa 6: Captura ───────────────────────────────────────────────── */}
      {step === 6 && (
        <div>
          <div className="mb-6 text-center">
            <div className="mb-3 flex justify-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                <Check className="size-6" aria-hidden="true" />
              </span>
            </div>
            <h3 className="text-xl font-bold text-white">Tudo pronto para solicitar sua revisão!</h3>
            <p className="mt-2 text-sm text-white/50">
              Nossa equipe atenderá você com base nas informações fornecidas.
            </p>
          </div>

          {/* Resumo */}
          <div className="mb-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand/70">Suas respostas</p>
            <ul className="grid gap-2">
              {[
                ['Marca', data.marca],
                ['Faixa de ano', data.faixaAno],
                ['Motivo', data.motivo],
                ['Última revisão', data.ultimaRevisao],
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
