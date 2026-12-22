import { site, serviceMessages } from './site'

const SESSION_KEY = 'hp_wa'

/** Returns the WhatsApp number assigned to this session (persists across page views). */
export function getWhatsAppNumber(): string {
  if (typeof window === 'undefined') return site.whatsappNumbers[0]
  const stored = sessionStorage.getItem(SESSION_KEY)
  if (stored && (site.whatsappNumbers as readonly string[]).includes(stored)) return stored
  const idx = Math.random() < 0.5 ? 0 : 1
  const selected = site.whatsappNumbers[idx]
  sessionStorage.setItem(SESSION_KEY, selected)
  return selected
}

/** Builds a wa.me URL with the session-assigned number and a URL-encoded message. */
export function getWhatsAppUrl(message: string): string {
  const number = getWhatsAppNumber()
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

/** Returns a pre-built service message by service slug, falling back to the generic message. */
export function getServiceMessage(slug: string): string {
  return serviceMessages[slug] ?? serviceMessages.default
}

/** Builds a wa.me URL for a given service slug. */
export function getServiceWhatsAppUrl(slug: string): string {
  return getWhatsAppUrl(getServiceMessage(slug))
}
