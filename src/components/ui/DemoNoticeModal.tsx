import type { ReactNode } from 'react'
import { Button } from './Button'
import { Modal } from './Modal'

type DemoNoticeModalProps = {
  open: boolean
  onClose: () => void
  title: string
  eyebrow?: string
  children: ReactNode
}

/** Aviso padronizado para ações simuladas (WhatsApp, redes sociais etc.). */
export function DemoNoticeModal({
  open,
  onClose,
  title,
  eyebrow = 'Projeto conceitual',
  children,
}: DemoNoticeModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      eyebrow={eyebrow}
      footer={
        <Button variant="primary" size="md" onClick={onClose}>
          Entendi
        </Button>
      }
    >
      {children}
    </Modal>
  )
}
