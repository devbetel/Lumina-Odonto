import { Fragment, type CSSProperties } from 'react'
import { cn } from '../../utils/cn'

export type BlurTextProps = {
  text: string
  className?: string
  /** Índice (base 0) da primeira palavra em destaque. */
  highlightFrom?: number
  /** Índice (base 0) da última palavra em destaque. */
  highlightTo?: number
  /** Intervalo entre palavras, em milissegundos. */
  stepDuration?: number
  /** Atraso inicial, em milissegundos. */
  delay?: number
}

/**
 * Adaptação leve do BlurText do React Bits (reactbits.dev), sem motion:
 * as palavras surgem desfocadas e entram em foco com CSS, imediatamente ao
 * carregar (sem IntersectionObserver e sem atraso inicial).
 * O texto completo fica disponível para leitores de tela via sr-only.
 * Uso previsto no projeto: título do hero.
 */
export function BlurText({
  text,
  className,
  highlightFrom,
  highlightTo,
  stepDuration = 38,
  delay = 0,
}: BlurTextProps) {
  const words = text.split(/\s+/).filter(Boolean)
  const hasHighlight = typeof highlightFrom === 'number' && typeof highlightTo === 'number'

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className={cn('blur-text', className)}>
        {words.map((word, index) => {
          const highlighted = hasHighlight && index >= highlightFrom && index <= highlightTo
          const style = {
            '--bt-delay': `${delay + index * stepDuration}ms`,
          } as CSSProperties

          return (
            <Fragment key={`${word}-${index}`}>
              {index > 0 ? ' ' : null}
              <span
                style={style}
                className={cn('blur-word', highlighted && 'blur-word--highlight')}
              >
                {word}
              </span>
            </Fragment>
          )
        })}
      </span>
    </>
  )
}

export default BlurText
