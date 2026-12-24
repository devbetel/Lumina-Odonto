import { useState } from 'react'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { DemoNoticeModal } from '../ui/DemoNoticeModal'

/**
 * Botão flutuante de WhatsApp (simulado). Abre um aviso acessível em vez de
 * sair do site. No mobile é circular para não cobrir o conteúdo.
 */
export function WhatsAppFab() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label="Falar com a Lumina pelo WhatsApp — demonstração"
        className="group fixed bottom-5 right-4 z-40 inline-flex h-14 w-14 items-center justify-center gap-2.5 rounded-full bg-primary text-sm font-semibold text-white shadow-[0_20px_40px_-16px_rgba(15,76,74,0.75)] ring-1 ring-white/50 transition-[transform,background-color,box-shadow] duration-300 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-safe:hover:-translate-y-0.5 md:bottom-8 md:right-8 md:w-auto md:pl-3.5 md:pr-5"
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mint text-primary transition-transform duration-300 group-hover:scale-105">
          <WhatsAppIcon className="size-[1.15rem]" />
        </span>
        <span className="hidden md:inline">Fale pelo WhatsApp</span>
      </button>

      <DemoNoticeModal
        open={open}
        onClose={() => setOpen(false)}
        title="Falar pelo WhatsApp"
        eyebrow="Atendimento"
      >
        <p>Este é um projeto conceitual — aqui abriria o WhatsApp da clínica.</p>
        <p className="mt-3 text-sm text-gray">
          O número (11) 99999-0000 é fictício e nenhuma mensagem é enviada.
        </p>
      </DemoNoticeModal>
    </>
  )
}
