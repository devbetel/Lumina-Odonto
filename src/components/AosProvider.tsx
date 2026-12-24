import { useEffect, type ReactNode } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

type AosProviderProps = {
  children: ReactNode
}

let aosInitialized = false

/**
 * Inicializa o AOS uma única vez (seguro com o StrictMode) e atualiza as posições
 * depois que fontes e imagens terminam de carregar.
 */
export function AosProvider({ children }: AosProviderProps) {
  useEffect(() => {
    if (aosInitialized) {
      AOS.refresh()
      return
    }
    aosInitialized = true

    AOS.init({
      once: true,
      duration: 700,
      offset: 80,
      easing: 'ease-out-cubic',
      disable: () =>
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    })

    const refresh = () => AOS.refresh()
    const rafId = window.requestAnimationFrame(refresh)

    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => undefined)
    }
    window.addEventListener('load', refresh, { once: true })

    return () => {
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  return <>{children}</>
}
