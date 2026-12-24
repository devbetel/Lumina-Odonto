import { Info, Quote } from 'lucide-react'
import { testimonialsContent } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { StarRating } from '../ui/StarRating'

/**
 * Depoimentos: 3 cartões com 5 estrelas, avatar de iniciais e nota visível de
 * que são ilustrativos. AOS nos cards (0/100/200 ms) e no cabeçalho.
 */
export function Testimonials() {
  return (
    <section
      id="depoimentos"
      aria-labelledby="depoimentos-title"
      className="relative scroll-mt-24 border-y border-sand bg-white py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
        <div data-aos="fade-up" className="flex flex-col items-center">
          <SectionHeading
            id="depoimentos-title"
            eyebrow={testimonialsContent.eyebrow}
            title={testimonialsContent.title}
            description={testimonialsContent.description}
            align="center"
            className="max-w-3xl"
          />
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-sand bg-bg px-4 py-2 text-xs font-bold uppercase leading-none tracking-[0.14em] text-primary">
            <Info className="size-3.5" strokeWidth={2} aria-hidden="true" />
            Depoimentos ilustrativos
          </p>
        </div>

        <ul className="mt-12 grid list-none gap-5 md:grid-cols-3 lg:gap-6">
          {testimonialsContent.items.map((testimonial, index) => (
            <li key={testimonial.name} className="h-full">
              <article
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="relative flex h-full flex-col rounded-[24px] border border-sand bg-bg p-6 shadow-card sm:p-7"
              >
                <Quote
                  className="absolute right-6 top-6 size-8 rotate-180 text-primary/10"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />

                <StarRating rating={testimonial.rating} />

                <blockquote className="mt-5 flex-1 text-pretty text-[0.9688rem] leading-[1.78] text-ink-soft">
                  “{testimonial.quote}”
                </blockquote>

                <footer className="mt-6 flex items-center gap-3 border-t border-sand pt-5">
                  <span
                    aria-hidden="true"
                    className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-[0.8125rem] font-bold tracking-[0.04em] text-mint"
                  >
                    {testimonial.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold leading-snug text-ink">{testimonial.name}</p>
                    <p className="mt-0.5 text-xs font-medium leading-snug text-gray">
                      {testimonial.context}
                    </p>
                  </div>
                </footer>
              </article>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-gray">
          {testimonialsContent.note}
        </p>
      </div>
    </section>
  )
}
