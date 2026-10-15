import { Armchair, BadgeCheck, CreditCard, Handshake, Sparkles, UserCheck } from 'lucide-react'
import { Highlight, SectionBadge } from './section-badge'
import { site } from '@/lib/site'

const items = [
  {
    icon: Sparkles,
    title: 'Oficina limpa e organizada',
    description:
      'Piso pintado, boxes demarcados e ferramentas no lugar. Você entra e percebe a diferença antes de falar com alguém.',
  },
  {
    icon: Armchair,
    title: 'Ampla sala de espera',
    description:
      'Ambiente climatizado, banheiros impecáveis e conforto para quem prefere aguardar enquanto o serviço acontece.',
  },
  {
    icon: Handshake,
    title: 'Atendimento cordial e honesto',
    description: 'Nada de empurrar peça. Mostramos o que precisa, o que pode esperar e o motivo de cada recomendação.',
  },
  {
    icon: BadgeCheck,
    title: 'Profissionais qualificados',
    description: `Equipe treinada e em reciclagem constante, com ${site.yearsExperience} anos de experiência à frente da operação.`,
  },
  {
    icon: CreditCard,
    title: 'Parcelamos em até 12x',
    description: 'Manutenção preventiva que cabe no orçamento do mês, sem adiar o cuidado com o seu veículo.',
  },
  {
    icon: UserCheck,
    title: 'Atendimento personalizado',
    description:
      'Poucos carros por dia, atenção total em cada um. Você acompanha o andamento do serviço do começo ao fim.',
  },
]

export function DifferentialsSection() {
  return (
    <section id="diferenciais" className="bg-grid-light py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionBadge tone="light">Por que a High Premium</SectionBadge>
          <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight text-ink md:text-5xl">
            Aqui você <Highlight>conhece</Highlight>, você <Highlight>confia</Highlight>
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            Esse não é só um slogan na parede. É o que os clientes escrevem sobre a gente todo mês nas avaliações do
            Google.
          </p>
        </div>

        <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, description }, index) => (
            <li
              key={title}
              className="rounded-3xl border border-border bg-white p-7 transition-shadow hover:shadow-xl hover:shadow-black/5"
            >
              <div className="flex items-center gap-4">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-ink text-brand">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-heading text-3xl font-bold text-black/15" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-6 font-sans text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
