const items = [
  'Funilaria',
  'Pintura',
  'Câmbio automático',
  'Embreagem e câmbio',
  'Referência em seguros',
  'Mecânica geral',
  'Revisão preventiva',
  'Injeção eletrônica',
  'Suspensão e direção',
  'Ar condicionado',
  'Freios',
  'Troca de óleo e filtros',
]

export function ServicesMarquee() {
  return (
    <div className="overflow-hidden bg-brand py-4 text-white" aria-label="Serviços oferecidos">
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {items.map((item) => (
              <li key={item} className="flex items-center gap-8 pr-8 text-xs font-bold uppercase tracking-[0.2em]">
                {item}
                <span className="size-1.5 rounded-full bg-white/70" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
