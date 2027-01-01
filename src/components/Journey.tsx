import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { image } from '../data/images'
import { journey, type Stop } from '../data/journey'
import JourneyDetail from './JourneyDetail'

/** One screen per stop: the globe parks on one side, the card on the other. Stacked on narrow screens. */
export default function Journey() {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <>
      {journey.map((stop, i) => {
        const cardLeft = i % 2 === 0
        return (
          <section
            key={stop.id}
            id={stop.id}
            data-stage
            aria-label={stop.place}
            className="relative mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-[90rem] items-start px-4 pb-[36svh] pt-6 sm:px-8 lg:items-center lg:py-6"
          >
            <div
              data-globe={stop.id}
              className={`pointer-events-none absolute aspect-square max-lg:bottom-[-14svh] max-lg:left-1/2 max-lg:w-[min(92vw,56svh)] max-lg:-translate-x-1/2 lg:top-1/2 lg:-translate-y-1/2 ${
                stop.chapters ? 'lg:w-[min(64vw,112svh)]' : 'lg:w-[min(50vw,78svh)]'
              } ${cardLeft ? 'lg:right-[3%]' : 'lg:left-[3%]'}`}
            />
            <motion.div
              className={`relative z-10 mx-auto w-full max-w-md lg:mx-0 ${stop.chapters ? 'lg:max-w-lg' : ''} ${cardLeft ? '' : 'lg:ml-auto'}`}
              initial={{ opacity: 0, x: cardLeft ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <StopCard stop={stop} onOpen={setOpen} />
            </motion.div>
          </section>
        )
      })}
      {open && <JourneyDetail id={open} onClose={() => setOpen(null)} />}
    </>
  )
}

function StopCard({ stop, onOpen }: { stop: Stop; onOpen: (detail: string) => void }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-card">
      <div className="flex items-end justify-between gap-4 p-5">
        <div>
          <h2 className="font-display text-3xl font-semibold leading-none">{stop.place}</h2>
          <p className="mt-2 text-sm text-muted">{stop.years}</p>
        </div>
        <span aria-hidden className="font-display text-5xl font-bold leading-[0.8] text-accent">{stop.code}</span>
      </div>
      {stop.photo && (
        <img
          src={image(stop.photo.file)}
          alt={stop.photo.alt}
          loading="lazy"
          className="aspect-[16/10] w-full bg-line object-cover max-lg:max-h-[30svh]"
        />
      )}
      <p className="p-5 leading-relaxed">{stop.text}</p>

      {stop.detail && (
        <button type="button" onClick={() => onOpen(stop.detail!)} className={more}>
          More about Penang <ArrowRight className="h-4 w-4" />
        </button>
      )}

      {stop.chapters?.map((chapter) => (
        <button
          key={chapter.detail}
          type="button"
          onClick={() => onOpen(chapter.detail)}
          className="group block w-full border-t border-line p-5 text-left transition-colors hover:bg-line/40"
        >
          <span className="flex items-baseline justify-between gap-4">
            <span className="font-display text-2xl font-semibold leading-none">{chapter.title}</span>
            <span className="shrink-0 text-sm text-muted">{chapter.years}</span>
          </span>
          <span className="mt-2 flex items-end justify-between gap-4 text-sm leading-relaxed text-muted">
            {chapter.text}
            <ArrowRight className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
          </span>
        </button>
      ))}
    </div>
  )
}

const more =
  'flex min-h-11 w-full items-center justify-between border-t border-line px-5 py-3 text-sm font-bold text-accent transition-colors hover:bg-line/40'
