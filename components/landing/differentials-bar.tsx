import { Stethoscope, UserCheck, Sparkles, ShieldCheck } from 'lucide-react'

const items = [
  { icon: UserCheck, label: 'Atendimento especializado' },
  { icon: Stethoscope, label: 'Diagnóstico automotivo' },
  { icon: Sparkles, label: 'Qualidade no acabamento' },
  { icon: ShieldCheck, label: 'Segurança e transparência' },
]

export function DifferentialsBar() {
  return (
    <div className="bg-ink-soft py-6">
      <ul className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-5 px-6">
        {items.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-3 text-sm font-semibold text-white/80">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-brand/30 bg-brand/10 text-brand">
              <Icon className="size-4" aria-hidden="true" />
            </span>
            {label}
          </li>
        ))}
      </ul>
    </div>
  )
}
