import { useState } from 'react'
import { projects } from '../data/projects'
import { skillGroups } from '../data/skills'

export default function Skills() {
  const [picked, setPicked] = useState<string | null>(null)
  const used = projects.find((p) => p.name === picked)?.stack

  return (
    <section id="skills" data-stage className="relative z-10 mx-auto max-w-[90rem] px-4 py-20 sm:px-8 lg:py-28">
      {/* Below the fold, so the globe drops out of the way of the reading. */}
      <div data-globe="skills" className="pointer-events-none absolute left-1/2 top-[calc(100%+10svh)] aspect-square w-[60svh] -translate-x-1/2" />

      <h2 className="section-title">What I work with</h2>

      <div role="group" aria-label="Highlight the skills used in a project" className="mt-6 flex flex-wrap items-center gap-2 text-sm">
        <span className="mr-1 text-muted">Used in</span>
        {projects.map(({ name }) => (
          <button
            key={name}
            type="button"
            aria-pressed={picked === name}
            onClick={() => setPicked(picked === name ? null : name)}
            className="min-h-11 rounded-md border border-line px-3.5 transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-ink"
          >
            {name}
          </button>
        ))}
      </div>

      <dl className="mt-10 border-b border-line">
        {skillGroups.map(({ title, skills }) => (
          <div key={title} className="grid gap-x-8 gap-y-2 border-t border-line py-5 lg:grid-cols-[17rem_1fr]">
            <dt className="text-sm leading-8 text-muted">{title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-6 gap-y-1 font-display text-2xl font-semibold">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className={`transition-colors ${used ? (used.includes(skill) ? 'text-accent underline underline-offset-4' : 'text-muted/60') : ''}`}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
