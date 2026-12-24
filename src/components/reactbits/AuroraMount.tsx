import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { cn } from '../../utils/cn'
import type { AuroraProps } from './Aurora'

const Aurora = lazy(() => import('./Aurora'))

export type AuroraVariant = 'hero' | 'cta'

/**
 * Presets suaves: a Aurora do hero é clara e discreta; a do CTA final usa
 * menta e turquesa em baixa opacidade sobre o verde-petróleo.
 */
const PRESETS: Record<AuroraVariant, AuroraProps> = {
  hero: {
    colorStops: ['#A7F3D0', '#E7E0D5', '#6FD6B8', '#A7F3D0'],
    amplitude: 0.9,
    blend: 0.42,
    speed: 0.5,
    height: 0.42,
    scale: 1.05,
    glow: 0.35,
    brightness: 1,
    layers: 1,
    direction: 'top',
    mouseInteraction: false,
    intro: true,
    opacity: 0.55,
    lightMode: true,
  },
  cta: {
    colorStops: ['#A7F3D0', '#2DD4BF', '#0F4C4A', '#A7F3D0'],
    amplitude: 1,
    blend: 0.5,
    speed: 0.45,
    height: 0.55,
    scale: 1.1,
    glow: 0.5,
    brightness: 0.8,
    layers: 1,
    direction: 'bottom',
    mouseInteraction: false,
    intro: true,
    opacity: 0.32,
    lightMode: false,
  },
}

type AuroraMountProps = {
  variant: AuroraVariant
  className?: string
}

/**
 * Carrega a Aurora (WebGL) de forma preguiçosa:
 * - apenas em viewports >= 768px (no mobile fica o gradiente CSS de fallback);
 * - somente quando o bloco se aproxima da viewport;
 * - nunca com prefers-reduced-motion.
 */
export function AuroraMount({ variant, className }: AuroraMountProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = usePrefersReducedMotion()
  const [isDesktop, setIsDesktop] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)')
    const update = () => setIsDesktop(mediaQuery.matches)
    update()
    mediaQuery.addEventListener('change', update)
    return () => mediaQuery.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!isDesktop || reduceMotion) return
    const node = ref.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '240px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [isDesktop, reduceMotion])

  const shouldRender = isDesktop && !reduceMotion && inView

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn('pointer-events-none absolute overflow-hidden', className)}
    >
      {shouldRender ? (
        <Suspense fallback={null}>
          <Aurora {...PRESETS[variant]} />
        </Suspense>
      ) : null}
    </div>
  )
}
