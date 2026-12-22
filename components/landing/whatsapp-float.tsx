'use client'

import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '@/lib/whatsapp'
import { trackWhatsAppClick } from '@/lib/tracking'
import { serviceMessages } from '@/lib/site'

export function WhatsappFloat() {
  const [url, setUrl] = useState('#')

  useEffect(() => {
    setUrl(getWhatsAppUrl(serviceMessages.default))
  }, [])

  function handleClick() {
    trackWhatsAppClick({ button_position: 'float', page_path: window.location.pathname })
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label="Solicitar orçamento pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 hidden animate-pulse-button items-center gap-2 rounded-full bg-brand p-4 font-semibold text-ink shadow-2xl shadow-brand/40 transition-transform hover:-translate-y-0.5 md:bottom-6 md:inline-flex md:px-6 md:py-3.5"
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      <span className="hidden md:inline">Solicitar orçamento</span>
    </a>
  )
}
