import { useState } from 'react'
import { ArrowUpRight, Info, Plus } from 'lucide-react'
import { faqContent } from '../../data/content'
import { buttonStyles } from '../../utils/buttonStyles'
import { cn } from '../../utils/cn'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * FAQ acessível: cada pergunta é um botão com aria-expanded/aria-controls que
 * abre um painel animado por grid-template-rows (0fr → 1fr). O painel fechado
 * fica inerte (inert + aria-hidden). AOS apenas no cabeçalho e no bloco do
 * acordeão — nunca nos itens individuais.
 */
export function Faq() {
  const [openId, setOpenId] = useState<string | null>(faqContent.items[0].id)

  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-title"
      className="relative scroll-mt-24 border-y border-sand/70 bg-sand-50 py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="lg:col-span-4">
            <div data-aos="fade-up">
              <SectionHeading
                id="duvidas-title"
                eyebrow={faqContent.eyebrow}
                title={faqContent.title}
                description={faqContent.description}
                descriptionClassName="text-gray-dark"
              />
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="mt-8 rounded-[24px] border border-sand bg-white p-6 shadow-card"
            >
              <p className="font-display text-[1.25rem] font-medium leading-snug tracking-[-0.015em] text-ink">
                Não encontrou o que procurava?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-gray">
                Envie sua dúvida pelo formulário e nossa equipe responde junto com as opções de
                horário.
              </p>
              <a
                href="#contato"
                className={buttonStyles({
                  variant: 'secondary',
                  size: 'md',
                  className: 'mt-5 w-full sm:w-auto',
                })}
              >
                Falar com a equipe
                <ArrowUpRight
                  className="size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/btn:translate-x-0.5 motion-safe:group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="rounded-[24px] border border-sand bg-white px-5 shadow-card sm:px-7"
            >
              {faqContent.items.map((item, index) => {
                const isOpen = openId === item.id
                const triggerId = `faq-trigger-${item.id}`
                const panelId = `faq-panel-${item.id}`

                return (
                  <div key={item.id} className={cn(index > 0 && 'border-t border-sand')}>
                    <h3>
                      <button
                        type="button"
                        id={triggerId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="group flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-primary sm:py-6"
                      >
                        <span
                          className={cn(
                            'font-display text-[1.125rem] font-medium leading-snug tracking-[-0.012em] transition-colors duration-300 sm:text-[1.25rem]',
                            isOpen ? 'text-primary' : 'text-ink group-hover:text-primary',
                          )}
                        >
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            'grid size-9 shrink-0 place-items-center rounded-full border transition-[rotate,background-color,border-color,color] duration-300 ease-out-soft',
                            isOpen
                              ? 'rotate-45 border-primary bg-primary text-mint'
                              : 'rotate-0 border-sand bg-bg text-primary group-hover:border-primary/40',
                          )}
                        >
                          <Plus className="size-4" strokeWidth={2.2} />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                      className={cn('faq-panel', isOpen && 'is-open')}
                    >
                      <div>
                        <p
                          className={cn(
                            'max-w-[62ch] pb-6 pr-2 text-pretty text-[0.9688rem] leading-[1.8] text-gray transition-opacity duration-300 sm:pr-14',
                            isOpen ? 'opacity-100' : 'opacity-0',
                          )}
                        >
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <p className="mt-5 flex items-start gap-2 px-1 text-xs leading-relaxed text-gray-dark">
              <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{faqContent.note}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
