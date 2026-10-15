'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { Highlight, SectionBadge } from './section-badge'
import { cn } from '@/lib/utils'

const galleryItems = [
  {
    id: 1,
    image: '/1.jpeg',
    aspect: 'landscape',
  },
  {
    id: 2,
    image: '/2.jpeg',
    aspect: 'portrait',
  },
  {
    id: 3,
    image: '/3.jpeg',
    aspect: 'landscape',
  },
  {
    id: 4,
    image: '/4.jpeg',
    aspect: 'landscape',
  },
  {
    id: 5,
    image: '/5.jpeg',
    aspect: 'portrait',
  },
  {
    id: 6,
    image: '/6.jpeg',
    aspect: 'landscape',
  },
  {
    id: 7,
    image: '/7.jpeg',
    aspect: 'landscape',
  },
]

export function StructureSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const handleNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % galleryItems.length)
    }
  }

  const handlePrev = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + galleryItems.length) % galleryItems.length)
    }
  }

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

        {/* Galeria Masonry */}
        <div className="mt-14 grid auto-rows-[280px] grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[320px]">
          {galleryItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setSelectedIndex(index)}
              className={cn(
                'group relative overflow-hidden rounded-2xl border border-white/10 hover:border-brand/40 transition-all duration-300',
                item.aspect === 'portrait' && 'md:row-span-2',
                index === 3 && 'md:col-span-2',
              )}
            >
              <Image
                src={item.image}
                alt={`Galeria ${item.id}`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="bg-brand text-ink px-6 py-2 rounded-full font-semibold text-sm">Ver em tela cheia</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal Fullscreen */}
      {selectedIndex !== null && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            {/* Botão fechar */}
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-4 right-4 z-10 flex size-12 items-center justify-center rounded-full bg-brand text-ink hover:bg-brand/90 transition-colors"
              aria-label="Fechar"
            >
              <X className="size-6" />
            </button>

            {/* Imagem principal */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
              <Image
                src={galleryItems[selectedIndex].image}
                alt={`Foto ${selectedIndex + 1}`}
                fill
                sizes="100vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Controles de navegação */}
            <div className="mt-6 flex items-center justify-between">
              <button
                onClick={handlePrev}
                className="flex size-12 items-center justify-center rounded-full border border-brand/30 bg-brand/10 text-brand hover:bg-brand/20 transition-colors"
                aria-label="Foto anterior"
              >
                <ChevronLeft className="size-6" />
              </button>

              {/* Indicadores de página */}
              <div className="flex gap-2">
                {galleryItems.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedIndex(idx)}
                    className={cn(
                      'transition-all duration-300 rounded-full',
                      idx === selectedIndex 
                        ? 'bg-brand w-8 h-2' 
                        : 'bg-white/30 w-2 h-2 hover:bg-white/50'
                    )}
                    aria-label={`Ir para foto ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className="flex size-12 items-center justify-center rounded-full border border-brand/30 bg-brand/10 text-brand hover:bg-brand/20 transition-colors"
                aria-label="Próxima foto"
              >
                <ChevronRight className="size-6" />
              </button>
            </div>

            {/* Contador */}
            <div className="mt-4 text-center text-white/60 text-sm">
              Foto {selectedIndex + 1} de {galleryItems.length}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
