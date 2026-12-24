import { firstVisit } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'

const dottedRow =
  'md:before:absolute md:before:left-[calc(16.667%+1.25rem)] md:before:right-[calc(16.667%+1.25rem)] md:before:top-5 md:before:h-px md:before:bg-[repeating-linear-gradient(90deg,var(--color-sand-dark)_0px,var(--color-sand-dark)_8px,transparent_8px,transparent_16px)] md:before:content-[""]'

const dottedColumn =
  "[&:not(:last-child)]:before:absolute [&:not(:last-child)]:before:-bottom-10 [&:not(:last-child)]:before:left-5 [&:not(:last-child)]:before:top-10 [&:not(:last-child)]:before:w-px [&:not(:last-child)]:before:bg-[repeating-linear-gradient(180deg,var(--color-sand-dark)_0px,var(--color-sand-dark)_6px,transparent_6px,transparent_12px)] [&:not(:last-child)]:before:content-[''] md:[&:not(:last-child)]:before:hidden"

/**
 * Primeira consulta: 3 passos com números em Fraunces e linha pontilhada
 * conectando os marcadores (vertical no mobile, horizontal a partir de md).
 * AOS aplicado nos itens da lista com atraso de 100 ms entre eles.
 */
export function FirstVisit() {
  return (
    <section
      id="primeira-consulta"
      aria-labelledby="primeira-consulta-title"
      className="relative scroll-mt-24 border-b border-sand/70 bg-sand-50 py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
        <div data-aos="fade-up" className="flex justify-center">
          <SectionHeading
            id="primeira-consulta-title"
            eyebrow={firstVisit.eyebrow}
            title={firstVisit.title}
            description={firstVisit.description}
            align="center"
            descriptionClassName="text-gray-dark"
            className="max-w-3xl"
          />
        </div>

        <ol className={`relative mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-8 ${dottedRow}`}>
          {firstVisit.steps.map((step, index) => (
            <li
              key={step.number}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className={`relative pl-14 text-left md:pl-0 md:text-center ${dottedColumn}`}
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 z-10 grid size-10 place-items-center rounded-full border border-primary/15 bg-white shadow-card md:relative md:left-auto md:top-auto md:mx-auto md:mb-6"
              >
                <span className="size-2.5 rounded-full bg-primary" />
              </span>

              <span
                aria-hidden="true"
                className="block font-display text-[2.6rem] font-medium leading-none tracking-[-0.035em] text-primary md:text-[3.1rem]"
              >
                {step.number}
              </span>
              <h3 className="mt-3 font-display text-[1.5rem] font-medium leading-tight tracking-[-0.02em] text-ink md:mt-4 md:text-[1.6rem]">
                {step.title}
              </h3>
              <p className="mt-3 max-w-[26rem] text-pretty text-[0.9688rem] leading-[1.75] text-gray-dark md:mx-auto md:max-w-[19.5rem]">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
