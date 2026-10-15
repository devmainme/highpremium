import { Cog } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Logo({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  return (
    <a href="#inicio" className={cn('flex items-center gap-2', className)} aria-label="Oficina Motriz - início">
      <span className="flex size-9 items-center justify-center rounded-full bg-ink text-brand">
        <Cog className="size-5" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'text-[9px] font-semibold uppercase tracking-[0.25em]',
            tone === 'dark' ? 'text-ink/60' : 'text-white/60',
          )}
        >
          Oficina
        </span>
        <span className="font-heading text-lg font-extrabold uppercase tracking-tight text-brand">Motriz</span>
      </span>
    </a>
  )
}
