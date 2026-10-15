'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, Quote, Star } from 'lucide-react'
import { Highlight, SectionBadge } from './section-badge'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

const reviews = [
  {
    text: 'Oficina honesta e preço justo. Raridade. Ótimo atendimento, nota 10. Muito atenciosos inclusive no pós serviço. Recomendo demais.',
    name: 'Rogério M.',
    meta: 'Local Guide · 149 avaliações',
  },
  {
    text: 'Explicaram tudo antes de fazer qualquer serviço e me mostraram as peças trocadas. Oficina impecável, parece concessionária.',
    name: 'Fernanda S.',
    meta: '32 avaliações',
  },
  {
    text: 'Levei para trocar o óleo do câmbio automático e fiquei impressionado com o cuidado. Sala de espera confortável e serviço no prazo.',
    name: 'Carlos A.',
    meta: 'Local Guide · 87 avaliações',
  },
  {
    text: 'Finalmente encontrei uma oficina de confiança. Não empurram serviço, falam o que é urgente e o que pode esperar.',
    name: 'Juliana P.',
    meta: '12 avaliações',
  },
]

export function ReviewsSection() {
  const [index, setIndex] = useState(0)
  const review = reviews[index]
  const go = (delta: number) => setIndex((i) => (i + delta + reviews.length) % reviews.length)

  return (
    <section id="clientes" className="bg-grid-light py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionBadge tone="light">Quem já confia</SectionBadge>
          <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight text-ink md:text-5xl">
            Avaliações <Highlight>reais</Highlight> de clientes reais
          </h2>
          <div className="mt-6 flex items-center gap-3">
            <div className="flex text-brand" aria-label="5 de 5 estrelas">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-current" aria-hidden="true" />
              ))}
            </div>
            <span className="text-sm font-semibold text-ink/70">Excelência confirmada no Google</span>
          </div>
          <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground">
            A maior parte dos elogios que recebemos não fala de preço. Fala de transparência, de limpeza e de
            atendimento. É exatamente isso que sustenta o nosso trabalho.
          </p>
        </div>

        <figure className="rounded-3xl border border-border bg-white p-8 shadow-2xl shadow-brand/10 md:p-10">
          <Quote className="size-9 text-brand/40" aria-hidden="true" />
          <blockquote className="mt-5 min-h-28 text-lg leading-relaxed text-ink md:text-xl" aria-live="polite">
            {review.text}
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-full bg-ink font-bold text-brand">
              {review.name.charAt(0)}
            </span>
            <span>
              <span className="block font-semibold text-ink">{review.name}</span>
              <span className="block text-xs text-muted-foreground">{review.meta}</span>
            </span>
          </figcaption>
          <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
            <div className="flex gap-1.5">
              {reviews.map((r, i) => (
                <button
                  key={r.name}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Ver avaliação ${i + 1}`}
                  aria-current={i === index}
                  className={cn('h-1.5 rounded-full transition-all', i === index ? 'w-8 bg-brand' : 'w-3 bg-black/15')}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Avaliação anterior"
                className="flex size-11 items-center justify-center rounded-full border border-border text-ink transition-colors hover:border-brand hover:text-brand"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Próxima avaliação"
                className="flex size-11 items-center justify-center rounded-full border border-border text-ink transition-colors hover:border-brand hover:text-brand"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </figure>
      </div>

      <div className="mt-12 flex justify-center px-6">
        <a
          href={site.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-3.5 font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
        >
          Ver no Google Meu Negócio
          <ExternalLink className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
