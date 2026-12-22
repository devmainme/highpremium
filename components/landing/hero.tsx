import Image from 'next/image'
import { BadgeCheck, MapPin, MessageCircle, Star, ShieldCheck, ChevronDown } from 'lucide-react'
import { Highlight, SectionBadge } from './section-badge'
import { site } from '@/lib/site'

const proofs = [
  { icon: BadgeCheck, label: 'Orçamento aprovado por você' },
  { icon: Star, label: 'Nota máxima no Google' },
  { icon: ShieldCheck, label: 'Atendimento especializado' },
]

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-ink text-white md:h-svh md:max-h-[900px]"
    >
      <Image
        src="/fachada.jpeg"
        alt="Oficina High Premium — atendimento automotivo especializado em Cabo Frio"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover opacity-45"
        fetchPriority="high"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/50 to-ink" aria-hidden="true" />

      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 pb-24 pt-32 text-center">
        <SectionBadge>
          <MapPin className="size-3" aria-hidden="true" />
          Atendimento em {site.region}
        </SectionBadge>

        <h1 className="mt-6 text-balance text-4xl font-bold uppercase leading-[1.05] tracking-tight md:text-6xl">
          Seu carro merece<br className="hidden sm:block" /> cuidado de{' '}
          <Highlight>alto padrão</Highlight>
        </h1>

        <p className="mt-6 max-w-xl text-pretty leading-relaxed text-white/75 md:text-lg">
          Manutenção, diagnóstico e estética automotiva com atendimento especializado. Cuide do seu veículo com
          segurança, qualidade e confiança.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5 animate-pulse-button"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Solicitar orçamento pelo WhatsApp
          </a>
          <a
            href="#servicos"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
          >
            <ChevronDown className="size-5" aria-hidden="true" />
            Conhecer nossos serviços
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
