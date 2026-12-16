'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { site } from '@/lib/site'

const faqs: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'Quanto custa uma revisão preventiva?',
    answer:
      'O orçamento depende do modelo, ano e das necessidades do veículo. Nossa equipe poderá orientar você de forma personalizada.',
  },
  {
    question: 'Preciso agendar o atendimento?',
    answer:
      'Recomendamos entrar em contato com nossa equipe para consultar a disponibilidade e organizar seu atendimento.',
  },
  {
    question: 'A revisão inclui troca de peças?',
    answer:
      'Os serviços e componentes necessários dependem da avaliação do veículo e das condições apresentadas no orçamento.',
  },
  {
    question: 'Quais são as formas de pagamento?',
    answer: 'Aceitamos diversas formas de pagamento. Entre em contato para saber as condições disponíveis.',
  },
  {
    question: 'Onde fica a High Premium?',
    answer: (
      <>
        {site.address}.{' '}
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand underline underline-offset-2 hover:text-brand/80"
        >
          Ver no mapa
        </a>
        .
      </>
    ),
  },
]

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <ul className="mt-10 grid gap-3">
      {faqs.map((faq, i) => (
        <li key={i} className="rounded-2xl border border-white/10 bg-white/[0.03]">
          <button
            type="button"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-white"
          >
            <span>{faq.question}</span>
            <ChevronDown
              className={cn('size-5 shrink-0 text-brand transition-transform duration-200', open === i && 'rotate-180')}
              aria-hidden="true"
            />
          </button>
          <div
            className={cn(
              'grid transition-all duration-200 ease-in-out',
              open === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
            )}
          >
            <div className="overflow-hidden">
              <p className="px-6 pb-5 leading-relaxed text-white/60">{faq.answer}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
