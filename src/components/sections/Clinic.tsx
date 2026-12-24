import { Quote } from 'lucide-react'
import { clinicContent } from '../../data/content'
import { ResponsiveImage } from '../ui/ResponsiveImage'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * A Clínica: texto editorial à esquerda e imagem com citação sobreposta à
 * direita. O AOS anima apenas blocos (cabeçalho, parágrafos, diferenciais,
 * imagem e citação), nunca elementos dentro de outro com transform.
 */
export function Clinic() {
  return (
    <section
      id="clinica"
      aria-labelledby="clinica-title"
      className="relative scroll-mt-24 border-y border-sand bg-white py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="lg:col-span-6">
            <div data-aos="fade-up">
              <SectionHeading
                id="clinica-title"
                eyebrow={clinicContent.eyebrow}
                title={clinicContent.title}
              />
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="mt-6 space-y-4 text-pretty text-[0.9688rem] leading-[1.8] text-ink-soft md:text-base"
            >
              {clinicContent.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>

            <ul
              data-aos="fade-up"
              data-aos-delay="200"
              className="mt-8 divide-y divide-sand border-y border-sand"
            >
              {clinicContent.bullets.map((bullet) => {
                const Icon = bullet.icon
                return (
                  <li key={bullet.title} className="flex items-start gap-4 py-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary">
                      <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-sans text-[0.9375rem] font-bold leading-snug tracking-[-0.005em] text-ink">
                        {bullet.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-gray">{bullet.text}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="relative isolate lg:col-span-6">
            <div data-aos="fade-up" data-aos-delay="100" className="relative">
              <div
                aria-hidden="true"
                className="absolute -right-3 -top-4 -z-10 h-full w-full rounded-[32px] bg-mint/45 md:-right-5 md:-top-5"
              />
              <figure className="relative aspect-[5/4] overflow-hidden rounded-[28px] bg-sand shadow-soft">
                <ResponsiveImage
                  image={clinicContent.image}
                  sizes="(min-width: 1280px) 560px, (min-width: 1024px) 46vw, (min-width: 768px) 84vw, 92vw"
                />
                <figcaption className="absolute left-4 right-4 top-4 flex items-center gap-2.5 rounded-full border border-white/60 bg-white/92 px-4 py-2.5 text-xs font-semibold leading-snug text-ink-soft shadow-[0_18px_40px_-24px_rgba(17,24,39,0.5)] backdrop-blur-md sm:right-auto sm:max-w-[78%]">
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 rounded-full bg-mint-strong"
                  />
                  <span>{clinicContent.imageCaption}</span>
                </figcaption>
              </figure>
            </div>

            <figure
              data-aos="fade-up"
              data-aos-delay="200"
              className="relative z-10 mx-4 -mt-10 rounded-[24px] border border-sand bg-white p-6 shadow-soft sm:mx-8 sm:p-7"
            >
              <Quote
                className="size-7 rotate-180 text-primary/25"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <blockquote className="mt-3 text-pretty font-display text-[1.3rem] font-medium italic leading-[1.32] tracking-[-0.015em] text-ink sm:text-[1.4rem]">
                {clinicContent.quote}
              </blockquote>
              <figcaption className="mt-4 flex flex-col gap-0.5">
                <span className="text-sm font-bold text-ink">{clinicContent.quoteAuthor}</span>
                <span className="text-xs font-medium leading-relaxed text-gray">
                  {clinicContent.quoteRole}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
