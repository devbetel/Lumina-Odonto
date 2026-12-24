import { Star } from 'lucide-react'
import { cn } from '../../utils/cn'

type StarRatingProps = {
  rating: number
  max?: number
  className?: string
}

/** Estrelas puramente decorativas + rótulo acessível com a nota. */
export function StarRating({ rating, max = 5, className }: StarRatingProps) {
  return (
    <div
      role="img"
      aria-label={`Avaliação: ${rating} de ${max} estrelas`}
      className={cn('inline-flex items-center gap-1 text-primary', className)}
    >
      {Array.from({ length: max }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={cn('size-[1.05rem]', index < rating ? 'fill-current' : 'opacity-25')}
          strokeWidth={1.5}
        />
      ))}
    </div>
  )
}
