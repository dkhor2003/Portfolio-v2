import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { image } from '../data/images'
import { projects } from '../data/projects'
import { NAV_HEIGHT } from '../globe/stages'
import { GitHubIcon } from './SocialIcons'

/** Extra scroll per project, in viewport heights. */
const SCREENS_PER_PROJECT = 0.45

/** The globe throws each project onto a screen as the visitor scrolls, or picks one from the list. */
export default function Projects() {
  const section = useRef<HTMLElement>(null)
  const pinned = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const project = projects[active]

  // Zero when the screen is too short to pin the section. The list still works then.
  const range = () => section.current!.offsetHeight - pinned.current!.offsetHeight
  const start = () => section.current!.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT

  // Layout effect, so the listener goes at the same moment as the refs it reads.
  useLayoutEffect(() => {
    const onScroll = () => {
      if (range() <= 0) return
      const at = Math.floor(((window.scrollY - start()) / range()) * projects.length)
      setActive(Math.min(projects.length - 1, Math.max(0, at)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const show = (i: number) => {
    setActive(i)
    // Instant, or a long jump would flick through every project on the way.
    if (range() > 0) window.scrollTo({ top: start() + ((i + 0.5) / projects.length) * range(), behavior: 'instant' })
  }

  return (
    <section
      id="projects"
      ref={section}
      data-stage
      className="relative tall:h-[calc(var(--screens)*100svh-3.5rem)]"
      style={{ '--screens': 1 + projects.length * SCREENS_PER_PROJECT } as CSSProperties}
    >
      <div ref={pinned} data-pinned className="z-10 overflow-hidden tall:sticky tall:top-14 tall:h-[calc(100svh-3.5rem)]">
        <div className="mx-auto flex h-full max-w-[90rem] flex-col px-4 pt-5 sm:px-8 lg:pt-8">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-1">
            <h2 className="section-title max-lg:text-4xl">Things I've built</h2>
            <div role="group" aria-label="Choose a project" className="flex gap-2 text-xs max-sm:w-full max-sm:justify-between sm:gap-6 sm:text-sm">
              {projects.map(({ name }, i) => (
                <button
                  key={name}
                  type="button"
                  aria-current={i === active}
                  onClick={() => show(i)}
                  className="min-h-11 border-b-2 border-transparent text-muted transition-colors hover:text-fg aria-[current=true]:border-accent aria-[current=true]:text-fg"
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          {/* Narrow screens put the words on top, so the beam never crosses them. */}
          <div className="mt-4 flex flex-1 flex-col justify-between gap-5 pb-[11svh] lg:mt-8 lg:grid lg:flex-none lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-x-12 lg:pb-0">
            <div key={project.name} className="motion-safe:animate-[show_.35s_both] lg:order-2">
              <h3 className="font-display text-xl font-semibold leading-tight text-balance sm:text-3xl lg:text-4xl lg:leading-[1.05]">
                {project.title}
              </h3>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted sm:text-base sm:leading-relaxed lg:mt-4">
                {project.description}
              </p>
              <p className="mt-2 text-sm lg:mt-4">{project.stack.join(', ')}</p>
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-quiet mt-3 lg:mt-6">
                <GitHubIcon className="h-4 w-4" /> View code
              </a>
            </div>

            <div className="relative">
              <div
                data-beam-target="projects"
                className="relative h-[22svh] min-h-32 overflow-hidden rounded-md border border-accent/60 bg-card sm:h-[36svh] lg:h-[46svh]"
              >
                {projects.map((p, i) => (
                  <div key={p.name} aria-hidden={i !== active} className={`absolute inset-0 ${i === active ? 'animate-project' : 'invisible'}`}>
                    {p.image ? (
                      <img src={image(p.image)} alt={`${p.title}, screenshot`} className="h-full w-full object-contain p-2" />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                        <span className="font-display text-[length:min(12svh,9rem)] font-bold leading-[0.85] text-accent lg:text-[length:min(22svh,11rem)]">
                          {p.headline!.figure}
                        </span>
                        <span className="mt-3 max-w-xs text-sm text-muted">{p.headline!.caption}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div
                data-globe="projects"
                className="pointer-events-none absolute left-1/2 top-[calc(100%+6svh)] aspect-square w-[130vw] -translate-x-1/2 lg:top-[calc(100%+11svh)] lg:w-[min(52vw,96svh)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
