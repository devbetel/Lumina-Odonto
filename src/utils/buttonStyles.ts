import { cn } from './cn'

export type ButtonVariant = 'primary' | 'secondary' | 'mint' | 'outlineLight' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonStyleOptions = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

const base =
  'group/btn inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-sans text-[0.9375rem] font-semibold leading-none tracking-[-0.005em] transition-[transform,background-color,border-color,color,box-shadow] duration-300 ease-out-soft focus-visible:outline-2 focus-visible:outline-offset-[3px] disabled:cursor-not-allowed disabled:opacity-60 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-white shadow-[0_16px_30px_-18px_rgba(15,76,74,0.75)] hover:bg-primary-hover focus-visible:outline-primary',
  secondary:
    'border border-primary/25 bg-white/70 text-primary hover:border-primary/60 hover:bg-white focus-visible:outline-primary',
  mint: 'bg-mint text-primary shadow-[0_16px_30px_-18px_rgba(0,0,0,0.5)] hover:bg-white focus-visible:outline-mint',
  outlineLight:
    'border border-white/35 text-white hover:border-white/70 hover:bg-white/10 focus-visible:outline-mint',
  ghost: 'text-primary hover:bg-primary-soft focus-visible:outline-primary',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-11 px-5 text-sm',
  md: 'h-12 px-6',
  lg: 'h-14 px-7 text-base',
}

export function buttonStyles({
  variant = 'primary',
  size = 'md',
  className,
}: ButtonStyleOptions = {}): string {
  return cn(base, variants[variant], sizes[size], className)
}
