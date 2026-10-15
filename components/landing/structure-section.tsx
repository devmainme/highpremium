'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import { Highlight, SectionBadge } from './section-badge'
import { cn } from '@/lib/utils'

const galleryItems = [
  {
    title: 'Boxes demarcados e elevadores',
    description: 'Cada carro tem o seu espaço, com piso pintado e circulação livre.',
    image: '/images/estrutura-boxes.png',
  },
  {
    title: 'Alinhamento 3D de precisão',
    description: 'Equipamento com leitura digital, o mesmo padrão de concessionária.',
    image: '/images/estrutura-alinhamento.png',
  },
  {
    title: 'Setor de geometria e balanceamento',
    description: 'Ambiente dedicado, iluminado e sempre limpo para serviços de rodagem.',
    image: '/images/estrutura-geometria.png',
  },
  {
    title: 'Óleos e fluidos de marcas líderes',
    description: 'Produtos originais armazenados corretamente, sem improviso.',
    image: '/images/estrutura-oleos.png',
  },
  {
    title: 'Pátio coberto e organizado',
    description: 'Seu veículo protegido do sol e da chuva do momento em que chega.',
    image: '/images/estrutura-patio.png',
  },
]

export function StructureSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const selected = selectedIndex !== null ? galleryItems[selectedIndex] : null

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

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, index) => (
            <button
              key={item.title}
              onClick={() => setSelectedIndex(index)}
              className="group relative overflow-hidden rounded-3xl border border-white/10 hover:border-brand/40 transition-all duration-300"
            >
              <div className="relative h-64 w-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-4 bottom-4">
                  <h3 className="font-bold uppercase text-sm md:text-base leading-tight">{item.title}</h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="bg-brand text-ink px-4 py-2 rounded-full font-semibold text-sm">Ver mais</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setSelectedIndex(null)}>
          <div className="relative max-w-2xl w-full bg-ink rounded-3xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-4 right-4 z-10 flex size-10 items-center justify-center rounded-full bg-brand text-ink hover:bg-brand/90 transition-colors"
              aria-label="Fechar"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            <div className="relative h-96 w-full">
              <Image
                src={selected.image}
                alt={selected.title}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>

            <div className="p-8">
              <h3 className="text-2xl font-bold uppercase">{selected.title}</h3>
              <p className="mt-4 leading-relaxed text-white/75">{selected.description}</p>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex gap-2">
                  {galleryItems.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedIndex(idx)}
                      className={cn(
                        'size-2 rounded-full transition-all',
                        idx === selectedIndex ? 'bg-brand w-8' : 'bg-white/30 hover:bg-white/50'
                      )}
                      aria-label={`Ir para foto ${idx + 1}`}
                    />
                  ))}
                </div>
                <span className="text-sm text-white/60">
                  {(selectedIndex ?? 0) + 1} de {galleryItems.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
