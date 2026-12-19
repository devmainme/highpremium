import type { Metadata } from 'next'
import Image from 'next/image'
import {
  Check,
  MapPin,
  MessageCircle,
  Wrench,
  Shield,
  Layers,
  Sparkles,
  AlignCenter,
  Brush,
  Star,
  Clock,
  ExternalLink,
} from 'lucide-react'
import { Highlight, SectionBadge } from '@/components/landing/section-badge'
import { FunilariaPinturaForm } from '@/components/landing/funilaria-form'
import { FaqAccordion } from '@/components/landing/faq-accordion'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Funilaria e Pintura em Cabo Frio | High Premium Centro Automotivo',
  description:
    'Funilaria e pintura profissional em Cabo Frio. Reparos de amassados, troca de peças, pintura automotiva e polimento. Orçamento sem compromisso.',
}

const trustBadges = [
  'Acabamento premium',
  'Orçamento sem compromisso',
  'Peças originais e paralelas',
  'Pagamento facilitado',
]

const needCards = [
  'Seu veículo sofreu um amassado ou colisão?',
  'A pintura do seu carro está desgastada ou riscada?',
  'Precisa trocar uma peça danificada?',
  'Quer restaurar a aparência original do veículo?',
]

const serviceItems = [
  { icon: Wrench, label: 'Reparo de amassados' },
  { icon: Shield, label: 'Troca de peças danificadas' },
  { icon: Layers, label: 'Pintura total e parcial' },
  { icon: Sparkles, label: 'Polimento e proteção' },
  { icon: AlignCenter, label: 'Nivelamento de lataria' },
  { icon: Brush, label: 'Acabamento e detalhamento' },
]

const diferenciais = [
  {
    title: 'Orçamento aprovado por você',
    text: 'Nenhum serviço é realizado sem a sua autorização prévia. Você sabe exatamente o que será feito e quanto vai custar.',
  },
  {
    title: 'Equipe técnica especializada',
    text: 'Profissionais com experiência em funilaria e pintura automotiva, utilizando equipamentos e materiais adequados para cada tipo de reparo.',
  },
  {
    title: 'Estrutura moderna e organizada',
    text: 'Oficina limpa, organizada e equipada. Um ambiente que reflete o cuidado que dedicamos a cada veículo.',
  },
  {
    title: 'Atendimento personalizado',
    text: 'Cada carro é único. Avaliamos os danos e explicamos cada etapa do processo de reparo de forma clara e transparente.',
  },
  {
    title: 'Transparência em cada etapa',
    text: 'Do diagnóstico à entrega, você acompanha o andamento do serviço e recebe seu veículo com acabamento de alta qualidade.',
  },
]

const reviews = [
  {
    text: 'Oficina honesta e preço justo. Raridade. Ótimo atendimento, nota 10. Muito atenciosos inclusive no pós serviço. Recomendo demais.',
    name: 'Rogério M.',
    meta: 'Local Guide · 149 avaliações',
  },
  {
    text: 'Explicaram tudo antes de fazer qualquer serviço e me mostraram as peças trocadas. Oficina impecável, parece concessionária.',
    name: 'Fernanda S.',
    meta: '32 avaliações',
  },
  {
    text: 'Levei para trocar o óleo do câmbio automático e fiquei impressionado com o cuidado. Sala de espera confortável e serviço no prazo.',
    name: 'Carlos A.',
    meta: 'Local Guide · 87 avaliações',
  },
  {
    text: 'Finalmente encontrei uma oficina de confiança. Não empurram serviço, falam o que é urgente e o que pode esperar.',
    name: 'Juliana P.',
    meta: '12 avaliações',
  },
]

const steps = [
  {
    num: '01',
    title: 'Solicite seu orçamento',
    text: 'Informe o tipo de serviço e os dados do seu veículo para receber um atendimento personalizado.',
  },
  {
    num: '02',
    title: 'Avalie com nossa equipe',
    text: 'Nossa equipe analisa os danos e apresenta um orçamento detalhado. Nenhum serviço é iniciado sem a sua aprovação.',
  },
  {
    num: '03',
    title: 'Agende e retire seu veículo',
    text: 'Combine o prazo com nossa equipe e retire seu veículo com acabamento profissional e aparência restaurada.',
  },
]

