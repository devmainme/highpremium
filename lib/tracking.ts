type EventPayload = { event: string; [key: string]: unknown }

function dataLayer(): EventPayload[] {
  if (typeof window === 'undefined') return []
  const w = window as Window & { dataLayer?: EventPayload[] }
  w.dataLayer = w.dataLayer ?? []
  return w.dataLayer
}

export function pushEvent(payload: EventPayload): void {
  dataLayer().push(payload)
}

export function trackPageView(page_path: string): void {
  pushEvent({ event: 'page_view', page_path })
}

export function trackViewService(service_name: string, page_path: string): void {
  pushEvent({ event: 'view_service', service_name, page_path })
}

export function trackWhatsAppClick(params: {
  service_name?: string
  page_path?: string
  button_position?: string
  contact_channel?: string
}): void {
  pushEvent({ event: 'click_whatsapp', contact_channel: 'whatsapp', ...params })
}

export function trackPhoneClick(page_path?: string): void {
  pushEvent({ event: 'click_phone', contact_channel: 'phone', page_path })
}

export function trackLocationClick(): void {
  pushEvent({ event: 'click_location' })
}

export function trackGenerateLead(service_name: string, contact_channel: string): void {
  pushEvent({ event: 'generate_lead', service_name, contact_channel })
}

export function trackTypebotRedirect(service_name: string, page_path: string): void {
  pushEvent({ event: 'typebot_redirect', service_name, page_path })
}
