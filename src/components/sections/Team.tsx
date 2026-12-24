import { Info } from 'lucide-react'
import { teamContent } from '../../data/content'
import { ResponsiveImage } from '../ui/ResponsiveImage'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * Equipe: 3 retratos ilustrativos em 4:5 com pill "Retrato ilustrativo",
 * especialidade, CRO fictício e mini-bio. AOS nos cards (0/100/200 ms).
 */
export function Team() {
  return (
    <section
      id="equipe"
      aria-labelledby="equipe-title"
      className="relative scroll-mt-24 bg-bg py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
        <div data-aos="fade-up" className="flex justify-center">
          <SectionHeading
            id="equipe-title"
            eyebrow={teamContent.eyebrow}
            title={teamContent.title}
            description={teamContent.description}
            align="center"
            className="max-w-3xl"
          />
        </div>

        <ul className="mt-12 grid list-none gap-10 sm:grid-cols-3 sm:gap-5 md:gap-6 lg:mt-14 lg:gap-8">
          {teamContent.members.map((member, index) => (
            <li key={member.name}>
              <article data-aos="fade-up" data-aos-delay={index * 100} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-sand shadow-card">
                  <ResponsiveImage
                    image={member.image}
                    sizes="(min-width: 1280px) 380px, (min-width: 768px) 29vw, (min-width: 640px) 31vw, 92vw"
                    className="motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out-soft motion-safe:group-hover:scale-[1.035]"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-white/60 bg-white/92 px-3 py-1.5 text-[0.625rem] font-bold uppercase leading-none tracking-[0.14em] text-primary shadow-[0_12px_24px_-18px_rgba(17,24,39,0.6)] backdrop-blur-md sm:left-3.5 sm:top-3.5">
                    Retrato ilustrativo
                  </span>
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="font-display text-[1.4rem] font-medium leading-tight tracking-[-0.02em] text-ink">
                      {member.name}
                    </h3>
                    <span className="rounded-full bg-primary-soft px-2.5 py-1 text-[0.6875rem] font-bold leading-none tracking-[0.04em] text-primary">
                      {member.specialty}
                    </span>
                  </div>
                  <p className="mt-2 text-[0.6875rem] font-bold uppercase leading-relaxed tracking-[0.14em] text-gray">
                    {member.cro}
                  </p>
                  <p className="mt-3 text-[0.9375rem] leading-[1.72] text-gray">{member.bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-10 flex max-w-2xl items-start justify-center gap-2 text-center text-xs leading-relaxed text-gray">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{teamContent.note}</span>
        </p>
      </div>
    </section>
  )
}
