import { forwardRef } from 'react'

/** Matches the screenshots' shape, so a WIP card sits the same as the others. */
export const WIP_RATIO = 1.9

/**
 * Stands in for the screenshot of a project that has none yet. It carries
 * `data-shot` like a real one so the projector sizes the card off it, and
 * `data-ratio` because there is no `naturalWidth` to read.
 *
 * Deliberately not a picture of anything: a wireframe grid with the label
 * burned into it, left to the HoloFrame's scanlines and sweep to finish.
 */
const WipShot = forwardRef<HTMLDivElement, { className?: string }>(function WipShot({ className = '' }, ref) {
  return (
    <div
      data-shot
      data-ratio={WIP_RATIO}
      ref={ref}
      className={`relative w-full overflow-hidden bg-[rgb(var(--panel)/0.55)] ${className}`}
      style={{ aspectRatio: WIP_RATIO }}
    >
      {/* Wireframe grid — the hologram with nothing projected into it yet. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgb(var(--accent) / 0.16) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--accent) / 0.16) 1px, transparent 1px)',
          backgroundSize: '7% 12%',
        }}
      />
      {/* Emitter glow, rising from the bottom edge like the beam's landing. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(120% 95% at 50% 118%, rgb(var(--accent) / 0.32), transparent 62%)',
        }}
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[4%] px-[6%] text-center">
        <span
          className="font-mono uppercase leading-none text-accent dark:text-cyan-200"
          style={{
            fontSize: 'clamp(0.55rem, 2.1vw, 1.5rem)',
            letterSpacing: '0.28em',
            textShadow: '0 0 18px rgb(var(--accent) / 0.75)',
          }}
        >
          Work in progress
          <span className="animate-blink">_</span>
        </span>

        {/* Indeterminate track: it is building, not loading a known amount. */}
        <span
          aria-hidden
          className="relative block h-[2px] w-[42%] overflow-hidden rounded-full bg-accent/25"
        >
          <span
            className="absolute inset-y-0 w-1/3 animate-wipSweep rounded-full bg-accent dark:bg-cyan-200"
            style={{ boxShadow: '0 0 12px rgb(var(--accent) / 0.9)' }}
          />
        </span>
      </div>
    </div>
  )
})

export default WipShot
