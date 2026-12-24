import { Images } from 'lucide-react'
import { galleryContent } from '../../data/content'
import { cn } from '../../utils/cn'
import { ResponsiveImage } from '../ui/ResponsiveImage'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * Galeria: grade assimétrica (7/5 + 7/2/3 colunas em 12) com 4 fotos
 * ilustrativas, legendas em gradiente e zoom sutil apenas em motion-safe.
 */
const layout = [
  'col-span-2 aspect-[4/3] md:col-span-7 md:row-span-2 md:aspect-auto',
  'col-span-2 aspect-[16/10] md:col-span-5 md:row-span-1 md:aspect-auto',
  'col-span-1 aspect-square md:col-span-2 md:row-span-1 md:aspect-auto',
  'col-span-1 aspect-square md:col-span-3 md:row-span-1 md:aspect-auto',
] as const

export function Gallery() {
  return (
    <section
      id="galeria"
      aria-labelledby="galeria-title"
      className="relative scroll-mt-24 bg-bg py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
        <div
          data-aos="fade-up"
          className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8"
        >
          <SectionHeading
            id="galeria-title"
            eyebrow={galleryContent.eyebrow}
            title={galleryContent.title}
            description={galleryContent.description}
            className="max-w-2xl"
          />
          <p className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-sand bg-white/70 px-4 py-2 text-xs font-bold text-primary md:self-auto">
            <Images className="size-4" strokeWidth={1.8} aria-hidden="true" />
            {galleryContent.note}
          </p>
        </div>

        <ul className="mt-10 grid list-none grid-cols-2 gap-4 md:mt-12 md:auto-rows-[150px] md:grid-cols-12 lg:auto-rows-[200px] lg:gap-5">
          {galleryContent.items.map((item, index) => (
            <li key={item.image.name} className={cn('min-w-0', layout[index])}>
              <figure
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group relative h-full w-full overflow-hidden rounded-[24px] bg-sand shadow-card"
              >
                <ResponsiveImage
                  image={item.image}
                  sizes={item.sizes}
                  className="motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out-soft motion-safe:group-hover:scale-[1.045]"
                />
                <figcaption
                  className={cn(
                    'absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 via-ink/50 to-transparent font-semibold leading-snug text-white',
                    index === 2
                      ? 'px-3 pb-3 pt-8 text-[0.6875rem] leading-[1.35] md:text-[0.7rem]'
                      : 'px-4 pb-3.5 pt-12 text-[0.8125rem] md:px-5 md:pb-4 md:text-sm',
                  )}
                >
                  {item.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
