import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { journeyDetails } from '../data/journey-details'

/** A native dialog, so focus, Escape and the backdrop are the browser's job. */
export default function JourneyDetail({ id, onClose }: { id: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const Content = journeyDetails[id]

  useEffect(() => {
    dialog.current?.showModal()
  }, [])

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
      aria-label="Details"
      className="m-auto max-h-[calc(100svh-2rem)] w-[min(48rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-lg border border-line bg-card p-0 text-fg backdrop:bg-ink/85"
    >
      <div className="relative p-6 sm:p-10">
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Close details"
          className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-md text-muted transition-colors hover:text-accent"
        >
          <X className="h-5 w-5" />
        </button>
        <div
          className="space-y-5 leading-relaxed [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4
            [&_h3]:pr-12 [&_h3]:font-display [&_h3]:text-4xl [&_h3]:font-semibold [&_h3]:leading-none
            [&_h4]:pt-3 [&_h4]:font-display [&_h4]:text-2xl [&_h4]:font-semibold [&_h4]:leading-none
            [&_img]:w-full [&_img]:rounded-md [&_img]:object-cover [&_li]:marker:text-accent
            [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5"
        >
          <Content />
        </div>
      </div>
    </dialog>
  )
}
