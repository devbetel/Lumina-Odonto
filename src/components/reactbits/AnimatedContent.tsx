import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { cn } from '../../utils/cn'

export type AnimatedContentProps = {
  children: ReactNode
  className?: string
  /** Atraso em milissegundos. */
  delay?: number
  /** Duração em milissegundos. */
  duration?: number
  /** Distância do deslocamento inicial em pixels. */
  distance?: number
  direction?: 'vertical' | 'horizontal'
  reverse?: boolean
  scale?: number
  blur?: number
  initialOpacity?: number
  /** Quanto do elemento precisa estar visível (0–1). */
  threshold?: number
  /** Anima apenas na primeira entrada (padrão: true). */
  once?: boolean
}

/**
 * Adaptação leve do AnimatedContent do React Bits (reactbits.dev), sem GSAP:
 * usa IntersectionObserver + transição CSS, com o mesmo efeito de revelação
 * por deslocamento, escala, blur e opacidade. Respeita prefers-reduced-motion.
 * Uso previsto no projeto: cards de tratamentos (com delay em stagger).
 */
export function AnimatedContent({
  children,
  className,
  delay = 0,
  duration = 750,
  distance = 36,
  direction = 'vertical',
  reverse = false,
  scale = 1,
  blur = 0,
  initialOpacity = 0,
  threshold = 0.12,
  once = true,
}: AnimatedContentProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = usePrefersReducedMotion()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (reduceMotion) {
      setIsVisible(true)
      return
    }

    const node = ref.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true)
            if (once) observer.disconnect()
          } else if (!once) {
            setIsVisible(false)
          }
        }
      },
      { threshold, rootMargin: '0px 0px -6% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [once, reduceMotion, threshold])

  const offset = distance * (reverse ? -1 : 1)
  const style = {
    '--ac-delay': `${delay}ms`,
    '--ac-duration': `${duration}ms`,
    '--ac-x': `${direction === 'horizontal' ? offset : 0}px`,
    '--ac-y': `${direction === 'vertical' ? offset : 0}px`,
    '--ac-scale': scale,
    '--ac-blur': `${blur}px`,
    '--ac-opacity': initialOpacity,
  } as CSSProperties

  const visible = reduceMotion || isVisible

  return (
    <div
      ref={ref}
      style={style}
      className={cn('animated-content', visible && 'is-visible', className)}
    >
      {children}
    </div>
  )
}

export default AnimatedContent
