import { useState } from 'react'
import { ArrowUpRight, Clock3, Info, Mail, MapPin, Phone } from 'lucide-react'
import { contactContent, footerContent, navItems, site } from '../../data/content'
import { FacebookIcon, InstagramIcon, LinkedInIcon } from '../ui/BrandIcons'
import { DemoNoticeModal } from '../ui/DemoNoticeModal'
import { Logo } from '../ui/Logo'

const socials = [
  { name: 'Instagram', Icon: InstagramIcon },
  { name: 'Facebook', Icon: FacebookIcon },
  { name: 'LinkedIn', Icon: LinkedInIcon },
] as const

export function Footer() {
  const [activeSocial, setActiveSocial] = useState<string | null>(null)
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-sand bg-bg">
      <div className="mx-auto w-full max-w-[1200px] px-6 pb-24 pt-16 md:px-10 md:pb-28 md:pt-20">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <a
              href="#inicio"
              aria-label="Lumina Odontologia — ir para o início"
              className="inline-flex rounded-xl focus-visible:outline-primary"
            >
              <Logo />
            </a>
            <p className="mt-5 max-w-sm text-[0.9688rem] leading-[1.75] text-gray">
              {footerContent.tagline}
            </p>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                Redes sociais
              </p>
              <ul className="mt-3 flex items-center gap-2">
                {socials.map(({ name, Icon }) => (
                  <li key={name}>
                    <button
                      type="button"
                      onClick={() => setActiveSocial(name)}
                      aria-label={`${name} — perfil fictício`}
                      aria-haspopup="dialog"
                      className="grid size-11 place-items-center rounded-full border border-sand bg-white/70 text-primary transition-[transform,border-color,background-color] duration-300 hover:border-primary/40 hover:bg-white focus-visible:outline-primary motion-safe:hover:-translate-y-0.5"
                    >
                      <Icon className="size-[1.1rem]" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <nav aria-label="Links do rodapé" className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              {footerContent.columns.navTitle}
            </h2>
            <ul className="mt-4 space-y-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-underline inline-flex items-center gap-1.5 py-1.5 text-[0.9375rem] font-medium text-ink-soft transition-colors duration-300 hover:text-primary focus-visible:outline-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              {footerContent.columns.contactTitle}
            </h2>
            <ul className="mt-4 space-y-3.5 text-[0.9375rem] leading-relaxed text-ink-soft">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  {contactContent.address.line1}
                  <br />
                  {contactContent.address.line2}
                  <span className="block text-xs text-gray">Endereço fictício</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  {contactContent.phone.label}
                  <span className="block text-xs text-gray">Telefone fictício</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="break-all">
                  {contactContent.email.label}
                  <span className="block text-xs text-gray">E-mail fictício</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock3 className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  Segunda a sexta, 8h às 19h
                  <br />
                  Sábado, 8h às 13h
                  <span className="block text-xs text-gray">Horários fictícios</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-sand pt-7">
          <div
            role="note"
            className="flex flex-col gap-2 rounded-2xl border border-sand bg-white/65 p-5 text-sm leading-relaxed text-ink-soft md:flex-row md:items-center md:justify-between md:gap-6"
          >
            <p className="flex items-start gap-2.5">
              <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-ink">
                  Projeto conceitual para fins de portfólio.
                </strong>{' '}
                Marca, pessoas e dados são fictícios.
              </span>
            </p>
            <p className="shrink-0 pl-6 text-gray md:pl-0">Imagens ilustrativas.</p>
          </div>

          <div className="mt-6 flex flex-col gap-2 text-xs leading-relaxed text-gray sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {site.fullName}. Todos os direitos reservados.
            </p>
            <p className="inline-flex items-center gap-1.5">
              Projeto de portfólio, sem fins comerciais.
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </p>
          </div>
        </div>
      </div>

      <DemoNoticeModal
        open={activeSocial !== null}
        onClose={() => setActiveSocial(null)}
        title="Rede social fictícia"
        eyebrow="Projeto conceitual"
      >
        <p>
          Este é um projeto conceitual — o perfil da Lumina no {activeSocial} é fictício e nenhum
          link externo é aberto.
        </p>
        <p className="mt-3 text-sm text-gray">{footerContent.socialNote}</p>
      </DemoNoticeModal>
    </footer>
  )
}
