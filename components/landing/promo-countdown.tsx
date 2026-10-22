'use client'

import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { site } from '@/lib/site'

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number }

function getTimeLeft(): TimeLeft {
  const diff = Math.max(0, new Date(site.promoEndsAt).getTime() - Date.now())
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  }
}

function useTimeLeft() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null)

  useEffect(() => {
    setTimeLeft(getTimeLeft())
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  return timeLeft
}

function Digit({ value }: { value: number }) {
  return (
    <span className="inline-block animate-in fade-in zoom-in-75 slide-in-from-bottom-3 duration-300">
      {String(value).padStart(2, '0')}
    </span>
  )
}

export function PromoCountdown() {
  const timeLeft = useTimeLeft()

  if (!timeLeft) return <div className="h-[92px]" aria-hidden="true" />

  const units = [
    ['Dias', timeLeft.days],
    ['Horas', timeLeft.hours],
    ['Min', timeLeft.minutes],
    ['Seg', timeLeft.seconds],
  ] as const

  return (
    <div className="grid w-full max-w-md grid-cols-4 gap-2 md:gap-3" role="timer" aria-label="Tempo restante da promoção">
      {units.map(([unit, value]) => (
        <div
          key={unit}
          className="relative flex min-w-0 flex-col items-center overflow-hidden rounded-2xl bg-ink px-1 py-3 text-white shadow-lg shadow-brand/20 md:px-2"
        >
          <span className="absolute inset-x-0 top-0 h-1/2 bg-white/5" aria-hidden="true" />
          <span className="relative font-heading text-xl font-extrabold tabular-nums text-brand sm:text-2xl md:text-3xl">
            <Digit key={value} value={value} />
          </span>
          <span className="relative text-[9px] uppercase tracking-widest text-white/60 sm:text-[10px]">{unit}</span>
        </div>
      ))}
    </div>
  )
}

export function PromoStickyBar() {
  const timeLeft = useTimeLeft()

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-ink bg-brand text-ink shadow-[0_-10px_30px_rgba(0,0,0,0.25)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <p className="min-w-0 text-xs font-extrabold uppercase leading-tight tracking-wide md:text-sm">
          Black Friday <span className="hidden sm:inline">termina em</span>
          <span className="block text-[10px] font-semibold normal-case tracking-normal text-ink/70 sm:hidden">
            Corra, as vagas acabam
          </span>
        </p>

        {timeLeft && (
          <div
            role="timer"
            aria-label="Tempo restante da promoção"
            className="flex shrink-0 items-center gap-1 whitespace-nowrap font-heading text-sm font-extrabold tabular-nums sm:gap-1.5 sm:text-lg md:text-2xl"
          >
            {timeLeft.days > 0 && (
              <>
                <span>
                  <Digit key={timeLeft.days} value={timeLeft.days} />d
                </span>
                <span aria-hidden="true">:</span>
              </>
            )}
            <span>
              <Digit key={timeLeft.hours} value={timeLeft.hours} />h
            </span>
            <span aria-hidden="true">:</span>
            <span>
              <Digit key={timeLeft.minutes} value={timeLeft.minutes} />m
            </span>
            <span aria-hidden="true">:</span>
            <span className="text-white">
              <Digit key={timeLeft.seconds} value={timeLeft.seconds} />s
            </span>
          </div>
        )}

        <a
          href={site.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 animate-pulse-button"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Agendar agora</span>
          <span className="sm:hidden">Agendar</span>
        </a>
      </div>
    </div>
  )
}
