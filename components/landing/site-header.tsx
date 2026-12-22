'use client'

import { useState } from 'react'
import { Menu, MessageCircle, X } from 'lucide-react'
import { Logo } from './logo'
import { navLinks, site } from '@/lib/site'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <div className="mx-auto max-w-6xl rounded-3xl border border-black/5 bg-white/95 shadow-lg shadow-black/10 backdrop-blur md:rounded-full">
        <div className="flex items-center justify-between gap-4 py-2.5 pl-5 pr-2.5">
          <Logo />
          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-full px-3.5 py-2 text-sm font-medium text-ink/70 transition-colors hover:bg-brand-soft hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-ink shadow-lg shadow-brand/30 transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Solicitar orçamento</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex size-10 items-center justify-center rounded-full text-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Navegação mobile" className="border-t border-black/5 px-3 pb-3 lg:hidden">
            <ul className="flex flex-col pt-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink/80 hover:bg-brand-soft"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 border-t border-black/5 pt-2">
                <a
                  href={`tel:${site.phone.replace(/\D/g, '')}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink/80 hover:bg-brand-soft"
                >
                  📞 {site.phone}
                </a>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}
