import type { ImageAsset } from '../../data/images'
import { cn } from '../../utils/cn'

type ImageFormat = 'avif' | 'webp' | 'jpg'

type ResponsiveImageProps = {
  image: ImageAsset
  /** Atributo sizes — deve refletir a largura renderizada em cada breakpoint. */
  sizes: string
  className?: string
  priority?: boolean
}

function buildSrcSet(image: ImageAsset, format: ImageFormat): string {
  return image.widths
    .map((width) => `/images/${image.name}-${width}.${format} ${width}w`)
    .join(', ')
}

/**
 * Imagem responsiva com <picture>: AVIF → WebP → JPEG, srcset/sizes,
 * dimensões explícitas (sem CLS) e carregamento lazy por padrão.
 */
export function ResponsiveImage({
  image,
  sizes,
  className,
  priority = false,
}: ResponsiveImageProps) {
  const fallbackWidth = image.widths[image.widths.length - 1]

  return (
    <picture className="block h-full w-full">
      <source type="image/avif" srcSet={buildSrcSet(image, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={buildSrcSet(image, 'webp')} sizes={sizes} />
      <img
        src={`/images/${image.name}-${fallbackWidth}.jpg`}
        srcSet={buildSrcSet(image, 'jpg')}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        draggable={false}
        className={cn('h-full w-full object-cover', className)}
        style={image.position ? { objectPosition: image.position } : undefined}
      />
    </picture>
  )
}
