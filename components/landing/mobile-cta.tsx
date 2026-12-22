'use client'

import { useEffect, useState } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import { getWhatsAppUrl } from '@/lib/whatsapp'
import { trackWhatsAppClick, trackPhoneClick } from '@/lib/tracking'
import { site, serviceMessages } from '@/lib/site'

export function MobileCta() {
  const [waUrl, setWaUrl] = useState('#')

  useEffect(() => {
    setWaUrl(getWhatsAppUrl(serviceMessages.default))
  }, [])

  function handleWaClick() {
    trackWhatsAppClick({ button_position: 'mobile_cta_bar', page_path: window.location.pathname })
  }

  function handlePhoneClick() {
    trackPhoneClick(window.location.pathname)
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden">
      <div className="flex border-t border-white/10 bg-ink/95 backdrop-blur">
        <a
          href={`tel:${site.phone.replace(/\D/g, '')}`}
          onClick={handlePhoneClick}
          className="flex flex-1 flex-col items-center gap-1 py-3 text-white/80 transition-colors hover:text-white active:bg-white/5"
          aria-label={`Ligar para ${site.phone}`}
        >
          <Phone className="size-5" aria-hidden="true" />
          <span className="text-[11px] font-semibold">Ligar agora</span>
        </a>
        <div className="w-px bg-white/10" aria-hidden="true" />
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleWaClick}
          className="flex flex-1 flex-col items-center gap-1 bg-brand py-3 text-ink transition-opacity hover:opacity-90 active:opacity-80"
          aria-label="Solicitar orçamento pelo WhatsApp"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
          <span className="text-[11px] font-bold">Solicitar orçamento</span>
        </a>
      </div>
    </div>
  )
}
