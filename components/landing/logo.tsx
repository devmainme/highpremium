import Image from 'next/image'
import { cn } from '@/lib/utils'

export function Logo({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  return (
    <a href="/" className={cn('flex items-center gap-2', className)} aria-label="High Premium - início">
      <Image
        src="/logo-highpremium.jpg"
        alt="High Premium Centro Automotivo"
        width={44}
        height={44}
        className="rounded-md object-contain"
        priority
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'text-[9px] font-semibold uppercase tracking-[0.25em]',
            tone === 'dark' ? 'text-ink/60' : 'text-white/60',
          )}
        >
          High
        </span>
        <span className="font-heading text-lg font-extrabold uppercase tracking-tight text-brand">Premium</span>
      </span>
    </a>
  )
}
