import { cn } from '@/lib/utils'

export function SectionBadge({
  children,
  tone = 'dark',
  className,
}: {
  children: React.ReactNode
  tone?: 'dark' | 'light'
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand',
        tone === 'dark' ? 'border-white/15 bg-white/5' : 'border-brand/30 bg-brand-soft',
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
      {children}
    </span>
  )
}

export function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="text-brand">{children}</span>
}
