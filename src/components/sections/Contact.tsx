import type { ReactNode } from 'react'
import { Clock3, Info, Mail, MapPin, Phone } from 'lucide-react'
import { contactContent } from '../../data/content'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { MapIllustration } from '../ui/MapIllustration'
import { SchedulingForm } from '../ui/SchedulingForm'
import { SectionHeading } from '../ui/SectionHeading'

type ContactItemProps = {
  icon: ReactNode
  label: string
  note?: string
  className?: string
  children: ReactNode
}

function ContactItem({ icon, label, note, className, children }: ContactItemProps) {
  return (
    <li className={className}>
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="grid size-11 shrink-0 place-items-center rounded-2xl border border-sand bg-white text-primary shadow-card"
        >
          {icon}
        </span>
        <div className="min-w-0">
          <p className="text-[0.6875rem] font-bold uppercase leading-none tracking-[0.16em] text-primary">
            {label}
          </p>
          <div className="mt-2 text-[0.9688rem] font-semibold leading-relaxed text-ink">
            {children}
          </div>
          {note ? <p className="mt-1 text-xs leading-relaxed text-gray">{note}</p> : null}
        </div>
      </div>
    </li>
  )
}

/**
 * Contato: coluna esquerda com dados fictícios, mapa ilustrativo em SVG e nota
 * de estacionamento; coluna direita com o formulário de solicitação de horário.
 * O AOS anima apenas os blocos — nenhum campo ou mensagem de erro do formulário.
 */
export function Contact() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="relative scroll-mt-24 bg-bg py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-14">
          <div className="lg:col-span-5">
            <div data-aos="fade-up">
              <SectionHeading
                id="contato-title"
                eyebrow={contactContent.eyebrow}
                title={contactContent.title}
                description={contactContent.description}
              />
            </div>

            <ul
              data-aos="fade-up"
              data-aos-delay="100"
              className="mt-8 grid list-none gap-x-6 gap-y-6 sm:grid-cols-2"
            >
              <ContactItem
                icon={<MapPin className="size-5" strokeWidth={1.7} />}
                label="Endereço"
                note={contactContent.address.note}
                className="sm:col-span-2"
              >
                {contactContent.address.line1}
                <br />
                {contactContent.address.line2}
              </ContactItem>

              <ContactItem
                icon={<Phone className="size-5" strokeWidth={1.7} />}
                label="Telefone"
                note={contactContent.phone.note}
              >
                {contactContent.phone.label}
              </ContactItem>

              <ContactItem
                icon={<WhatsAppIcon className="size-[1.15rem]" />}
                label="WhatsApp"
                note={contactContent.whatsapp.note}
              >
                {contactContent.whatsapp.label}
              </ContactItem>

              <ContactItem
                icon={<Mail className="size-5" strokeWidth={1.7} />}
                label="E-mail"
                note={contactContent.email.note}
                className="sm:col-span-2"
              >
                <span className="break-all">{contactContent.email.label}</span>
              </ContactItem>

              <ContactItem
                icon={<Clock3 className="size-5" strokeWidth={1.7} />}
                label="Horários"
                note={contactContent.hoursNote}
                className="sm:col-span-2"
              >
                <span className="block">
                  {contactContent.hours.map((slot) => (
                    <span key={slot.label} className="flex flex-wrap gap-x-2">
                      <span>{slot.label}</span>
                      <span aria-hidden="true" className="text-gray">
                        ·
                      </span>
                      <span>{slot.value}</span>
                    </span>
                  ))}
                </span>
              </ContactItem>
            </ul>

            <div data-aos="fade-up" data-aos-delay="200" className="mt-8">
              <MapIllustration
                label={contactContent.mapLabel}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-sand shadow-card"
              />
              <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-gray">
                <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{contactContent.parkingNote}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              data-aos="fade-up"
              data-aos-delay="150"
              className="rounded-[28px] border border-sand bg-white p-6 shadow-soft sm:p-8 lg:p-10"
            >
              <SchedulingForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
