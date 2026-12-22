import type { Metadata } from 'next'
import Image from 'next/image'
import { Check, MapPin, MessageCircle, Star, Clock, ExternalLink, CircleGauge, ShieldCheck, Wrench, AlertTriangle } from 'lucide-react'
import { Highlight, SectionBadge } from '@/components/landing/section-badge'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Suspensão Automotiva em Cabo Frio | High Premium Centro Automotivo',
  description:
    'Diagnóstico e reparo de suspensão em Cabo Frio. Barulhos, instabilidade ou desgaste irregular dos pneus? Agende uma avaliação com a High Premium pelo WhatsApp.',
  openGraph: {
    title: 'Suspensão Automotiva em Cabo Frio | High Premium',
    description: 'Seu carro apresenta barulhos ou instabilidade? Agende uma avaliação de suspensão com especialistas.',
  },
}

const WA_MESSAGE = 'Olá! Acessei o site da High Premium e gostaria de agendar uma avaliação de suspensão do meu veículo.'
const WA_URL = `https://wa.me/${site.whatsappNumbers[0]}?text=${encodeURIComponent(WA_MESSAGE)}`

const trustBadges = [
  'Diagnóstico especializado',
  'Peças de qualidade',
  'Orçamento aprovado por você',
  'Transparência total',
]

const symptoms = [
  'Barulhos ao passar por buracos ou lombadas',
  'Carro puxando para um lado durante a condução',
  'Volante fora de centro ou com vibração',
  'Desgaste irregular ou excessivo dos pneus',
  'Sensação de instabilidade em curvas',
  'Veículo inclina excessivamente nas curvas',
  'Dificuldade em manter a trajetória em linha reta',
]

const serviceItems = [
  { icon: CircleGauge, label: 'Amortecedores' },
  { icon: Wrench, label: 'Molas e buchas' },
  { icon: ShieldCheck, label: 'Pivôs e terminais' },
  { icon: AlertTriangle, label: 'Barra estabilizadora' },
  { icon: CircleGauge, label: 'Alinhamento e balanceamento' },
  { icon: Wrench, label: 'Diagnóstico completo' },
]

const benefits = [
  { title: 'Segurança ao dirigir', text: 'Uma suspensão em bom estado garante o controle do veículo e a segurança de todos a bordo, especialmente em frenagens e curvas.' },
  { title: 'Conforto na condução', text: 'Amortecedores e molas em bom estado reduzem os impactos das irregularidades da pista, tornando a condução mais suave.' },
  { title: 'Preservação dos pneus', text: 'Uma suspensão bem calibrada distribui o peso do veículo de forma uniforme, prolongando a vida útil dos pneus.' },
  { title: 'Redução de custos a longo prazo', text: 'Identificar e corrigir problemas na suspensão prevenindo danos maiores e reparos mais custosos no futuro.' },
]

const reviews = [
  { text: 'Oficina honesta e preço justo. Raridade. Ótimo atendimento, nota 10. Muito atenciosos inclusive no pós serviço. Recomendo demais.', name: 'Rogério M.', meta: 'Local Guide · 149 avaliações' },
  { text: 'Explicaram tudo antes de fazer qualquer serviço e me mostraram as peças trocadas. Oficina impecável, parece concessionária.', name: 'Fernanda S.', meta: '32 avaliações' },
  { text: 'Finalmente encontrei uma oficina de confiança. Não empurram serviço, falam o que é urgente e o que pode esperar.', name: 'Juliana P.', meta: '12 avaliações' },
]

const faqs = [
  { q: 'Quais são os sinais de que a suspensão precisa de revisão?', a: 'Os sinais mais comuns são: barulhos ao passar por irregularidades na pista, carro puxando para um lado, vibração no volante, desgaste irregular dos pneus e sensação de instabilidade. Se perceber qualquer um desses sintomas, agende uma avaliação.' },
  { q: 'Com que frequência devo revisar a suspensão?', a: 'Recomendamos uma verificação a cada 20.000 km ou anualmente, o que ocorrer primeiro. Vias com muitos buracos ou lombadas podem acelerar o desgaste das peças.' },
  { q: 'O diagnóstico tem custo?', a: 'Nossa equipe realizará uma avaliação do veículo e apresentará o orçamento detalhado antes de qualquer serviço. Nenhum reparo é realizado sem a sua autorização prévia.' },
  { q: 'Quais peças da suspensão vocês trabalham?', a: 'Trabalhamos com amortecedores, molas, buchas, pivôs, terminais de direção, barra estabilizadora e demais componentes do sistema de suspensão e direção.' },
]

