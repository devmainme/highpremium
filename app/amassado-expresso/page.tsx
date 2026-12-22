import type { Metadata } from 'next'
import Image from 'next/image'
import { Check, MapPin, MessageCircle, Star, Clock, ExternalLink, Camera, Hammer, Sparkles, ShieldCheck } from 'lucide-react'
import { Highlight, SectionBadge } from '@/components/landing/section-badge'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Amassado Expresso em Cabo Frio | High Premium Centro Automotivo',
  description:
    'Reparo de amassados em Cabo Frio sem pintura. Envie uma foto pelo WhatsApp e receba uma avaliação de amassado expresso na High Premium.',
  openGraph: {
    title: 'Amassado Expresso em Cabo Frio | High Premium',
    description: 'Recupere a estética do seu veículo. Envie uma foto do amassado e solicite uma avaliação especializada.',
  },
}

const WA_MESSAGE = 'Olá! Acessei o site da High Premium e gostaria de solicitar uma avaliação de amassado expresso. Vou enviar fotos do veículo.'
const WA_URL = `https://wa.me/${site.whatsappNumbers[0]}?text=${encodeURIComponent(WA_MESSAGE)}`

const trustBadges = [
  'Avaliação por foto pelo WhatsApp',
  'Sem pintura em muitos casos',
  'Orçamento sem compromisso',
  'Resultado profissional',
]

const symptoms = [
  'Amassados causados por batidas em estacionamentos',
  'Danos causados por granizo',
  'Pequenas mossas na lataria',
  'Deformações leves sem rasgo na pintura',
  'Amassados na porta, capô ou para-lama',
]

const benefits = [
  { icon: Camera, title: 'Avaliação por foto', text: 'Envie fotos pelo WhatsApp para uma pré-avaliação sem precisar deslocar o veículo.' },
  { icon: Hammer, title: 'Técnica especializada', text: 'Utilizamos técnicas adequadas para recuperar a forma original da lataria com o mínimo de intervenção.' },
  { icon: Sparkles, title: 'Preservação da pintura', text: 'Em muitos casos é possível reparar o amassado sem necessidade de pintura, preservando a pintura original.' },
  { icon: ShieldCheck, title: 'Orçamento aprovado', text: 'Nenhum serviço realizado sem sua autorização. Você sabe o que será feito e quanto custará.' },
]

const reviews = [
  { text: 'Oficina honesta e preço justo. Raridade. Ótimo atendimento, nota 10. Muito atenciosos inclusive no pós serviço. Recomendo demais.', name: 'Rogério M.', meta: 'Local Guide · 149 avaliações' },
  { text: 'Explicaram tudo antes de fazer qualquer serviço e me mostraram as peças trocadas. Oficina impecável, parece concessionária.', name: 'Fernanda S.', meta: '32 avaliações' },
  { text: 'Finalmente encontrei uma oficina de confiança. Não empurram serviço, falam o que é urgente e o que pode esperar.', name: 'Juliana P.', meta: '12 avaliações' },
]

const faqs = [
  { q: 'Como funciona o envio de foto para avaliação?', a: 'Tire fotos claras do amassado em diferentes ângulos e envie pelo WhatsApp. Nossa equipe analisará e orientará sobre o serviço mais adequado e as possibilidades de reparo.' },
  { q: 'É possível reparar o amassado sem pintar?', a: 'Em muitos casos de amassados sem rasgo na pintura, é possível realizar o reparo preservando a pintura original. A avaliação do veículo determinará a melhor abordagem.' },
  { q: 'Quais tipos de amassados vocês atendem?', a: 'Atendemos amassados leves a moderados causados por batidas em estacionamentos, granizo e outros incidentes. Amassados muito extensos ou com rasgo na lataria podem exigir um processo diferente.' },
  { q: 'O resultado altera o valor do veículo?', a: 'Um amassado bem reparado recupera a aparência original do veículo, o que contribui positivamente para a preservação do valor de revenda.' },
]

