import { ArrowUpRight, CircleGauge, Cog, Disc3, Droplets, Wrench } from 'lucide-react'
import { Highlight, SectionBadge } from './section-badge'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

const services = [
  {
    icon: Cog,
    title: 'Troca de óleo de câmbio automático',
    description:
      'O serviço que mais evita prejuízo no seu carro. Fluido correto para cada modelo, procedimento completo e histórico registrado.',
    tags: ['Fluido especificado', 'Filtro e junta'],
    featured: true,
  },
  {
    icon: Droplets,
    title: 'Troca de óleo de motor',
    description: 'Óleos originais e de marcas líderes, filtros de linha e checklist preventivo incluso em cada passagem.',
    tags: ['Checklist incluso', 'Produtos originais'],
    featured: true,
  },
  {
    icon: Disc3,
    title: 'Alinhamento e balanceamento',
    description: 'Alinhamento 3D com equipamento de precisão. Seu carro para de puxar para o lado e o pneu dura muito mais.',
    tags: ['Tecnologia 3D'],
  },
  {
    icon: CircleGauge,
    title: 'Sistema de freio',
    description:
      'Pastilhas, discos e fluido avaliados por quem entende. Segurança conferida item por item antes de qualquer troca.',
    tags: ['Laudo antes do serviço'],
  },
  {
    icon: Wrench,
    title: 'Sistema de suspensão',
    description:
      'Amortecedores, molas, buchas e pivôs. Conforto e estabilidade de volta, com peças de marcas reconhecidas.',
    tags: ['Peças de linha'],
  },
]

export function ServicesSection() {
  return (
    <section id="servicos" className="rounded-b-[2.5rem] bg-ink bg-grid-dark py-24 text-white md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <SectionBadge>O que fazemos</SectionBadge>
            <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
              Serviços que <Highlight>prolongam</Highlight> a vida do seu carro
            </h2>
          </div>
          <p className="text-pretty leading-relaxed text-white/60 md:justify-self-end md:max-w-md">
            Trabalhamos com manutenção preventiva. A ideia não é consertar o que quebrou, é evitar que quebre. Você sai
            daqui sabendo exatamente o que foi feito e o que vem depois.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description, tags, featured }) => (
            <article
              key={title}
              className={cn(
                'flex flex-col rounded-3xl border p-7 transition-colors',
                featured
                  ? 'border-brand/30 bg-gradient-to-b from-brand/10 to-transparent hover:border-brand/60'
                  : 'border-white/10 bg-white/[0.03] hover:border-white/25',
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex size-14 items-center justify-center rounded-2xl border border-brand/30 bg-brand/10 text-brand">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                {featured && (
                  <span className="rounded-full border border-brand/40 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-brand">
                    Mais procurado
                  </span>
                )}
              </div>
              <h3 className="mt-7 text-xl font-bold uppercase leading-tight md:text-2xl">{title}</h3>
              <p className="mt-3 leading-relaxed text-white/60">{description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-white/70">
                    {tag}
                  </li>
                ))}
              </ul>
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 pt-7 text-xs font-bold uppercase tracking-[0.2em] text-brand hover:underline"
              >
                Pedir orçamento
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </article>
          ))}

          <article className="relative flex flex-col overflow-hidden rounded-3xl bg-brand p-7 text-white">
            <div
              className="absolute -bottom-24 -right-16 size-64 rounded-full border-[28px] border-white/10"
              aria-hidden="true"
            />
            <h3 className="text-2xl font-bold uppercase leading-tight">{'Não achou o serviço que precisa?'}</h3>
            <p className="mt-4 leading-relaxed text-white/90">
              Fazemos mecânica geral, injeção eletrônica, revisões completas e diagnóstico. Chame no WhatsApp e conte o
              que está acontecendo com o seu carro.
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