const galleryImages = [
  { src: '/images/estrutura-boxes.png', alt: 'Boxes de atendimento da High Premium' },
  { src: '/images/estrutura-patio.png', alt: 'Pátio e estrutura externa da oficina' },
  { src: '/2.jpeg', alt: 'Equipe da High Premium em atendimento' },
  { src: '/fachada.jpeg', alt: 'Fachada da High Premium Centro Automotivo' },
]

export default function FunilariaPintura() {
  return (
    <>
      {/* Header simplificado */}
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-black/5 bg-white/95 py-2.5 pl-5 pr-2.5 shadow-lg shadow-black/10 backdrop-blur">
          <div className="flex items-center gap-3">
            <img src="/logo-highpremium.jpg" alt="Logo High Premium" className="h-11 w-auto rounded-md" />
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
            WhatsApp
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-ink text-white">
          <Image
            src="/fachada.jpeg"
            alt="Fachada da High Premium Centro Automotivo em Cabo Frio"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover opacity-40"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/60 via-ink/70 to-ink" aria-hidden="true" />

          <div className="mx-auto flex max-w-4xl flex-col items-center px-6 pb-16 pt-36 text-center">
            <SectionBadge>FUNILARIA E PINTURA EM CABO FRIO – RJ</SectionBadge>
            <h1 className="mt-6 text-balance text-4xl font-bold uppercase leading-[1.05] tracking-tight md:text-6xl">
              Seu carro merece sair como saiu <Highlight>da fábrica.</Highlight>
            </h1>
            <p className="mt-5 text-pretty text-lg font-semibold leading-relaxed text-white/90">
              Funilaria e pintura profissional com acabamento premium e transparência em cada etapa do serviço.
            </p>
            <a
              href="#formulario"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-sm font-bold uppercase tracking-wide text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5"
            >
              SOLICITAR ORÇAMENTO DE FUNILARIA E PINTURA
            </a>
            <ul className="mt-8 flex flex-wrap justify-center gap-3">
              {trustBadges.map((badge) => (
                <li
                  key={badge}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80 backdrop-blur"
                >
                  <Check className="size-3.5 text-brand" aria-hidden="true" />
                  {badge}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Seção: Identificação da necessidade */}
        <section className="bg-ink bg-grid-dark py-24 text-white md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge>Funilaria e pintura automotiva</SectionBadge>
              <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
                Não deixe os danos do seu veículo <Highlight>sem resolução.</Highlight>
              </h2>
              <p className="mt-5 text-pretty leading-relaxed text-white/60">
                Amassados, riscos e peças danificadas comprometem a aparência e o valor do seu veículo. Na High Premium,
                restauramos cada detalhe com cuidado e acabamento profissional.
              </p>
            </div>

            <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {needCards.map((card) => (
                <article
                  key={card}
                  className="flex flex-col items-start rounded-3xl border border-white/10 bg-white/[0.03] p-7"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Check className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mt-5 font-semibold leading-snug">{card}</p>
                </article>
              ))}
            </div>

            <div className="mt-14 flex flex-col items-center gap-6 text-center">
              <p className="max-w-xl text-pretty font-semibold leading-relaxed text-white/80">
                Se você se identificou com alguma dessas situações, está na hora de restaurar seu veículo.
              </p>
              <a
                href="#formulario"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5"
              >
                QUERO RESTAURAR MEU CARRO
              </a>
            </div>
          </div>
        </section>

        {/* Seção: Serviços oferecidos */}
        <section className="bg-white py-24 text-ink md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge tone="light">O que realizamos</SectionBadge>
              <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
                Serviços completos de <span className="text-brand">funilaria e pintura.</span>
              </h2>
            </div>

            <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {serviceItems.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-4 rounded-2xl border border-black/5 bg-brand-soft/60 px-5 py-5"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-ink">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-semibold leading-tight">{label}</span>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-center text-sm leading-relaxed text-ink/55">
              Os serviços realizados dependem da avaliação técnica de cada veículo. O orçamento é apresentado de forma
              detalhada e nenhum reparo é iniciado sem a sua aprovação.
            </p>
          </div>
        </section>

        {/* Seção: Galeria da estrutura */}
        <section className="bg-ink py-24 text-white md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge>Nossa estrutura</SectionBadge>
              <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
                Uma oficina que <Highlight>você confia</Highlight> desde o primeiro olhar.
              </h2>
              <p className="mt-5 leading-relaxed text-white/60">
                Estrutura organizada, equipamentos adequados e um ambiente que reflete o cuidado que dedicamos a cada veículo.
              </p>
            </div>

            <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {galleryImages.map((img) => (
                <div key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Seção: Autoridade e diferenciação */}
        <section className="bg-ink bg-grid-dark py-24 text-white md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge>Por que escolher a High Premium</SectionBadge>
              <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
                Seu carro merece ser cuidado por <Highlight>quem entende do assunto.</Highlight>
              </h2>
              <p className="mt-5 leading-relaxed text-white/60">
                Na High Premium, acreditamos que restaurar um veículo vai muito além de aplicar tinta. É oferecer
                segurança, confiança e clareza para que você saiba exatamente o que está sendo realizado no seu carro.
              </p>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {diferenciais.map((item) => (
                <article
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-7"
                >
                  <span className="flex size-10 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Check className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-bold uppercase leading-tight">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/60">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Seção: Prova social */}
        <section className="bg-white py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge tone="light">Avaliações reais</SectionBadge>
              <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight text-ink md:text-5xl">
                A confiança de quem já escolheu a <span className="text-brand">High Premium.</span>
              </h2>
              <div className="mt-5 flex flex-col items-center gap-3">
                <div className="flex text-brand" aria-label="5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <a
                  href={site.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand underline underline-offset-4 hover:text-brand/80"
                >
                  Ver todas as avaliações no Google
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {reviews.map((review) => (
                <figure
                  key={review.name}
                  className="rounded-3xl border border-border bg-white p-7 shadow-lg shadow-brand/5"
                >
                  <div className="mb-4 flex text-brand" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="leading-relaxed text-ink">{review.text}</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink font-bold text-brand">
                      {review.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block font-semibold text-ink">{review.name}</span>
                      <span className="block text-xs text-muted-foreground">{review.meta}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-10 text-center">
              <a
                href={site.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-ink shadow-sm transition-colors hover:bg-brand/5"
              >
                <ExternalLink className="size-4 text-brand" aria-hidden="true" />
                Ver mais avaliações no Google
              </a>
            </div>
          </div>
        </section>

        {/* Seção: Como funciona */}
        <section className="bg-ink bg-grid-dark py-24 text-white md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge>Como funciona</SectionBadge>
              <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
                Restaurar seu carro é mais <Highlight>simples</Highlight> do que você imagina.
              </h2>
            </div>
            <ol className="mt-14 grid gap-6 md:grid-cols-3">
              {steps.map((step) => (
                <li key={step.num} className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
                  <span className="text-4xl font-extrabold text-brand">{step.num}</span>
                  <h3 className="mt-5 text-lg font-bold uppercase leading-tight">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/60">{step.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-14 flex justify-center">
              <a
                href="#formulario"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5"
              >
                SOLICITAR MEU ORÇAMENTO
              </a>
            </div>
          </div>
        </section>

        {/* Formulário de qualificação */}
        <section id="formulario" className="bg-ink py-24 text-white md:py-32">
          <div className="mx-auto max-w-3xl px-6">
            <div className="text-center">
              <SectionBadge>Solicitar orçamento</SectionBadge>
              <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
                Vamos cuidar do <Highlight>seu carro?</Highlight>
              </h2>
              <p className="mt-4 leading-relaxed text-white/60">
                Informe os detalhes do serviço e receba um atendimento personalizado da nossa equipe.
              </p>
            </div>
            <FunilariaPinturaForm />
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-ink bg-grid-dark py-24 text-white md:py-32">
          <div className="mx-auto max-w-3xl px-6">
            <div className="text-center">
              <SectionBadge>Dúvidas</SectionBadge>
              <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
                Perguntas <Highlight>frequentes</Highlight>
              </h2>
            </div>
            <FaqAccordion />
          </div>
        </section>

        {/* Seção: Localização e horário */}
        <section className="bg-white py-24 text-ink md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge tone="light">Onde estamos</SectionBadge>
              <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
                Venha nos <span className="text-brand">visitar</span>
              </h2>
            </div>

            <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:items-start">
              <div className="flex flex-col gap-6">
                <div className="rounded-2xl border border-black/5 bg-brand-soft/40 p-6">
                  <div className="flex items-start gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-ink">
                      <MapPin className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-bold uppercase">Endereço</p>
                      <p className="mt-1 text-ink/70">{site.address}</p>
                      <p className="mt-0.5 text-sm text-ink/50">Cabo Frio – RJ</p>
                      <a
                        href={site.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand underline underline-offset-4 hover:text-brand/80"
                      >
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                        Ver no Google Maps
                      </a>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-black/5 bg-brand-soft/40 p-6">
                  <div className="flex items-start gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-ink">
                      <Clock className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-bold uppercase">Horário de atendimento</p>
                      <p className="mt-1 text-ink/70">Segunda a sexta: 08:00 às 17:00</p>
                      <p className="mt-0.5 text-sm text-ink/50">Sábado, domingo e feriados: fechado</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-black/5 bg-brand-soft/40 p-6">
                  <div className="flex items-start gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-ink">
                      <MessageCircle className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-bold uppercase">Fale com a equipe</p>
                      <p className="mt-1 text-ink/70">Atendimento via WhatsApp no horário de funcionamento.</p>
                      <a
                        href={site.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand underline underline-offset-4 hover:text-brand/80"
                      >
                        Chamar no WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-black/5 shadow-lg">
                <iframe
                  src={site.mapsEmbed}
                  width="100%"
                  height="360"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização da High Premium"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Seção final de conversão */}
        <section className="relative isolate overflow-hidden bg-ink py-24 text-white md:py-32">
          <Image
            src="/images/estrutura-boxes.png"
            alt=""
            fill
            sizes="100vw"
            className="-z-20 object-cover opacity-20"
            loading="lazy"
          />
          <div className="absolute inset-0 -z-10 bg-ink/80" aria-hidden="true" />
          <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
            <h2 className="text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
              Não deixe para depois o que pode ser <Highlight>resolvido hoje.</Highlight>
            </h2>
            <p className="mt-5 max-w-xl text-pretty leading-relaxed text-white/70">
              Restaure a aparência do seu veículo com acabamento profissional e conte com uma equipe preparada para
              entregar o resultado que você espera.
            </p>
            <a
              href="#formulario"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 font-semibold text-ink shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5"
            >
              SOLICITAR ORÇAMENTO AGORA
            </a>
          </div>
        </section>
      </main>

      {/* Botão fixo mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        <a
          href="#formulario"
          className="flex w-full items-center justify-center gap-2 bg-brand py-4 text-sm font-bold uppercase tracking-wide text-ink shadow-2xl"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          Solicitar orçamento
        </a>
      </div>

      {/* Footer */}
      <footer className="border-t border-brand/20 bg-ink pb-20 text-white md:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo-highpremium.jpg" alt="High Premium" className="h-16 w-auto rounded-md" />
            <span className="flex flex-col leading-none">
              <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/60">High</span>
              <span className="font-heading text-lg font-extrabold uppercase tracking-tight text-brand">Premium</span>
            </span>
          </div>
          <div className="flex flex-col gap-1 text-sm text-white/60">
            <p className="flex items-center gap-2">
              <MapPin className="size-4 text-brand" aria-hidden="true" />
              {site.address}
            </p>
            <p className="flex items-center gap-2">
              <Clock className="size-4 text-brand" aria-hidden="true" />
              Seg–Sex: 08:00 às 17:00
            </p>
          </div>
        </div>
        <p className="mx-auto max-w-6xl px-6 pb-4 text-xs text-white/40">
          {`© ${new Date().getFullYear()} High Premium Centro Automotivo. Todos os direitos reservados.`}
        </p>
      </footer>
    </>
  )
}
