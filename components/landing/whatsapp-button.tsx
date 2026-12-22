'use client'

import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '@/lib/whatsapp'
import { trackWhatsAppClick } from '@/lib/tracking'
import { cn } from '@/lib/utils'

interface WhatsAppButtonProps {
  message: string
  serviceName?: string
  position?: string
  className?: string
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'link'
  showIcon?: boolean
}

export function WhatsAppButton({
  message,
  serviceName,
  position = 'body',
  className,
  children,
  variant = 'primary',
  showIcon = true,
}: WhatsAppButtonProps) {
  const [url, setUrl] = useState('#')

  useEffect(() => {
    setUrl(getWhatsAppUrl(message))
  }, [message])

  function handleClick() {
    trackWhatsAppClick({
      service_name: serviceName,
      page_path: window.location.pathname,
      button_position: position,
    })
  }

  const variantClasses: Record<string, string> = {
    primary:
      'bg-brand text-ink font-semibold shadow-xl shadow-brand/30 hover:-translate-y-0.5 animate-pulse-button',
    secondary:
      'border border-white/20 bg-white/5 text-white font-semibold backdrop-blur hover:bg-white/10',
    outline:
      'border border-brand/50 text-brand font-semibold hover:bg-brand/10',
    link:
      'text-brand font-bold uppercase tracking-widest text-xs hover:underline px-0 py-0 rounded-none shadow-none',
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 transition-all',
        variantClasses[variant],
        className,
      )}
    >
      {showIcon && <MessageCircle className="size-5 shrink-0" aria-hidden="true" />}
      {children}
    </a>
  )
}
