import { cn } from '../../utils/cn'

type LogoProps = {
  className?: string
}

/**
 * Logotipo textual "Lumina" + "Odontologia" com marca-símbolo de dente estilizado.
 */
export function Logo({ className }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <span
        aria-hidden="true"
        className="relative grid size-10 shrink-0 place-items-center rounded-full border border-primary/20 bg-white text-primary shadow-[0_8px_20px_-14px_rgba(15,76,74,0.5)]"
      >
        <svg viewBox="0 0 32 32" className="size-6" fill="none" aria-hidden="true">
          <path
            d="M16 8.2c-1.9-1.5-4-2.2-5.9-1.6-2.5.7-3.9 3.1-3.5 5.9.4 3 2.2 5.1 3 8.5.6 2.3 1 4.8 2.3 4.8 1.4 0 1.5-3 2.2-5.2.5-1.5 1.3-2 1.9-2s1.4.5 1.9 2c.7 2.2.8 5.2 2.2 5.2 1.3 0 1.7-2.5 2.3-4.8.8-3.4 2.6-5.5 3-8.5.4-2.8-1-5.2-3.5-5.9-1.9-.6-4 .1-5.9 1.6Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-mint-strong" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.7rem] font-semibold leading-none tracking-[-0.035em] text-ink">
          Lumina
        </span>
        <span className="mt-1.5 text-[0.6rem] font-bold uppercase leading-none tracking-[0.3em] text-primary/85">
          Odontologia
        </span>
      </span>
    </span>
  )
}
