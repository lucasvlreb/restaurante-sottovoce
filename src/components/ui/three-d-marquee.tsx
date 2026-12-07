import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

interface ThreeDMarqueeProps {
  images?: string[]
  className?: string
  altPrefix?: string
}

const defaultImages = [
  '/images/photos/experiencia.jpg',
  '/images/photos/massa.jpg',
  '/images/photos/refeicao-italiana.webp',
  '/images/photos/ambiente.jpg',
  '/images/photos/antepastos.jpg',
  '/images/photos/experiencia.jpg',
  '/images/photos/massa.jpg',
  '/images/photos/refeicao-italiana.webp',
  '/images/photos/ambiente.jpg',
  '/images/photos/antepastos.jpg',
  '/images/photos/experiencia.jpg',
  '/images/photos/massa.jpg',
]

export default function ThreeDMarquee({ images = defaultImages, className, altPrefix = 'Sottovoce' }: ThreeDMarqueeProps) {
  const reduceMotion = useReducedMotion()
  const chunkSize = Math.ceil(images.length / 3)
  const chunks = Array.from({ length: 3 }, (_, index) => images.slice(index * chunkSize, (index + 1) * chunkSize))

  return (
    <div className={cn('three-d-marquee mx-auto block h-[min(660px,75vw)] min-h-[360px] w-full overflow-hidden rounded-sm', className)}>
      <div className="flex size-full items-center justify-center">
        <div className="three-d-marquee__canvas aspect-square size-[min(900px,120vw)] shrink-0">
          <div className="three-d-marquee__grid relative grid size-full origin-center grid-cols-3 gap-4">
            {chunks.map((column, columnIndex) => (
              <motion.figure
                key={`column-${columnIndex}`}
                animate={reduceMotion ? undefined : { y: columnIndex % 2 === 0 ? [0, 42, 0] : [0, -42, 0] }}
                transition={{ duration: columnIndex % 2 === 0 ? 18 : 22, repeat: Infinity, ease: 'easeInOut' }}
                className="m-0 flex flex-col gap-4"
              >
                {column.map((src, imageIndex) => (
                  <div className="relative overflow-hidden rounded-sm" key={`${src}-${imageIndex}`}>
                    <img src={src} alt={`${altPrefix} — fotografia ${columnIndex * chunkSize + imageIndex + 1}`} loading="eager" decoding="async" fetchPriority="low" referrerPolicy="no-referrer" draggable={false} onError={event => { const image = event.currentTarget; if (!image.dataset.retry) { image.dataset.retry = '1'; const retryUrl = new URL(image.src); retryUrl.searchParams.set('fm', 'jpg'); retryUrl.searchParams.set('q', '72'); retryUrl.searchParams.set('retry', '1'); image.src = retryUrl.toString(); } else { image.onerror = null; image.src = '/images/photo-fallback.svg'; } }} className="aspect-[4/3] h-auto w-full select-none object-cover" />
                  </div>
                ))}
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
