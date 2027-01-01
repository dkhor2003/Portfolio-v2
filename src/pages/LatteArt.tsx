import { useRef, useState, type KeyboardEvent } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import Footer from '../components/Footer'
import { pours } from '../data/latte'
import { useTitle } from '../useTitle'

/** Cycled. Each run fills whole rows at two, three and four columns, so the mosaic has no holes. */
const SPANS = [
  'row-span-5',
  'row-span-5',
  'row-span-5 max-sm:col-span-2 md:col-span-2',
  'row-span-4 col-span-2',
  'row-span-4',
  'row-span-4 sm:max-md:col-span-2',
]

const control = 'grid h-11 w-11 place-items-center rounded-md border border-line bg-card transition-colors hover:border-accent hover:text-accent'

export default function LatteArt() {
  useTitle('Latte art | Dylan Khor')
  const viewer = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState(0)

  const open = (i: number) => {
    setAt(i)
    viewer.current!.showModal()
  }
  const step = (by: number) => setAt((i) => (i + by + pours.length) % pours.length)
  const onKeyDown = ({ key }: KeyboardEvent) => {
    if (key === 'ArrowLeft') step(-1)
    if (key === 'ArrowRight') step(1)
  }

  return (
    <>
      <div className="mx-auto max-w-5xl px-4 pb-20 pt-14 sm:px-8">
        <h1 className="section-title">My Latte Art Gallery</h1>
        <p className="mt-4 max-w-prose leading-relaxed text-muted">
          I started learning to pour at home in January 2026. Tips and criticism are welcome.
        </p>

        <ul className="mt-10 grid auto-rows-[60px] grid-cols-2 gap-3 [grid-auto-flow:dense] sm:grid-cols-3 md:grid-cols-4">
          {pours.map((url, i) => (
            <li key={url} className={SPANS[i % SPANS.length]}>
              <button
                type="button"
                onClick={() => open(i)}
                aria-label={`Open pour ${i + 1} of ${pours.length}`}
                className="group h-full w-full overflow-hidden rounded-md bg-line"
              >
                <img
                  src={url}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Footer />

      <dialog
        ref={viewer}
        aria-label="Latte art photo"
        onKeyDown={onKeyDown}
        onClick={(event) => event.target === viewer.current && viewer.current.close()}
        className="m-auto bg-transparent p-0 text-fg backdrop:bg-ink/95"
      >
        <img src={pours[at]} alt={`Latte art, pour ${at + 1}`} className="max-h-[calc(100svh-7rem)] max-w-[calc(100vw-2rem)] rounded-md object-contain" />
        <div className="mt-3 flex items-center justify-center gap-3">
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={control}>
            <ArrowLeft className="h-5 w-5" />
          </button>
          <span aria-live="polite" className="min-w-16 text-center text-sm tabular-nums">
            {at + 1} of {pours.length}
          </span>
          <button type="button" onClick={() => step(1)} aria-label="Next photo" className={control}>
            <ArrowRight className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => viewer.current!.close()} aria-label="Close photo" className={control}>
            <X className="h-5 w-5" />
          </button>
        </div>
      </dialog>
    </>
  )
}
