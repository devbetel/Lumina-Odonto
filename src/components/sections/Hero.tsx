import { ArrowDown, ArrowUpRight, CalendarCheck } from 'lucide-react'
import { heroContent } from '../../data/content'
import { buttonStyles } from '../../utils/buttonStyles'
import { AuroraMount } from '../reactbits/AuroraMount'
import { BlurText } from '../reactbits/BlurText'
import { ResponsiveImage } from '../ui/ResponsiveImage'

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-bg"
    >
      {/* Fallback em gradiente suave: sempre visível, inclusive no mobile e com reduced motion */}
      <div
        aria-hidden="true"
        className="hero-backdrop pointer-events-none absolute inset-0 -z-20"
      />
      <AuroraMount
        variant="hero"
        className="absolute inset-x-0 top-0 -z-10 h-[640px] w-full md:h-[780px]"
      />

      {/* Linhas finas decorativas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 hidden h-full w-px -translate-x-[calc(50vw-40px)] bg-sand/70 xl:block"
      />

      <div className="mx-auto w-full max-w-[1200px] px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-16 lg:pb-28 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6 xl:gap-8">
          <div className="lg:col-span-7">
            <p
              data-aos="fade-up"
              className="flex items-start gap-2.5 text-[0.6875rem] font-bold uppercase leading-[1.6] tracking-[0.18em] text-primary md:items-center md:text-xs"
            >
              <span
                aria-hidden="true"
                className="mt-[0.45rem] inline-block size-1.5 shrink-0 rounded-full bg-mint-strong md:mt-0"
              />
              <span className="text-pretty">{heroContent.eyebrow}</span>
            </p>

            <h1
              id="hero-title"
              className="mt-5 text-balance font-display text-[clamp(2.4rem,6.4vw,4.75rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink"
            >
              <BlurText text={heroContent.title} highlightFrom={3} highlightTo={4} />
            </h1>

            <p
              data-aos="fade-up"
              data-aos-delay="100"
              className="mt-6 max-w-[34rem] text-pretty text-base leading-[1.7] text-ink-soft sm:text-[1.0625rem] md:text-lg"
            >
              {heroContent.subtitle}
            </p>

            <div
              data-aos="fade-up"
              data-aos-delay="200"
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href={heroContent.primaryCta.href}
                className={buttonStyles({ size: 'lg', className: 'w-full sm:w-auto' })}
              >
                {heroContent.primaryCta.label}
                <ArrowUpRight
                  className="size-[1.15rem] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/btn:translate-x-0.5 motion-safe:group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={heroContent.secondaryCta.href}
                className={buttonStyles({
                  variant: 'secondary',
                  size: 'lg',
                  className: 'w-full sm:w-auto',
                })}
              >
                {heroContent.secondaryCta.label}
                <ArrowDown
                  className="size-[1.05rem] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/btn:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <ul
              data-aos="fade-up"
              data-aos-delay="300"
              aria-label="Diferenciais do atendimento"
              className="mt-9 flex flex-wrap gap-x-6 gap-y-3.5"
            >
              {heroContent.badges.map((badge) => {
                const Icon = badge.icon
                return (
                  <li
                    key={badge.label}
                    className="flex items-center gap-2.5 text-[0.8125rem] font-semibold leading-snug text-ink-soft"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-mint/55 text-primary">
                      <Icon className="size-4" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span>{badge.label}</span>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
              {/* blocos decorativos em menta e linha fina */}
              <div
                aria-hidden="true"
                className="absolute -right-2 -top-4 bottom-8 left-10 rounded-[32px] bg-mint/65 md:-right-4 md:left-14"
              />
              <div
                aria-hidden="true"
                className="absolute -left-5 bottom-14 size-24 rounded-full border border-primary/15 md:-left-7"
              />
              <div
                aria-hidden="true"
                className="absolute -right-5 top-8 hidden size-16 rounded-full border border-primary/15 md:block"
              />

              <figure className="relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-sand shadow-soft">
                  <ResponsiveImage
                    image={heroContent.image}
                    sizes="(min-width: 1024px) 460px, (min-width: 640px) 60vw, 92vw"
                    priority
                  />

                  <figcaption className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/60 bg-white/92 p-4 shadow-[0_18px_40px_-22px_rgba(17,24,39,0.45)] backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-[254px]">
                    <div className="flex items-start gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mint text-primary">
                        <CalendarCheck className="size-5" strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-[1.2rem] font-medium leading-tight tracking-[-0.01em] text-ink">
                          {heroContent.imageCaption.title}
                        </p>
                        <p className="mt-1 text-[0.8125rem] font-medium leading-snug text-gray">
                          {heroContent.imageCaption.text}
                        </p>
                      </div>
                    </div>
                  </figcaption>
                </div>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
