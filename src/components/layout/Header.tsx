import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, CalendarCheck, MapPin, Menu, Phone, X } from 'lucide-react'
import { navItems, site } from '../../data/content'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useScrolled } from '../../hooks/useScrolled'
import { buttonStyles } from '../../utils/buttonStyles'
import { cn } from '../../utils/cn'
import { Logo } from '../ui/Logo'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrolled(12)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)')
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }
    mediaQuery.addEventListener('change', onChange)
    return () => mediaQuery.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300',
          scrolled || menuOpen
            ? 'border-sand bg-bg/85 shadow-[0_16px_36px_-28px_rgba(17,24,39,0.45)] backdrop-blur-md'
            : 'border-transparent bg-bg/60 backdrop-blur-sm',
        )}
      >
        <div className="mx-auto flex h-[var(--header-height)] w-full max-w-[1200px] items-center justify-between gap-3 px-6 md:px-10">
          <a
            href="#inicio"
            aria-label="Lumina Odontologia — ir para o início"
            className="shrink-0 rounded-xl focus-visible:outline-primary"
          >
            <Logo />
          </a>

          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center gap-7 xl:gap-8">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-underline text-sm font-semibold text-ink-soft transition-colors duration-300 hover:text-primary focus-visible:outline-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contato"
              aria-label="Agendar avaliação"
              className={buttonStyles({
                size: 'sm',
                className: 'w-11 px-0 sm:w-auto sm:px-5',
              })}
            >
              <CalendarCheck className="size-[1.15rem] sm:hidden" aria-hidden="true" />
              <span className="hidden sm:inline">Agendar avaliação</span>
              <ArrowUpRight
                className="hidden size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 sm:block"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-haspopup="dialog"
              aria-label="Abrir menu de navegação"
              className="grid size-11 place-items-center rounded-full border border-sand bg-white/75 text-ink transition-colors duration-300 hover:border-primary/40 hover:text-primary focus-visible:outline-primary lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}

type MobileMenuProps = {
  open: boolean
  onClose: () => void
}

function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  useLockBodyScroll(open)
  useFocusTrap(panelRef, open, onClose)

  if (!open) return null

  return (
    <div
      ref={panelRef}
      id="menu-mobile"
      role="dialog"
      aria-modal="true"
      aria-label="Menu de navegação"
      tabIndex={-1}
      className="menu-overlay fixed inset-0 z-[70] flex flex-col bg-bg outline-none lg:hidden"
    >
      <div className="flex h-[var(--header-height)] shrink-0 items-center justify-between border-b border-sand px-6 md:px-10">
        <a
          href="#inicio"
          onClick={onClose}
          aria-label="Lumina Odontologia — ir para o início"
          className="rounded-xl focus-visible:outline-primary"
        >
          <Logo />
        </a>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar menu"
          data-autofocus
          className="grid size-11 place-items-center rounded-full border border-sand bg-white text-ink transition-colors duration-300 hover:border-primary/40 hover:text-primary focus-visible:outline-primary"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Navegação móvel" className="flex-1 overflow-y-auto px-6 pb-10 pt-4 md:px-10">
        <ul className="divide-y divide-sand">
          {navItems.map((item, index) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={onClose}
                className="group flex items-center justify-between gap-4 py-5 font-display text-[1.85rem] font-medium leading-none tracking-[-0.02em] text-ink transition-colors duration-300 hover:text-primary focus-visible:outline-primary sm:text-[2.1rem]"
              >
                <span>
                  <span className="mr-4 align-middle font-sans text-[0.6875rem] font-bold tracking-[0.18em] text-primary/75">
                    0{index + 1}
                  </span>
                  {item.label}
                </span>
                <ArrowUpRight
                  className="size-6 shrink-0 text-primary/40 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-5">
          <a
            href="#contato"
            onClick={onClose}
            className={buttonStyles({ size: 'lg', className: 'w-full' })}
          >
            Agendar avaliação
            <ArrowUpRight className="size-[1.15rem]" aria-hidden="true" />
          </a>

          <div className="space-y-2.5 text-sm leading-relaxed text-gray">
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                Rua dos Bem-Te-Vis, 428 — Moema, São Paulo
                <br />
                <span className="text-xs">Endereço fictício</span>
              </span>
            </p>
            <p className="flex items-start gap-2.5">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                (11) 4002-8922
                <br />
                <span className="text-xs">Telefone fictício</span>
              </span>
            </p>
            <p className="pt-1 text-xs">{site.disclaimer}</p>
          </div>
        </div>
      </nav>
    </div>
  )
}