export default function SuspensaoAutomotiva() {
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
          <Image src="/fachada.jpeg" alt="Revisão de suspensão em Cabo Frio — High Premium" fill priority sizes="100vw" className="-z-20 object-cover opacity-40" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/60 via-ink/70 to-ink" aria-hidden="true" />
          <div className="mx-auto flex max-w-4xl flex-col items-center px-6 pb-16 pt-36 text-center">
            <SectionBadge>
              <MapPin className="size-3" aria-hidden="true" />
              Suspensão Automotiva em Cabo Frio – RJ
            </SectionBadge>
            <h1 className="mt-6 text-balance text-4xl font-bold uppercase leading-[1.05] tracking-tight md:text-6xl">
              Barulhos ou instabilidade<br className="hidden sm:block" /> no seu <Highlight>carro?</Highlight>
            </h1>
            <p className="mt-5 max-w-xl text-pretty leading-relaxed text-white/75 md:text-lg">
              Identifique possíveis problemas na suspensão e recupere o conforto e a segurança ao dirigir. Diagnóstico especializado sem compromisso.
            </p>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-sm font-bold uppercase tracking-wide text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5">
              <MessageCircle className="size-5" aria-hidden="true" />
              Agendar avaliação de suspensão
            </a>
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
              <SectionBadge>Sinais de alerta</SectionBadge>
              <h2 className="mt-5 text-3xl font-bold uppercase leading-tight md:text-4xl">
                Sintomas que indicam problemas<br /> na <Highlight>suspensão</Highlight>
              </h2>
            </div>
            <ul className="mt-12 grid gap-4 md:grid-cols-2">
              {symptoms.map((s) => (
                <li key={s} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <AlertTriangle className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  <span className="leading-relaxed text-white/80">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Service items */}
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <SectionBadge tone="light">O que avaliamos</SectionBadge>
              <h2 className="mt-5 text-3xl font-bold uppercase leading-tight text-ink md:text-4xl">
                Itens do sistema de <Highlight>suspensão</Highlight>
              </h2>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {serviceItems.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 rounded-2xl border border-border bg-white p-5 shadow-sm">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-semibold text-ink">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-ink bg-grid-dark py-24 text-white md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <SectionBadge>Por que cuidar</SectionBadge>
              <h2 className="mt-5 text-3xl font-bold uppercase leading-tight md:text-4xl">
                Benefícios de uma suspensão<br /> bem <Highlight>calibrada</Highlight>
              </h2>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {benefits.map(({ title, text }) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <h3 className="font-bold text-brand">{title}</h3>
                  <p className="mt-2 leading-relaxed text-white/70">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <SectionBadge tone="light">Avaliações</SectionBadge>
              <h2 className="mt-5 text-3xl font-bold uppercase leading-tight text-ink md:text-4xl">
                O que nossos clientes <Highlight>dizem</Highlight>
              </h2>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {reviews.map((r) => (
                <figure key={r.name} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
                  <div className="flex text-brand">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-current" aria-hidden="true" />)}
                  </div>
                  <blockquote className="mt-4 leading-relaxed text-muted-foreground">{r.text}</blockquote>
                  <figcaption className="mt-4 font-semibold text-ink">{r.name} <span className="text-xs font-normal text-muted-foreground">· {r.meta}</span></figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <a href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 font-semibold text-ink transition-colors hover:border-brand hover:text-brand">
                Ver todas as avaliações no Google
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-ink bg-grid-dark py-24 text-white md:py-32">
          <div className="mx-auto max-w-3xl px-6">
            <div className="text-center">
              <SectionBadge>FAQ</SectionBadge>
              <h2 className="mt-5 text-3xl font-bold uppercase leading-tight md:text-4xl">
                Dúvidas <Highlight>frequentes</Highlight>
              </h2>
            </div>
            <ul className="mt-10 grid gap-3">
              {faqs.map(({ q, a }) => (
                <li key={q} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <h3 className="font-bold text-white">{q}</h3>
                  <p className="mt-2 leading-relaxed text-white/60">{a}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Location & CTA */}
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <SectionBadge tone="light">Localização</SectionBadge>
              <h2 className="mt-5 text-3xl font-bold uppercase leading-tight text-ink md:text-4xl">
                Venha nos <Highlight>visitar</Highlight>
              </h2>
              <address className="mt-5 flex items-center justify-center gap-2 not-italic text-muted-foreground">
                <MapPin className="size-4 shrink-0 text-brand" aria-hidden="true" />
                {site.address}
              </address>
              <p className="mt-2 flex items-center justify-center gap-2 text-muted-foreground">
                <Clock className="size-4 text-brand" aria-hidden="true" />
                Segunda a sexta: 08:00 às 17:00
              </p>
            </div>
            <div className="mt-10 overflow-hidden rounded-2xl">
              <iframe title="Localização da High Premium" src={site.mapsEmbed} className="h-72 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <div className="mt-10 flex flex-col items-center gap-4">
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5">
                <MessageCircle className="size-5" aria-hidden="true" />
                Agendar avaliação de suspensão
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
