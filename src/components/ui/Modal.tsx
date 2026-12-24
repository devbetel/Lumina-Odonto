import { useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { cn } from '../../utils/cn'

type ModalProps = {
  open: boolean
  onClose: () => void
  title: string
  eyebrow?: string
  children: ReactNode
  footer?: ReactNode
  size?: 'md' | 'lg'
}

/**
 * Diálogo acessível: portal no body, foco preso no painel, Esc e clique no
 * backdrop fecham, rolagem do body travada e foco devolvido ao gatilho.
 */
export function Modal({ open, onClose, ...contentProps }: ModalProps) {
  if (!open) return null
  return createPortal(<ModalContent onClose={onClose} {...contentProps} />, document.body)
}

type ModalContentProps = Omit<ModalProps, 'open'>

function ModalContent({
  onClose,
  title,
  eyebrow,
  children,
  footer,
  size = 'md',
}: ModalContentProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const titleId = useId()

  useFocusTrap(panelRef, true, onClose)
  useLockBodyScroll(true)

  return (
    <div
      className="modal-overlay fixed inset-0 z-[90] flex items-end justify-center bg-ink/55 p-4 backdrop-blur-[3px] sm:items-center"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn(
          'modal-panel relative max-h-[calc(100dvh-2rem)] w-full overflow-y-auto rounded-[28px] border border-sand bg-bg p-6 pb-8 text-ink shadow-soft outline-none sm:p-8 md:p-10',
          size === 'lg' ? 'max-w-2xl' : 'max-w-lg',
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          data-autofocus
          className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-sand bg-white text-ink-soft transition-colors duration-300 hover:border-primary/30 hover:text-primary focus-visible:outline-primary"
        >
          <X className="size-5" aria-hidden="true" />
        </button>

        <div className="pr-12">
          {eyebrow ? (
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-primary">
              {eyebrow}
            </p>
          ) : null}
          <h2
            id={titleId}
            className="mt-2 text-balance font-display text-[1.75rem] font-medium leading-[1.12] tracking-[-0.02em] text-ink sm:text-[2rem]"
          >
            {title}
          </h2>
        </div>

        <div className="mt-5 text-[0.9688rem] leading-[1.7] text-ink-soft">{children}</div>

        {footer ? (
          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  )
}
