import { FaqAccordion } from './faq-accordion'
import { Highlight, SectionBadge } from './section-badge'

export function FaqSection() {
  return (
    <section id="faq" className="bg-ink bg-grid-dark py-24 text-white md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <SectionBadge>Dúvidas frequentes</SectionBadge>
          <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
            Perguntas <Highlight>frequentes</Highlight>
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-white/60">
            Tire suas dúvidas antes de nos contatar. Estamos sempre disponíveis pelo WhatsApp.
          </p>
        </div>
        <FaqAccordion />
      </div>
    </section>
  )
}
