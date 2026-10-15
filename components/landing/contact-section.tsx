import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import { Highlight, SectionBadge } from './section-badge'
import { site } from '@/lib/site'

const hours = [
  { day: 'Segunda a sexta', time: '08:00 às 18:00' },
  { day: 'Sábado', time: '08:00 às 12:00' },
  { day: 'Domingo', time: 'Fechado' },
]

export function ContactSection() {
  return (
    <section id="contato" className="rounded-t-[2.5rem] bg-ink bg-grid-dark pb-24 pt-24 text-white md:pt-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <SectionBadge>Vamos conversar</SectionBadge>
          <h2 className="mt-5 text-balance text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl">
            Seu carro merece uma oficina em que você <Highlight>confia</Highlight>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-white/60">
            Atendemos poucos carros por dia justamente para dar atenção total a cada um. Garanta o seu horário agora
            pelo WhatsApp.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white shadow-xl shadow-brand/30 transition-transform hover:-translate-y-0.5 animate-pulse-button"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Agendar pelo WhatsApp
            </a>
            <a
              href={`tel:${site.phone.replace(/\D/g, '')}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Phone className="size-5" aria-hidden="true" />
              {site.phone}
            </a>
          </div>
        </div>

        <div className="mt-16 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/40">
            <iframe
              title="Mapa com a localização da oficina"
              src={site.mapsEmbed}
              className="h-64 w-full grayscale-[30%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="p-8">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-brand text-white">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-2xl font-bold uppercase">Onde estamos</h3>
              <address className="mt-3 max-w-sm not-italic leading-relaxed text-white/70">{site.address}</address>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand hover:underline"
              >
                <Navigation className="size-4" aria-hidden="true" />
                Traçar rota no Google Maps
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-brand text-white">
              <Clock className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-2xl font-bold uppercase">Horário de atendimento</h3>
            <dl className="mt-6 divide-y divide-white/10">
              {hours.map((h) => (
                <div key={h.day} className="flex items-center justify-between py-4">
                  <dt className="text-white/70">{h.day}</dt>
                  <dd className="font-semibold">{h.time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 rounded-2xl border border-brand/30 bg-brand/10 p-4 text-sm leading-relaxed text-white/75">
              Recomendamos agendar antes de vir. Assim reservamos o box e o técnico para o seu veículo, sem espera
              desnecessária.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
