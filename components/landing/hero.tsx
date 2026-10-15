import Image from 'next/image'
import { BadgeCheck, MapPin, MessageCircle, Star, Timer } from 'lucide-react'
import { Highlight, SectionBadge } from './section-badge'
import { site } from '@/lib/site'

const proofs = [
  { icon: BadgeCheck, label: 'Peças originais e de grandes marcas' },
  { icon: Star, label: 'Nota máxima no Google' },
  { icon: Timer, label: 'Diagnóstico no mesmo dia' },
]

export function Hero() {
  return (
    <section id="inicio" className="relative isolate flex min-h-[640px] items-center overflow-hidden bg-ink text-white md:h-svh md:max-h-[900px]">
      <Image
        src="/fachada.jpeg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover opacity-50"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/50 to-ink" aria-hidden="true" />

      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 pb-16 pt-32 text-center">
        <SectionBadge>Atendimento em Cabo Frio, Búzios</SectionBadge>
        <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
          Manutenção <Highlight>preventiva</Highlight>,<br className="hidden sm:block" /> padrão concessionária
        </h1>
        <p className="mt-6 max-w-xl text-pretty leading-relaxed text-white/75 md:text-lg">
          Produtos originais, oficina limpa e organizada e um atendimento que explica cada detalhe antes de executar.
          São mais de {site.yearsExperience} anos de experiência cuidando do seu carro com transparência.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5 animate-pulse-button"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Agendar meu horário
          </a>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
          >
            <MapPin className="size-5" aria-hidden="true" />
            Como chegar
          </a>
        </div>
        <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {proofs.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2.5 text-sm text-white/70">
              <span className="flex size-8 items-center justify-center rounded-full border border-brand/30 bg-brand/10 text-brand">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
