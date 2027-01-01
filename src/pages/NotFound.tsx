import { Link, useLocation } from 'react-router-dom'
import { dragHandlers } from '../globe/drag'
import { useTitle } from '../useTitle'

export default function NotFound() {
  const { pathname } = useLocation()
  useTitle('Page not found | Dylan Khor')

  return (
    <section data-stage className="relative flex min-h-[calc(100svh-3.5rem)] items-end px-4 pb-10 sm:px-8">
      <div
        data-globe="lost"
        {...dragHandlers}
        className="absolute left-1/2 top-[6svh] aspect-square w-[min(92vw,76svh)] -translate-x-1/2 cursor-grab touch-pan-y rounded-full active:cursor-grabbing"
      />
      <div className="relative z-10 mx-auto w-full max-w-[86rem]">
        <h1 className="font-display text-7xl font-bold leading-none sm:text-9xl">Off the map</h1>
        <p className="mt-4 text-muted">
          There is no page at <span className="break-all text-fg">{pathname}</span>.
        </p>
        <Link to="/" className="btn-primary mt-6">Go to the home page</Link>
      </div>
    </section>
  )
}
