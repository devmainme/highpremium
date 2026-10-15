import { ClipboardCheck, KeyRound, MessageCircle, Wrench } from 'lucide-react'
import { Highlight, SectionBadge } from './section-badge'
import { site } from '@/lib/site'

const steps = [
  {
    icon: MessageCircle,
    title: 'Você chama no WhatsApp',
    description: 'Conta o modelo do carro e o que precisa. A gente já orienta e reserva o melhor horário para você.',
  },
  {
    icon: ClipboardCheck,
    title: 'Avaliamos e explicamos',
    description:
      'Checamos o veículo e mostramos o que é urgente, o que é preventivo e o que pode esperar. Sem surpresa no fim.',
  },
  {
    icon: Wrench,
    title: 'Executamos com padrão',
    description:
      'Produtos originais, técnicos qualificados e você acompanhando o andamento enquanto espera com conforto.',
  },
  {
    icon: KeyRound,
    title: 'Você sai com o histórico',
    description:
      'Entregamos o carro com tudo registrado e a próxima manutenção já indicada, para não deixar passar.',
  },
]

export function StepsSection() {
  return (
    <section id="como-funciona" className="bg-grid-light pb-24 pt-8 md:pb-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionBadge tone="light">Como funciona</SectionBadge>
          <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight text-ink md:text-5xl">
            Do primeiro contato à <Highlight>entrega</Highlight> em 4 passos
          </h2>
        </div>

        <div className="relative mt-16">
        <div className="absolute left-8 right-8 top-8 hidden h-px bg-brand/30 lg:block" aria-hidden="true" />
        <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <li key={title} className="relative">
              <div className="relative w-fit rounded-2xl bg-brand-soft p-1.5">
                <span className="flex size-14 items-center justify-center rounded-xl bg-ink text-brand">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-brand text-xs font-bold text-white ring-2 ring-white">
                  {index + 1}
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
            className="rounded-full bg-brand px-8 py-4 font-semibold text-white shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5"
          >
            Começar pelo passo 1
          </a>
        </div>
      </div>
    </section>
  )
}
