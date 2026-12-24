import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

type SectionHeadingProps = {
  id: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  className?: string
  titleClassName?: string
  descriptionClassName?: string
}

/** Eyebrow + título editorial (h2) + descrição, usados no topo das seções. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  const centered = align === 'center'
  const dark = tone === 'dark'

  return (
    <div
      className={cn(
        'flex flex-col',
        centered ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      <p
        className={cn(
          'inline-flex items-center gap-2.5 text-xs font-bold uppercase leading-none tracking-[0.18em] md:text-[0.8125rem]',
          dark ? 'text-mint' : 'text-primary',
        )}
      >
        <span
          aria-hidden="true"
          className={cn('h-px w-7', dark ? 'bg-mint/60' : 'bg-primary/40')}
        />
        <span>{eyebrow}</span>
      </p>
      <h2
        id={id}
        className={cn(
          'mt-4 max-w-[19ch] text-balance font-display text-[clamp(2rem,3.9vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.025em]',
          dark ? 'text-white' : 'text-ink',
          centered && 'max-w-[22ch]',
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-5 max-w-2xl text-pretty text-base leading-[1.7] md:text-[1.0625rem]',
            dark ? 'text-white/75' : 'text-gray',
            centered && 'mx-auto',
            descriptionClassName,
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
