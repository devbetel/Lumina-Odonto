import { useState, type MouseEvent, type PointerEvent } from 'react'
import { ArrowRight, ArrowUpRight, Check, Stethoscope } from 'lucide-react'
import { treatments, treatmentsIntro, type Treatment } from '../../data/content'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { buttonStyles } from '../../utils/buttonStyles'
import { AnimatedContent } from '../reactbits/AnimatedContent'
import { Modal } from '../ui/Modal'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * Tratamentos: grade de 6 cards com AnimatedContent (React Bits) em stagger de
 * 70 ms. O AOS fica apenas no cabeçalho da seção — nunca no mesmo elemento
 * que o AnimatedContent. Cada card abre um modal com detalhes e o que inclui.
 */
export function Treatments() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const reduceMotion = usePrefersReducedMotion()
  const active = treatments.find((treatment) => treatment.id === activeId) ?? null

  const handleSpotlight = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  const handleClose = () => setActiveId(null)

  /**
   * Fecha o modal e leva o foco/rolagem até o formulário de contato.
   * Evita o salto nativo enquanto o diálogo ainda está montado.
   */
  const handleSchedule = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    setActiveId(null)
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const target = document.getElementById('contato')
        if (!target) return
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
        window.history.replaceState(null, '', '#contato')
      })
    })
  }

  return (
    <section
      id="tratamentos"
      aria-labelledby="tratamentos-title"
      className="relative scroll-mt-24 bg-bg py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
        <div
          data-aos="fade-up"
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <SectionHeading
            id="tratamentos-title"
            eyebrow={treatmentsIntro.eyebrow}
            title={treatmentsIntro.title}
            description={treatmentsIntro.description}
            className="max-w-2xl"
          />
          <p className="hidden shrink-0 items-center gap-2 rounded-full border border-sand bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-primary lg:inline-flex">
            <Stethoscope className="size-4" strokeWidth={1.8} aria-hidden="true" />
            Planos sob medida
          </p>
        </div>

        <ul className="mt-12 grid list-none gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {treatments.map((treatment, index) => (
            <li key={treatment.id} className="h-full">
              <AnimatedContent delay={index * 70} className="h-full">
                <TreatmentCard
                  treatment={treatment}
                  index={index}
                  onOpen={() => setActiveId(treatment.id)}
                  onSpotlight={handleSpotlight}
                />
              </AnimatedContent>
            </li>
          ))}
        </ul>
      </div>

      <Modal
        open={active !== null}
        onClose={handleClose}
        title={active?.title ?? ''}
        eyebrow="Tratamento"
        size="lg"
        footer={
          <>
            <button
              type="button"
              onClick={handleClose}
              className={buttonStyles({
                variant: 'secondary',
                className: 'w-full sm:w-auto',
              })}
            >
              Voltar aos tratamentos
            </button>
            <a
              href="#contato"
              onClick={handleSchedule}
              className={buttonStyles({ className: 'w-full sm:w-auto' })}
            >
              Agendar avaliação
              <ArrowUpRight className="size-[1.1rem]" aria-hidden="true" />
            </a>
          </>
        }
      >
        {active ? (
          <div>
            {active.detail.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="mt-4 first:mt-0">
                {paragraph}
              </p>
            ))}

            <div className="mt-6 rounded-[20px] border border-sand bg-white p-5 sm:p-6">
              <h3 className="text-[0.6875rem] font-bold uppercase leading-none tracking-[0.18em] text-primary">
                O que está incluído
              </h3>
              <ul className="mt-4 space-y-3">
                {active.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[0.9375rem] font-medium leading-snug text-ink"
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mint/70 text-primary">
                      <Check className="size-3" strokeWidth={2.4} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-gray">
              Conteúdo ilustrativo de projeto conceitual. A indicação depende de avaliação
              individual.
            </p>
          </div>
        ) : null}
      </Modal>
    </section>
  )
}

type TreatmentCardProps = {
  treatment: Treatment
  index: number
  onOpen: () => void
  onSpotlight: (event: PointerEvent<HTMLElement>) => void
}

function TreatmentCard({ treatment, index, onOpen, onSpotlight }: TreatmentCardProps) {
  const Icon = treatment.icon

  return (
    <article
      onPointerMove={onSpotlight}
      className="spotlight-card group relative flex h-full flex-col rounded-[24px] border border-sand bg-white p-6 shadow-card transition-[translate,border-color,box-shadow] duration-500 ease-out-soft hover:border-primary/25 hover:shadow-soft motion-safe:hover:-translate-y-1 md:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary transition-colors duration-500 ease-out-soft group-hover:bg-primary group-hover:text-mint">
          <Icon className="size-6" strokeWidth={1.7} aria-hidden="true" />
        </span>
        <span
          aria-hidden="true"
          className="font-display text-lg font-medium italic leading-none tracking-[-0.02em] text-primary/35"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 className="mt-6 font-display text-[1.45rem] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
        {treatment.title}
      </h3>
      <p className="mt-3 text-[0.9375rem] leading-[1.72] text-gray">{treatment.summary}</p>

      <div className="mt-auto pt-6">
        <button
          type="button"
          onClick={onOpen}
          aria-haspopup="dialog"
          aria-label={`Saber mais sobre ${treatment.title}`}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full text-sm font-bold text-primary transition-colors duration-300 hover:text-primary-hover focus-visible:outline-primary"
        >
          Saber mais
          <ArrowRight
            className="size-4 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  )
}
