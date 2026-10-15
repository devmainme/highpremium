'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { Highlight, SectionBadge } from './section-badge'

const galleryItems = [
  { id: 1, image: '/1.jpeg' },
  { id: 2, image: '/2.jpeg' },
  { id: 3, image: '/3.jpeg' },
  { id: 4, image: '/4.jpeg' },
  { id: 5, image: '/5.jpeg' },
  { id: 6, image: '/6.jpeg' },
  { id: 7, image: '/7.jpeg' },
]

const stats = [
  { value: '5+', label: 'anos de experiência no ramo' },
  { value: '3+', label: 'anos de High Premium' },
  { value: '12x', label: 'parcelamento sem susto' },
  { value: '100%', label: 'produtos originais e de marca' },
]

export function StructureSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    if (selectedIndex === null || !autoPlay) return

    const interval = setInterval(() => {
      setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % galleryItems.length))
    }, 5000)

    return () => clearInterval(interval)
  }, [selectedIndex, autoPlay])

  const handleNext = () => {
    if (selectedIndex === null) {
      setSelectedIndex(0)
    } else {
      setSelectedIndex((selectedIndex + 1) % galleryItems.length)
    }
    setAutoPlay(false)
  }

  const handlePrev = () => {
    if (selectedIndex === null) {
      setSelectedIndex(galleryItems.length - 1)
    } else {
      setSelectedIndex((selectedIndex - 1 + galleryItems.length) % galleryItems.length)
    }
    setAutoPlay(false)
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

        {/* Galeria de Slides */}
        <div className="mt-14 relative group">
          <div className="relative w-full overflow-hidden rounded-3xl">
            <div className="relative aspect-video w-full bg-black/20">
              <Image
                src={galleryItems[selectedIndex ?? 0].image}
                alt="Galeria"
                fill
                sizes="100vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Setas de navegação na foto */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex size-12 items-center justify-center rounded-full bg-brand text-ink hover:bg-brand/90 transition-all opacity-0 group-hover:opacity-100"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="size-6" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex size-12 items-center justify-center rounded-full bg-brand text-ink hover:bg-brand/90 transition-all opacity-0 group-hover:opacity-100"
              aria-label="Próxima foto"
            >
              <ChevronRight className="size-6" />
            </button>

            {/* Indicadores na foto */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {galleryItems.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedIndex(idx)
                    setAutoPlay(false)
                  }}
                  className={`transition-all duration-300 rounded-full ${
                    idx === (selectedIndex ?? 0)
                      ? 'bg-brand w-8 h-2'
                      : 'bg-white/40 w-2 h-2 hover:bg-white/60'
                  }`}
                  aria-label={`Ir para foto ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Miniaturas */}
          <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
            {galleryItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedIndex(idx)}
                className="relative flex-shrink-0 w-24 h-20 rounded-2xl overflow-hidden border-2 border-transparent hover:border-brand transition-colors"
              >
                <Image
                  src={item.image}
                  alt={`Foto ${idx + 1}`}
                  fill
                  sizes="100px"
                  className="object-cover"
                />
                {idx === selectedIndex && (
                  <div className="absolute inset-0 border-2 border-brand rounded-2xl" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Estatísticas */}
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

      {/* Modal Fullscreen */}
      {selectedIndex !== null && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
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
                    onClick={() => {
                      setSelectedIndex(idx)
                      setAutoPlay(false)
                    }}
                    className={`transition-all duration-300 rounded-full ${
                      idx === selectedIndex 
                        ? 'bg-brand w-8 h-2' 
                        : 'bg-white/30 w-2 h-2 hover:bg-white/50'
                    }`}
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
