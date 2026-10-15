'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Plus } from 'lucide-react'
import { Highlight, SectionBadge } from './section-badge'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

const areas = [
  {
    short: 'Boxes e elevadores',
    title: 'Boxes demarcados e elevadores',
    description: 'Cada carro tem o seu espaço, com piso pintado e circulação livre.',
    image: '/images/estrutura-boxes.png',
  },
  {
    short: 'Alinhamento 3D',
    title: 'Alinhamento 3D de precisão',
    description: 'Equipamento com leitura digital, o mesmo padrão de concessionária.',
    image: '/images/estrutura-alinhamento.png',
  },
  {
    short: 'Geometria',
    title: 'Setor de geometria e balanceamento',
    description: 'Ambiente dedicado, iluminado e sempre limpo para serviços de rodagem.',
    image: '/images/estrutura-geometria.png',
  },
  {
    short: 'Óleos e fluidos',
    title: 'Óleos e fluidos de marcas líderes',
    description: 'Produtos originais armazenados corretamente, sem improviso.',
    image: '/images/estrutura-oleos.png',
  },
  {
    short: 'Pátio coberto',
    title: 'Pátio coberto e organizado',
    description: 'Seu veículo protegido do sol e da chuva do momento em que chega.',
    image: '/images/estrutura-patio.png',
  },
]

const stats = [
  { value: String(site.yearsExperience), label: 'anos de experiência no ramo' },
  { value: String(site.yearsBrand), label: 'anos de Oficina Motriz' },
  { value: '12x', label: 'parcelamento sem susto' },
  { value: '100%', label: 'produtos originais e de marca' },
]

export function StructureSection() {
  const [active, setActive] = useState(0)

  return (
    <section id="estrutura" className="rounded-[2.5rem] bg-ink bg-grid-dark py-24 text-white md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionBadge>Nossa estrutura</SectionBadge>
          <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
            Estrutura com <Highlight>padrão</Highlight> de concessionária
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-white/60">
            Instalações amplas, iluminação de sobra, limpeza excepcional e equipamentos de precisão. Conheça cada parte da
            oficina antes mesmo de chegar aqui.
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-3 md:h-[520px] md:flex-row">
          {areas.map((area, index) => {
            const isActive = index === active
            return (
              <button
                key={area.title}
                type="button"
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                aria-expanded={isActive}
                aria-label={area.title}
                className={cn(
                  'group relative overflow-hidden rounded-3xl border text-left transition-all duration-500 ease-out',
                  isActive
                    ? 'h-80 border-brand/40 md:h-auto md:flex-[4]'
                    : 'h-20 border-white/10 md:h-auto md:flex-1',
                )}
              >
                <Image
                  src={area.image || '/placeholder.svg'}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className={cn('object-cover transition-all duration-500', isActive ? '' : 'grayscale brightness-50')}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" aria-hidden="true" />

                <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                  <span
                    className={cn(
                      'flex size-9 items-center justify-center rounded-full text-xs font-bold',
                      isActive ? 'bg-brand text-white' : 'bg-ink/70 text-white/80',
                    )}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {!isActive && (
                    <span className="flex size-9 items-center justify-center rounded-full bg-ink/70 text-white">
                      <Plus className="size-4" aria-hidden="true" />
                    </span>
                  )}
                </div>

                {!isActive && (
                  <span className="absolute left-16 top-1/2 -translate-y-1/2 text-sm font-semibold text-white/90 md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:rotate-90 md:whitespace-nowrap">
                    {area.short}
                  </span>
                )}

                {isActive && (
                  <div className="absolute inset-x-6 bottom-6 md:inset-x-8 md:bottom-8">
                    <h3 className="text-xl font-bold uppercase md:text-2xl">{area.title}</h3>
                    <p className="mt-2 max-w-md text-white/75">{area.description}</p>
                  </div>
                )}
              </button>
            )
          })}
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse items-center rounded-3xl border border-white/10 bg-white/[0.03] px-4 py-8 text-center"
            >
              <dt className="mt-2 text-sm text-white/60">{stat.label}</dt>
              <dd className="font-heading text-4xl font-bold text-brand md:text-6xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
