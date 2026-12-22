import { MessageCircle, Users, Calendar } from 'lucide-react'
import { Highlight, SectionBadge } from './section-badge'
import { site } from '@/lib/site'

const steps = [
  {
    num: '01',
    icon: MessageCircle,
    title: 'Solicite seu orçamento',
    description: 'Informe o serviço desejado e os dados do veículo. Nossa equipe responde rapidamente pelo WhatsApp.',
  },
  {
    num: '02',
    icon: Users,
    title: 'Receba atendimento especializado',
    description:
      'Nossa equipe avaliará sua necessidade e orientará sobre os próximos passos com transparência e sem pressão.',
  },
  {
    num: '03',
    icon: Calendar,
    title: 'Agende seu serviço',
    description: 'Combine o atendimento e leve seu veículo até nossa oficina. Rápido, fácil e sem burocracia.',
  },
]

export function StepsSection() {
  return (
    <section id="como-funciona" className="bg-grid-light py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionBadge tone="light">Como funciona</SectionBadge>
          <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight text-ink md:text-5xl">
            Do contato ao <Highlight>serviço</Highlight> em 3 passos
          </h2>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-8 right-8 top-8 hidden h-px bg-brand/30 lg:block" aria-hidden="true" />
          <ol className="relative grid gap-10 sm:grid-cols-3 lg:gap-6">
            {steps.map(({ num, icon: Icon, title, description }) => (
              <li key={num} className="relative">
                <div className="relative w-fit rounded-2xl bg-brand-soft p-1.5">
                  <span className="flex size-14 items-center justify-center rounded-xl bg-ink text-brand">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-brand text-xs font-bold text-ink ring-2 ring-white">
                    {num}
                  </span>
                </div>
                <h3 className="mt-6 font-sans text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{description}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14 flex justify-center">
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-brand px-8 py-4 font-semibold text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5"
          >
            Solicitar meu orçamento agora
          </a>
        </div>
      </div>
    </section>
  )
}
