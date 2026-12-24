import { trustPoints } from '../../data/content'

/** Faixa de confiança logo abaixo do hero: 4 micro-diferenciais, sem números. */
export function TrustBar() {
  return (
    <section aria-label="Diferenciais do atendimento" className="border-y border-sand bg-white/70">
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
        <ul className="grid gap-5 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-sand lg:py-0">
          {trustPoints.map((point, index) => {
            const Icon = point.icon
            return (
              <li
                key={point.label}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="flex items-center gap-3.5 lg:px-6 lg:py-7 lg:first:pl-0 lg:last:pr-0"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mint/45 text-primary">
                  <Icon className="size-[1.15rem]" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="text-[0.9375rem] font-semibold leading-snug text-ink-soft">
                  {point.label}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
