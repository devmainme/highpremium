import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowRight, Check, CreditCard, Droplets, MapPin, MessageCircle, ShieldCheck, Tag, Timer, Wrench } from 'lucide-react'
import { PromoCountdown, PromoStickyBar } from '@/components/landing/promo-countdown'
import { Highlight, SectionBadge } from '@/components/landing/section-badge'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Black Friday | Troca de óleo do câmbio | High Premium',
  description:
    'Black Friday na High Premium: troca de óleo do câmbio com condição especial. Parcele em até 12x e agende pelo WhatsApp.',
}

const includes = [
  {
    icon: Droplets,
    title: 'Fluido especificado',
    text: 'Óleo de câmbio no tipo e na quantidade indicados para o seu modelo.',
  },
  {
    icon: Wrench,
    title: 'Procedimento completo',
    text: 'Troca feita com cuidado para o câmbio voltar a trabalhar com suavidade.',
  },
  {
    icon: ShieldCheck,
    title: 'Checagem geral',
    text: 'Verificamos vazamentos, nível e sinais de desgaste antes de liberar o carro.',
  },
  {
    icon: Timer,
    title: 'Horário marcado',
    text: 'Atendimento agendado para o seu carro não ficar esperando.',
  },
]

const signs = [
  'Trancos ao trocar de marcha',
  'Demora ou resistência nas trocas',
  'Barulhos vindos do câmbio',
  'Cheiro de queimado ou óleo escuro',
  'Câmbio aquecendo mais que o normal',
]

const steps = [
  { title: 'Agende pelo WhatsApp', text: 'Escolha o melhor horário e informe o modelo do seu carro.' },
  { title: 'Avaliação', text: 'Conferimos o estado do óleo e do câmbio antes de começar.' },
  { title: 'Troca do óleo', text: 'Execução com fluido especificado e checklist do serviço.' },
  { title: 'Retire o carro', text: 'Você recebe o carro com tudo o que foi feito explicado em detalhes.' },
]