export default function AmassadoExpresso() {
  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-black/5 bg-white/95 py-2.5 pl-5 pr-2.5 shadow-lg shadow-black/10 backdrop-blur">
          <div className="flex items-center gap-3">
            <Image src="/logo-highpremium.jpg" alt="High Premium" width={44} height={44} className="rounded-md" />
            <span className="flex flex-col leading-none">
              <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-ink/60">High</span>
              <span className="font-heading text-lg font-extrabold uppercase tracking-tight text-brand">Premium</span>
            </span>
          </div>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-ink shadow-lg shadow-brand/30 transition-transform hover:-translate-y-0.5">
            <MessageCircle className="size-4" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative isolate flex min-h-[640px] items-center overflow-hidden bg-ink text-white">
          <Image src="/fachada.jpeg" alt="Reparo de amassados em Cabo Frio — High Premium" fill priority sizes="100vw" className="-z-20 object-cover opacity-40" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/60 via-ink/70 to-ink" aria-hidden="true" />
          <div className="mx-auto flex max-w-4xl flex-col items-center px-6 pb-16 pt-36 text-center">
            <SectionBadge>
              <MapPin className="size-3" aria-hidden="true" />
              Amassado Expresso em Cabo Frio – RJ
            </SectionBadge>
            <h1 className="mt-6 text-balance text-4xl font-bold uppercase leading-[1.05] tracking-tight md:text-6xl">
              Recupere a estética<br className="hidden sm:block" /> do seu <Highlight>veículo</Highlight>
            </h1>
            <p className="mt-5 max-w-xl text-pretty leading-relaxed text-white/75 md:text-lg">
              Serviço especializado para avaliação e reparação de pequenos amassados automotivos. Envie uma foto pelo WhatsApp e receba uma avaliação sem sair de casa.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-sm font-bold uppercase tracking-wide text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5">
                <Camera className="size-5" aria-hidden="true" />
                Enviar foto do amassado
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap justify-center gap-3">
              {trustBadges.map((badge) => (
                <li key={badge} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80 backdrop-blur">
                  <Check className="size-3.5 text-brand" aria-hidden="true" />
                  {badge}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Symptoms */}
        <section className="bg-ink bg-grid-dark py-24 text-white md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <SectionBadge>Quando considerar</SectionBadge>
              <h2 className="mt-5 text-3xl font-bold uppercase leading-tight md:text-4xl">
                Situações que atendemos com<br /> <Highlight>amassado expresso</Highlight>
              </h2>
            </div>
            <ul className="mt-12 grid gap-4 md:grid-cols-2">
              {symptoms.map((s) => (
                <li key={s} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  <span className="leading-relaxed text-white/80">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <SectionBadge tone="light">Por que escolher</SectionBadge>
              <h2 className="mt-5 text-3xl font-bold uppercase leading-tight text-ink md:text-4xl">
                Nosso diferencial no<br /> <Highlight>amassado expresso</Highlight>
              </h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {benefits.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-4 rounded-2xl border border-border bg-white p-6 shadow-sm">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-bold text-ink">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="bg-ink bg-grid-dark py-24 text-white md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <SectionBadge>Avaliações reais</SectionBadge>
              <h2 className="mt-5 text-3xl font-bold uppercase leading-tight md:text-4xl">
                O que nossos clientes <Highlight>dizem</Highlight>
              </h2>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {reviews.map((r) => (
                <figure key={r.name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <div className="flex text-brand">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-current" aria-hidden="true" />)}
                  </div>
                  <blockquote className="mt-4 leading-relaxed text-white/80">{r.text}</blockquote>
                  <figcaption className="mt-4 font-semibold text-white">{r.name} <span className="text-xs font-normal text-white/40">· {r.meta}</span></figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <a href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-semibold text-white transition-colors hover:border-brand hover:text-brand">
                Ver avaliações no Google
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-3xl px-6">
            <div className="text-center">
              <SectionBadge tone="light">FAQ</SectionBadge>
              <h2 className="mt-5 text-3xl font-bold uppercase leading-tight text-ink md:text-4xl">
                Perguntas <Highlight>frequentes</Highlight>
              </h2>
            </div>
            <ul className="mt-10 grid gap-3">
              {faqs.map(({ q, a }) => (
                <li key={q} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
                  <h3 className="font-bold text-ink">{q}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{a}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Location & CTA */}
        <section className="bg-ink bg-grid-dark py-24 text-white md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <SectionBadge>Localização</SectionBadge>
              <h2 className="mt-5 text-3xl font-bold uppercase leading-tight md:text-4xl">
                Venha nos <Highlight>visitar</Highlight>
              </h2>
              <address className="mt-5 flex items-center justify-center gap-2 not-italic text-white/70">
                <MapPin className="size-4 shrink-0 text-brand" aria-hidden="true" />
                {site.address}
              </address>
              <p className="mt-2 flex items-center justify-center gap-2 text-white/60">
                <Clock className="size-4 text-brand" aria-hidden="true" />
                Segunda a sexta: 08:00 às 17:00
              </p>
            </div>
            <div className="mt-10 overflow-hidden rounded-2xl">
              <iframe title="Localização da High Premium" src={site.mapsEmbed} className="h-72 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <div className="mt-10 flex flex-col items-center gap-4">
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5">
                <Camera className="size-5" aria-hidden="true" />
                Enviar foto do amassado
              </a>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-brand hover:underline">
                <MapPin className="size-4" aria-hidden="true" />
                Como chegar
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-brand/20 bg-ink py-8 text-center text-sm text-white/50">
        <p>© {new Date().getFullYear()} High Premium Centro Automotivo. Todos os direitos reservados.</p>
        <p className="mt-1">{site.address}</p>
      </footer>
    </>
  )
}
