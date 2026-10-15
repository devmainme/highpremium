import { MessageCircle } from 'lucide-react'
import { site } from '@/lib/site'

export function WhatsappFloat() {
  return (
    <a
      href={site.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar no WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-brand p-4 font-semibold text-white shadow-2xl shadow-brand/40 transition-transform hover:-translate-y-0.5 animate-pulse-button md:px-6 md:py-3.5"
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      <span className="hidden md:inline">Agendar no WhatsApp</span>
    </a>
  )
}
