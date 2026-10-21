'use client'

import { useEffect, useState } from 'react'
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

export function PromoCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null)

  useEffect(() => {
    setTimeLeft(getTimeLeft())
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  if (!timeLeft) return <div className="h-[92px]" aria-hidden="true" />

  const units = [
    ['Dias', timeLeft.days],
    ['Horas', timeLeft.hours],
    ['Min', timeLeft.minutes],
    ['Seg', timeLeft.seconds],
  ] as const

  return (
    <div className="flex gap-2 md:gap-3" role="timer" aria-label="Tempo restante da promoção">
      {units.map(([unit, value]) => (
        <div
          key={unit}
          className="flex w-16 flex-col items-center rounded-2xl bg-ink px-2 py-3 text-white md:w-20"
        >
          <span className="font-heading text-2xl font-extrabold tabular-nums text-brand md:text-3xl">
            {String(value).padStart(2, '0')}
          </span>
          <span className="text-[10px] uppercase tracking-widest text-white/60">{unit}</span>
        </div>
      ))}
    </div>
  )
}
