'use client'

import { useEffect } from 'react'
import { site } from '@/lib/site'

export function CrmQueryTracker() {
  useEffect(() => {
    if (!window.location.search) return
    document.querySelectorAll<HTMLAnchorElement>(`a[href^="${site.whatsappUrl}"]`).forEach((a) => {
      if (!a.href.includes('utm_') && !a.href.includes('gclid=')) {
        a.href += window.location.search
      }
    })
  }, [])

  return null
}
