/**
 * Where the globe rests, and what it faces, for each `<div data-globe="name">`
 * on the page. The box sets position and size, so layout stays in the markup.
 * Each box lives in a `[data-stage]` section that the globe parks over.
 *
 * Longitudes run on past 180 so that every move turns the intended way.
 */
export interface View {
  lng: number
  lat: number
  /** Degrees of idle drift either side of `lng`. */
  sway?: number
  /** Degrees turned while the visitor scrolls through a tall stage. */
  turn?: number
  /** Strength of the projector beam. */
  beam?: number
}

export const PLACES = {
  wichita: { lng: -97.33, lat: 37.69 },
  penang: { lng: 100.33 - 360, lat: 5.41 },
  iowa: { lng: -93.65, lat: 41.8 },
}

const VIEWS: Record<string, View> = {
  home: { lng: -80, lat: 24, sway: 26 },
  wichita: { lng: PLACES.wichita.lng, lat: 28 },
  penang: { lng: PLACES.penang.lng, lat: 8 },
  iowa: { ...PLACES.iowa, lat: 38 },
  skills: { lng: -60, lat: 30 },
  projects: { lng: -40, lat: 42, turn: 250, beam: 1 },
  contact: { lng: 265, lat: -12, sway: 20 },
  lost: { lng: -150, lat: 5, sway: 60 },
}

/** The two flights, flown while the page travels between these stages. */
export const FLIGHTS = [
  { from: 'wichita', to: 'penang', bulge: 34 },
  { from: 'penang', to: 'iowa', bulge: 14 },
] as const

export const NAV_HEIGHT = 56

export interface Stage extends View {
  name: string
  /** Scroll range over which the globe belongs to this stage alone. */
  start: number
  end: number
  /** Holds still through that range, rather than scrolling with the page. */
  pinned: boolean
  /** Centre and radius in viewport pixels, as the range starts. */
  x: number
  y: number
  r: number
  /** Projector target: top of the beam and its width there. */
  beamTop: number
  beamWidth: number
}

export function measureStages(): Stage[] {
  return [...document.querySelectorAll<HTMLElement>('#main [data-globe]')].map((box) => {
    const name = box.dataset.globe!
    const section = box.closest('[data-stage]')!.getBoundingClientRect()
    const sticky = box.closest('[data-pinned]')?.getBoundingClientRect()
    const origin = (sticky ?? section).top - NAV_HEIGHT
    const rect = box.getBoundingClientRect()
    const screen = document.querySelector(`[data-beam-target="${name}"]`)?.getBoundingClientRect()
    const start = Math.max(0, section.top + window.scrollY - NAV_HEIGHT)
    const room = sticky?.height ?? window.innerHeight - NAV_HEIGHT
    return {
      name,
      ...VIEWS[name],
      start,
      end: start + Math.max(0, section.height - room),
      pinned: !!sticky,
      x: rect.left + rect.width / 2,
      y: rect.top - origin + rect.height / 2,
      r: rect.width / 2,
      beamTop: screen ? screen.bottom - origin : 0,
      beamWidth: screen?.width ?? 0,
    }
  })
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (v: number) => v * v * (3 - 2 * v)

/** Height of a stage's globe on screen, at a scroll position. */
export const heightAt = (stage: Stage, scroll: number) =>
  stage.pinned ? stage.y : stage.y - Math.min(stage.end - stage.start, Math.max(0, scroll - stage.start))

/** The two stages either side of a scroll position, and how far the globe is between them. */
export function locate(stages: Stage[], scroll: number) {
  let i = stages.findIndex((s) => scroll <= s.end)
  if (i < 0) i = stages.length - 1
  const to = stages[i]
  const from = stages[i - 1] ?? to
  if (scroll >= to.start || from === to)
    return { from: to, to, t: 0, held: clamp01((scroll - to.start) / Math.max(1, to.end - to.start)) }
  const raw = (scroll - from.end) / Math.max(1, to.start - from.end)
  // Dwell at both ends, so a stop feels like a stop.
  return { from, to, t: smooth(clamp01((raw - 0.12) / 0.76)), held: 0 }
}
