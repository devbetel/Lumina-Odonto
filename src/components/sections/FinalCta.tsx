import { ArrowUpRight, CalendarCheck } from 'lucide-react'
import { finalCtaContent } from '../../data/content'
import { buttonStyles } from '../../utils/buttonStyles'
import { AuroraMount } from '../reactbits/AuroraMount'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * CTA final em verde-petróleo com a segunda (e última) instância da Aurora do
 * React Bits, carregada de forma preguiçosa apenas no desktop e sem reduced
 * motion. O gradiente CSS de fallback fica sempre visível por baixo.
 */
export function FinalCta() {
  return (
    <section
      aria-labelledby="cta-title"
      className="relative isolate overflow-hidden bg-primary py-20 text-white md:py-28 lg:py-32"
    >
      <div aria-hidden="true" className="cta-backdrop pointer-events-none absolute inset-0 -z-20" />
      <AuroraMount variant="cta" className="inset-0 -z-10 h-full w-full" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-1/2 -z-10 size-80 -translate-y-1/2 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 -z-10 size-64 rounded-full border border-mint/20"
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-10">
        <div data-aos="fade-up" className="flex flex-col items-center">
          <SectionHeading
            id="cta-title"
            eyebrow={finalCtaContent.eyebrow}
            title={
              <>
                Um sorriso cuidado começa com uma{' '}
                <em className="font-medium italic text-mint">boa conversa.</em>
              </>
            }
            description={finalCtaContent.description}
            align="center"
            tone="dark"
            className="max-w-3xl"
          />

          <a
            href={finalCtaContent.cta.href}
            className={buttonStyles({
              variant: 'mint',
              size: 'lg',
              className: 'mt-9 w-full sm:w-auto',
            })}
          >
            {finalCtaContent.cta.label}
            <ArrowUpRight
              className="size-[1.15rem] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/btn:translate-x-0.5 motion-safe:group-hover/btn:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-mint/90">
            <CalendarCheck className="size-4" strokeWidth={1.9} aria-hidden="true" />
            {finalCtaContent.note}
          </p>
        </div>
      </div>
    </section>
  )
}