function WhatsAppButton({ label, className = '' }: { label: string; className?: string }) {
  return (
    <a
      href={site.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5 animate-pulse-button ${className}`}
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      {label}
    </a>
  )
}

export default function BlackFridayCambioPage() {
  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-black/5 bg-white/95 py-2.5 pl-5 pr-2.5 shadow-lg shadow-black/10 backdrop-blur">
          <div className="flex items-center gap-3">
            <img src="/logo-highpremium.jpg" alt="" className="h-11 w-auto rounded-md" />
            <span className="flex flex-col leading-none">
              <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-ink/60">High</span>
              <span className="font-heading text-lg font-extrabold uppercase tracking-tight text-brand">Premium</span>
            </span>
          </div>
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-ink shadow-lg shadow-brand/30 transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Agendar
          </a>
        </div>
      </header>

      <main>
        <section className="relative isolate flex min-h-[640px] items-center overflow-hidden bg-ink text-white">
          <Image
            src="/fachada.jpeg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover opacity-40"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/60 via-ink/70 to-ink" aria-hidden="true" />

          <div className="mx-auto flex max-w-4xl flex-col items-center px-6 pb-16 pt-36 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2 text-xs font-extrabold uppercase tracking-[0.25em] text-ink">
              <Tag className="size-4" aria-hidden="true" />
              Black Friday
            </span>
            <h1 className="mt-6 text-balance text-4xl font-bold uppercase leading-[1.05] tracking-tight md:text-6xl">
              Troca de óleo do <Highlight>câmbio</Highlight> em promoção
            </h1>
            <p className="mt-6 max-w-xl text-pretty leading-relaxed text-white/75 md:text-lg">
              Condição especial só nesta Black Friday para cuidar do câmbio do seu carro com fluido especificado e
              procedimento completo, em Cabo Frio, Búzios.
            </p>
            <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-brand/50 bg-brand/15 px-5 py-2 text-sm font-bold uppercase tracking-wide text-brand">
              <Droplets className="size-4" aria-hidden="true" />
              Bônus: lavagem completa com lavagem do motor
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5 animate-pulse-button"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                Quero aproveitar a promoção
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
            <p className="mt-6 inline-flex items-center gap-2 text-sm text-white/70">
              <CreditCard className="size-4 text-brand" aria-hidden="true" />
              Parcele em até <strong className="text-white">12x</strong> sem susto
            </p>
            <div className="mt-10 flex flex-col items-center gap-4">
              <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
                Antecipe a Black Friday e garanta a condição antes que o prazo acabe
              </p>
              <PromoCountdown />
            </div>
          </div>
        </section>

        <section className="bg-ink bg-grid-dark pb-24 text-white md:pb-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-8 md:grid-cols-2 md:items-end">
              <div>
                <SectionBadge>O que está incluso</SectionBadge>
                <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
                  Cuidado <Highlight>completo</Highlight> para o seu câmbio
                </h2>
              </div>
              <p className="text-pretty leading-relaxed text-white/60 md:max-w-md md:justify-self-end">
                O óleo do câmbio precisa ser trocado no tempo certo e com o produto correto. Na promoção, você faz essa
                manutenção com o mesmo padrão de sempre.
              </p>
            </div>

            <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {includes.map(({ icon: Icon, title, text }) => (
                <article key={title} className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
                  <span className="flex size-14 items-center justify-center rounded-2xl border border-brand/30 bg-brand/10 text-brand">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-lg font-bold uppercase leading-tight">{title}</h3>
                  <p className="mt-3 leading-relaxed text-white/60">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-brand py-20 text-ink md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2 text-xs font-extrabold uppercase tracking-[0.25em] text-brand">
                <Droplets className="size-4" aria-hidden="true" />
                Bônus da promoção
              </span>
              <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
                Ganhe <span className="underline decoration-ink decoration-4 underline-offset-8">lavagem completa</span> de bônus
              </h2>
              <p className="mt-5 text-pretty leading-relaxed text-ink/80">
                Lavagem do veículo com lavagem do motor inclusa na promoção da troca de óleo do câmbio.
              </p>
            </div>
            <ul className="mt-12 grid gap-4 md:grid-cols-3">
              {['Lava o carro todo', 'Aspira o interior', 'Limpa a parte interna e o motor'].map((item) => (
                <li key={item} className="flex items-center gap-4 rounded-2xl bg-ink px-6 py-5 font-semibold text-white">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-ink">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-12 flex justify-center">
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-white shadow-xl shadow-ink/30 transition-transform hover:-translate-y-0.5 animate-pulse-button"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                Quero minha lavagem de bônus
              </a>
            </div>
          </div>
        </section>

        <div className="flex justify-center bg-ink pb-20">
          <WhatsAppButton label="Garantir promoção no meu carro" />
        </div>

        <section className="bg-white py-24 text-ink md:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionBadge tone="light">Fique atento</SectionBadge>
              <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
                Sinais de que o câmbio <span className="text-brand">pede troca</span>
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-ink/70">
                Se o seu carro apresenta algum destes sintomas, aproveite a Black Friday para antecipar a manutenção.
              </p>
            </div>
            <ul className="grid gap-3">
              {signs.map((sign) => (
                <li
                  key={sign}
                  className="flex items-center gap-4 rounded-2xl border border-black/5 bg-brand-soft/60 px-5 py-4 font-medium"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-ink">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  {sign}
                </li>
              ))}
            </ul>
          </div>
          <div className="mx-auto mt-14 flex max-w-6xl justify-center px-6">
            <WhatsAppButton label="Agendar meu horário" />
          </div>
        </section>

        <section className="bg-ink bg-grid-dark py-24 text-white md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge>Como funciona</SectionBadge>
              <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
                Do agendamento à <Highlight>entrega</Highlight>
              </h2>
            </div>
            <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <li key={step.title} className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
                  <span className="text-4xl font-extrabold text-brand">0{index + 1}</span>
                  <h3 className="mt-5 text-lg font-bold uppercase leading-tight">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/60">{step.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-14 flex justify-center">
              <WhatsAppButton label="Quero aproveitar a Black Friday" />
            </div>
          </div>
        </section>

        <section className="bg-brand py-20 text-ink md:py-24">
          <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
            <h2 className="text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
              Black Friday na High Premium
            </h2>
            <p className="mt-5 max-w-xl text-pretty leading-relaxed text-ink/80">
              Garanta o seu horário pelo WhatsApp e ganhe lavagem completa de bônus. Atendemos poucos carros por dia para dar atenção total a cada um.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4">
              <p className="text-sm font-bold uppercase tracking-widest">Corra, a promoção termina em</p>
              <PromoCountdown />
            </div>
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-white transition-transform hover:-translate-y-0.5 animate-pulse-button"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Agendar pelo WhatsApp
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <a
        href={site.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar pelo WhatsApp"
        className="fixed bottom-24 right-6 z-50 flex size-16 items-center justify-center rounded-full bg-brand text-ink shadow-2xl shadow-brand/40 animate-pulse-button"
      >
        <MessageCircle className="size-7" aria-hidden="true" />
      </a>

      <PromoStickyBar />

      <footer className="border-t border-brand/20 bg-ink pb-24 text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo-highpremium.jpg" alt="" className="h-16 w-auto rounded-md" />
            <span className="flex flex-col leading-none">
              <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/60">High</span>
              <span className="font-heading text-lg font-extrabold uppercase tracking-tight text-brand">Premium</span>
            </span>
          </div>
          <p className="flex items-center gap-2 text-sm text-white/60">
            <MapPin className="size-4 text-brand" aria-hidden="true" />
            {site.address}
          </p>
        </div>
        <p className="mx-auto max-w-6xl px-6 pb-8 text-xs text-white/40">
          {`© ${new Date().getFullYear()} ${site.name}. Promoção válida durante a Black Friday, enquanto durarem as vagas. Sujeita a disponibilidade.`}
        </p>
      </footer>
    </>
  )
}
