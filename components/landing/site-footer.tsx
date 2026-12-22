import { Camera, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Logo } from './logo'
import { navLinks, site } from '@/lib/site'

const services = [
  { href: '/revisao-preventiva', label: 'Revisão Preventiva' },
  { href: '/troca-oleo-cambio', label: 'Troca de Óleo de Câmbio' },
  { href: '/retoque-expresso', label: 'Retoque Expresso' },
  { href: '/suspensao-automotiva', label: 'Suspensão Automotiva' },
  { href: '/amassado-expresso', label: 'Amassado Expresso' },
  { href: '/revisao-eletrica', label: 'Revisão Elétrica' },
  { href: '/funilaria-pintura', label: 'Funilaria e Pintura' },
]

const socials = [
  { href: site.instagramUrl, label: 'Instagram', icon: Camera },
  { href: site.whatsappUrl, label: 'WhatsApp', icon: MessageCircle },
  { href: site.mapsUrl, label: 'Google Maps', icon: MapPin },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-brand/20 bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm leading-relaxed text-white/60">
            Oficina mecânica com padrão concessionária, manutenção preventiva e atendimento personalizado. Aqui você
            conhece, você confia.
          </p>
          <ul className="mt-6 flex gap-3">
            {socials.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-brand hover:text-brand"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Navegação do rodapé">
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">Navegação</h2>
          <ul className="mt-5 flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-white/70 transition-colors hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">Serviços</h2>
          <ul className="mt-5 flex flex-col gap-3">
            {services.map((s) => (
              <li key={s.href}>
                <a href={s.href} className="text-white/70 transition-colors hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <p className="flex items-center gap-2">
            <MapPin className="size-4 text-brand" aria-hidden="true" />
            {site.address}
          </p>
          <p className="flex items-center gap-2">
            <Phone className="size-4 text-brand" aria-hidden="true" />
            {site.phone}
          </p>
        </div>
        <p className="mx-auto max-w-6xl px-6 pb-8 text-xs text-white/40">
          {`© ${new Date().getFullYear()} ${site.name}. Todos os direitos reservados.`}
        </p>
      </div>
    </footer>
  )
}
