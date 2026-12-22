import { ArrowUpRight, Wrench, Droplets, Brush, CircleGauge, Hammer, Zap } from 'lucide-react'
import { Highlight, SectionBadge } from './section-badge'
import { site } from '@/lib/site'

const services = [
  {
    icon: Wrench,
    slug: 'revisao-preventiva',
    headline: 'Evite imprevistos com seu veículo.',
    description:
      'Realize uma revisão preventiva para identificar possíveis problemas e manter seu carro preparado para o dia a dia e para viagens.',
    cta: 'Agendar revisão',
  },
  {
    icon: Droplets,
    slug: 'troca-oleo-cambio',
    headline: 'Preserve o desempenho do seu câmbio.',
    description:
      'A manutenção adequada do sistema de transmissão ajuda a preservar seu funcionamento e reduzir o risco de reparos mais complexos.',
    cta: 'Solicitar orçamento',
  },
  {
    icon: Brush,
    slug: 'retoque-expresso',
    headline: 'Riscos e arranhões no seu carro?',
    description:
      'Recupere a aparência do veículo com serviços especializados de retoque automotivo.',
    cta: 'Solicitar avaliação por foto',
  },
  {
    icon: CircleGauge,
    slug: 'suspensao-automotiva',
    headline: 'Seu carro apresenta barulhos ou instabilidade?',
    description:
      'Identifique possíveis problemas na suspensão e recupere o conforto e a segurança ao dirigir.',
    cta: 'Agendar avaliação',
  },
  {
    icon: Hammer,
    slug: 'amassado-expresso',
    headline: 'Recupere a estética do seu veículo.',
    description:
      'Serviço especializado para avaliação e reparação de pequenos amassados automotivos.',
    cta: 'Enviar foto do amassado',
  },
  {
    icon: Zap,
    slug: 'revisao-eletrica',
    headline: 'Luz acesa no painel ou dificuldade para dar partida?',
    description:
      'Realize um diagnóstico para identificar possíveis falhas no sistema elétrico do seu veículo.',
    cta: 'Agendar diagnóstico',
  },
]

export function ServicesSection() {
  return (
    <section id="servicos" className="rounded-b-[2.5rem] bg-ink bg-grid-dark py-24 text-white md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionBadge>Nossos serviços</SectionBadge>
          <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
            Soluções completas para o seu <Highlight>veículo</Highlight>
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-white/60">
            Da manutenção preventiva aos reparos estéticos, encontre o serviço que seu carro precisa.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, slug, headline, description, cta }) => (
            <article
              key={slug}
              className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-brand/40 hover:bg-brand/5"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl border border-brand/30 bg-brand/10 text-brand">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-xl font-bold leading-snug md:text-2xl">{headline}</h3>
              <p className="mt-3 leading-relaxed text-white/60">{description}</p>
              <a
                href={`/${slug}`}
                className="mt-auto inline-flex items-center gap-2 pt-7 text-xs font-bold uppercase tracking-[0.2em] text-brand hover:underline"
              >
                {cta}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </article>
          ))}

          <article className="relative flex flex-col overflow-hidden rounded-3xl bg-brand p-7 text-ink">
            <div
              className="absolute -bottom-24 -right-16 size-64 rounded-full border-[28px] border-ink/10"
              aria-hidden="true"
            />
            <h3 className="text-2xl font-bold leading-tight">Não achou o serviço que precisa?</h3>
            <p className="mt-4 leading-relaxed text-ink/80">
              Fazemos mecânica geral, revisões completas e diagnóstico. Chame no WhatsApp e conte o que está acontecendo
              com o seu carro.
            </p>
            <div className="relative mt-auto pt-8">
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                Falar com um especialista
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
