import { lazy, Suspense, useEffect, useRef } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import Nav from './components/Nav'
import Globe from './globe'
import Home from './pages/Home'

const LatteArt = lazy(() => import('./pages/LatteArt'))
const NotFound = lazy(() => import('./pages/NotFound'))

/** Scrolls to a link's #section, or to the top of a new page. Back and forward are left to the browser. */
function useScrollToTarget(main: React.RefObject<HTMLElement>) {
  const { pathname, hash, key } = useLocation()
  const navigation = useNavigationType()
  const shown = useRef(pathname)

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else if (navigation !== 'POP') window.scrollTo({ top: 0, behavior: shown.current === pathname ? 'smooth' : 'instant' })

    if (shown.current !== pathname) main.current?.focus({ preventScroll: true })
    shown.current = pathname
  }, [pathname, hash, key, navigation, main])
}

export default function App() {
  const main = useRef<HTMLElement>(null)
  useScrollToTarget(main)

  return (
    <div className="min-h-screen bg-ink font-body text-fg antialiased">
      <a href="#main" className="btn-primary fixed left-4 top-2 z-50 -translate-y-20 focus:translate-y-0">
        Skip to content
      </a>
      <Nav />
      <Globe />
      <main id="main" ref={main} tabIndex={-1} className="overflow-x-clip outline-none">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/latte-art" element={<LatteArt />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  )
}
