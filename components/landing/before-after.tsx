'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Highlight, SectionBadge } from './section-badge'

interface SliderItem {
  label: string
  before: { src: string; alt: string }
  after: { src: string; alt: string }
  service: string
}

const items: SliderItem[] = [
  {
    label: 'Retoque Expresso',
    service: 'retoque-expresso',
    before: { src: '/placeholder.jpg', alt: 'Veículo com risco antes do retoque' },
    after: { src: '/fachada.jpeg', alt: 'Veículo sem risco após o retoque' },
  },
  {
    label: 'Amassado Expresso',
    service: 'amassado-expresso',
    before: { src: '/placeholder.jpg', alt: 'Veículo com amassado antes do reparo' },
    after: { src: '/fachada.jpeg', alt: 'Veículo sem amassado após o reparo' },
  },
]

function BeforeAfterSlider({ item }: { item: SliderItem }) {
  const [position, setPosition] = useState(50)

  return (
    <div className="relative select-none overflow-hidden rounded-2xl bg-black">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.after.src}
        alt={item.after.alt}
        className="block w-full object-cover"
        draggable={false}
        loading="lazy"
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.before.src}
          alt={item.before.alt}
          className="block h-full w-full object-cover"
          draggable={false}
          loading="lazy"
        />
      </div>

      {/* Divider line */}
      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/90 shadow-lg"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute left-1/2 top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-xl">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M5 8H1M1 8L3 6M1 8L3 10M11 8H15M15 8L13 6M15 8L13 10" stroke="#080808" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {/* Range input */}
      <input
        type="range"
        min="2"
        max="98"
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        aria-label="Arraste para comparar antes e depois"
      />

      {/* Labels */}
      <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-xs font-bold text-white backdrop-blur">
        Antes
      </span>
      <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 text-xs font-bold text-white backdrop-blur">
        Depois
      </span>
    </div>
  )
}

export function BeforeAfterSection() {
  const [active, setActive] = useState(0)
  const current = items[active]

  return (
    <section className="bg-grid-light py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionBadge tone="light">Resultados reais</SectionBadge>
          <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight text-ink md:text-5xl">
            Veja a <Highlight>diferença</Highlight> que fazemos
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            Arraste o slider para comparar o antes e o depois dos nossos serviços de retoque e amassado.
          </p>
        </div>

        {/* Service tabs */}
        <div className="mt-10 flex justify-center gap-3">
          {items.map((item, i) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setActive(i)}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all ${
                i === active
                  ? 'border-brand bg-brand text-ink'
                  : 'border-border bg-white text-ink/70 hover:border-brand/50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-8 mx-auto max-w-2xl">
          <BeforeAfterSlider item={current} />
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={`/${current.service}`}
            className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5"
          >
            Solicitar avaliação por foto
            <ArrowRight className="size-5" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-5 text-center text-xs text-muted-foreground">
          Imagens reais de serviços realizados na High Premium. Resultados podem variar conforme o estado do veículo.
        </p>
      </div>
    </section>
  )
}