'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { site } from '@/lib/site'

const faqs: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'Como faço para solicitar um orçamento?',
    answer:
      'É simples: clique em qualquer botão de WhatsApp no site e informe o serviço desejado e os dados do veículo. Nossa equipe responde rapidamente e orienta sobre os próximos passos.',
  },
  {
    question: 'Preciso agendar previamente?',
    answer:
      'Recomendamos agendar antes de vir. Assim reservamos o box e o técnico para o seu veículo, garantindo um atendimento sem espera e com atenção total ao seu carro.',
  },
  {
    question: 'Posso enviar uma foto do amassado pelo WhatsApp?',
    answer:
      'Sim! Para serviços de amassado expresso e retoque, você pode enviar fotos pelo WhatsApp para uma avaliação prévia. Nossa equipe analisará o estado do veículo e orientará sobre o serviço mais adequado.',
  },
  {
    question: 'Vocês realizam troca de óleo de câmbio automático?',
    answer:
      'Sim. Realizamos troca de óleo para câmbios automáticos, manuais e CVT, utilizando fluidos especificados pelo fabricante para cada tipo de transmissão.',
  },
  {
    question: 'Como saber se meu carro precisa de uma revisão?',
    answer:
      'Recomendamos revisões a cada 10.000 km ou anualmente, o que ocorrer primeiro. Outros sinais: barulhos novos, aumento no consumo de combustível, luz acesa no painel ou sensação de que algo está diferente na dirigibilidade.',
  },
  {
    question: 'Quais são os sinais de problemas na suspensão?',
    answer:
      'Sinais comuns incluem: barulho ao passar por buracos ou lombadas, carro puxando para um lado, volante fora de centro, desgaste irregular dos pneus e sensação de instabilidade em curvas.',
  },
  {
    question: 'Vocês realizam diagnóstico elétrico?',
    answer:
      'Sim. Realizamos diagnóstico eletrônico para identificar falhas no sistema elétrico, como luz acesa no painel, dificuldade na partida e problemas em sensores e módulos.',
  },
  {
    question: 'Onde fica a High Premium?',
    answer: (
      <>
        Estamos localizados na {site.address}.{' '}
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand underline underline-offset-2 hover:text-brand/80"
        >
          Ver no Google Maps
        </a>
        . Atendemos Cabo Frio, Búzios e região.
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
