import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  DoubleSide,
  Group,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  Quaternion,
  ShaderMaterial,
  TubeGeometry,
  Vector3,
} from 'three'
import portrait from '../assets/about/dylan.webp'
import { graticule, loadLand, sunDirection, toVector, type Land } from './geo'
import * as glsl from './shaders'
import { drag } from './drag'
import { FLIGHTS, heightAt, locate, measureStages, PLACES, type Stage } from './stages'

const RAD = Math.PI / 180
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/* One set of uniforms, shared by every material, so a theme change or the sun moving is one write. */
const shared = {
  uSun: { value: sunDirection() },
  uSize: { value: 3 },
  uOcean: { value: new Color() },
  uNight: { value: new Color() },
  uHalo: { value: 0 },
  uLand: { value: new Color() },
  uCity: { value: new Color() },
}

const pinMaterial = new MeshBasicMaterial({ side: DoubleSide })
pinMaterial.color = shared.uCity.value

function readTheme() {
  const css = getComputedStyle(document.documentElement)
  const read = (name: string) => css.getPropertyValue(name).trim().split(/\s+/).map((c) => Number(c) / 255)
  shared.uOcean.value.fromArray(read('--ocean'))
  shared.uNight.value.fromArray(read('--ocean-night'))
  shared.uHalo.value = Number(css.getPropertyValue('--halo'))
  shared.uLand.value.fromArray(read('--land'))
  shared.uCity.value.fromArray(read('--city'))
}

const material = (vertexShader: string, fragmentShader: string, own: ShaderMaterial['uniforms'] = {}) =>
  new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { ...shared, ...own },
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
  })

const positions = (array: Float32Array) => new BufferGeometry().setAttribute('position', new BufferAttribute(array, 3))

/** A paper dart, nose along +z. */
const dart = positions(
  new Float32Array([0, 0, 0.05, -0.028, 0, -0.03, 0, 0.004, -0.018, 0, 0, 0.05, 0.028, 0, -0.03, 0, 0.004, -0.018]),
)

const flights = FLIGHTS.map(({ from, to, bulge }) => {
  const [a, b] = [PLACES[from], PLACES[to]]
  const points = Array.from({ length: 65 }, (_, i) => {
    const t = i / 64
    const arch = Math.sin(t * Math.PI)
    return toVector(lerp(a.lng, b.lng, t), lerp(a.lat, b.lat, t) + bulge * arch, 1.004 + 0.1 * arch)
  })
  const curve = new CatmullRomCurve3(points)
  return {
    from,
    to,
    curve,
    geometry: new TubeGeometry(curve, 128, 0.0045, 5),
    trail: material(glsl.planeVertex, glsl.trailFragment, { uHead: { value: 0 }, uOpacity: { value: 1 } }),
  }
})

function useLandObjects(land: Land) {
  return useMemo(() => {
    // Opaque, so it is drawn first and hides whatever is on the far side.
    const ocean = material(glsl.oceanVertex, glsl.oceanFragment)
    ocean.transparent = false
    ocean.depthWrite = true
    const dots = positions(land.dots).setAttribute('glow', new BufferAttribute(land.glow, 1))
    return {
      dots,
      coast: positions(land.coast),
      grid: positions(graticule()),
      ocean,
      dotMaterial: material(glsl.surfaceVertex, glsl.dotFragment),
      coastMaterial: material(glsl.surfaceVertex, glsl.lineFragment, { uOpacity: { value: 0.55 } }),
      gridMaterial: material(glsl.surfaceVertex, glsl.lineFragment, { uOpacity: { value: 0.13 } }),
      halo: material(glsl.planeVertex, glsl.haloFragment),
      beam: material(glsl.planeVertex, glsl.beamFragment, { uOpacity: { value: 0 } }),
    }
  }, [land])
}

function Scene({ land, marker }: { land: Land; marker: React.RefObject<HTMLDivElement> }) {
  const objects = useLandObjects(land)
  const globe = useRef<Group>(null!)
  const surface = useRef<Group>(null!)
  const beam = useRef<Mesh>(null!)
  const plane = useRef<Mesh>(null!)
  const stages = useRef<Stage[]>([])
  const scroll = useRef<number | null>(null)
  const size = useThree((s) => s.size)
  const dpr = useThree((s) => s.viewport.dpr)

  useEffect(() => {
    const measure = () => (stages.current = measureStages())
    measure()
    readTheme()
    // Catches route changes, late fonts and images as well as window resizes.
    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    const swaps = new MutationObserver(measure)
    swaps.observe(document.getElementById('main')!, { childList: true })
    const sun = window.setInterval(() => sunDirection(new Date(), shared.uSun.value), 60_000)
    window.addEventListener('themechange', readTheme)
    document.documentElement.dataset.globe = 'ready'
    return () => {
      observer.disconnect()
      swaps.disconnect()
      window.clearInterval(sun)
      window.removeEventListener('themechange', readTheme)
    }
  }, [size])

  const scratch = useMemo(() => ({ at: new Vector3(), ahead: new Vector3(), side: new Vector3(), up: new Vector3(), basis: new Matrix4() }), [])

  useFrame(({ clock }, delta) => {
    globe.current.visible = stages.current.length > 0
    beam.current.visible = false
    if (!stages.current.length) {
      marker.current!.style.opacity = '0'
      return
    }

    const still = reducedMotion.matches
    const target = window.scrollY
    scroll.current =
      scroll.current === null || still ? target : lerp(scroll.current, target, 1 - Math.exp(-delta / 0.09))
    const { from, to, held, ...move } = locate(stages.current, scroll.current)
    const t = still ? Math.round(move.t) : move.t

    /* Place it. One unit is one pixel, so the globe lands exactly on its box. */
    const x = lerp(from.x, to.x, t)
    const y = lerp(heightAt(from, scroll.current), heightAt(to, scroll.current), t)
    const r = lerp(from.r, to.r, t)
    globe.current.position.set(x - size.width / 2, size.height / 2 - y, 0)
    globe.current.scale.setScalar(r)
    shared.uSize.value = Math.min(5.2, Math.max(1.7, r * 0.0088)) * dpr

    /* Turn it. */
    if (!drag.active) {
      const settle = Math.exp(-delta / 1.4)
      drag.lng *= settle
      drag.lat *= settle
    }
    const sway = still ? 0 : Math.sin(clock.elapsedTime * 0.16) * lerp(from.sway ?? 0, to.sway ?? 0, t)
    const turned = (from.turn ?? 0) * (from === to ? held : from.end > from.start ? 1 : 0) * (1 - t)
    const lng = lerp(from.lng, to.lng, t) + turned + sway + drag.lng
    const lat = lerp(from.lat, to.lat, t) + drag.lat
    surface.current.rotation.set(lat * RAD, -lng * RAD, 0)

    /* Fly. */
    plane.current.visible = false
    for (const flight of flights) {
      const leg = stages.current.findIndex((s) => s.name === flight.from)
      const now = stages.current.indexOf(from)
      const flying = from.name === flight.from && to.name === flight.to
      const head = leg < 0 ? 0 : flying ? t : now > leg ? 1 : 0
      flight.trail.uniforms.uHead.value = head
      flight.trail.uniforms.uOpacity.value = flying || now === leg + 1 ? 1 : 0.35
      if (!flying || head <= 0 || head >= 1) continue
      const { at, ahead, side, up, basis } = scratch
      flight.curve.getPointAt(head, at)
      flight.curve.getTangentAt(head, ahead)
      plane.current.visible = true
      plane.current.position.copy(at)
      up.copy(at).normalize()
      side.crossVectors(up, ahead).normalize()
      plane.current.quaternion.setFromRotationMatrix(basis.makeBasis(side, up, ahead))
    }

    /* Project. */
    const power = lerp(from.beam ?? 0, to.beam ?? 0, t)
    const lit = from.beam ? from : to
    const foot = y - r
    if (power > 0.01 && foot > lit.beamTop) {
      beam.current.visible = true
      beam.current.position.set(x - size.width / 2, size.height / 2 - (foot + lit.beamTop) / 2, r + 1)
      beam.current.scale.set(lit.beamWidth, foot - lit.beamTop, 1)
      objects.beam.uniforms.uOpacity.value = power * power
    }

    /* Portrait pinned to Iowa, in the hero only. */
    const home = from.name === 'home' ? 1 - t : 0
    toVector(PLACES.iowa.lng - lng, PLACES.iowa.lat, 1, scratch.at).applyAxisAngle(X, lat * RAD)
    marker.current!.style.opacity = String(Math.max(0, home * 3 - 2) * Math.min(1, Math.max(0, scratch.at.z * 5)))
    marker.current!.style.transform = `translate(${x + scratch.at.x * r}px, ${y - scratch.at.y * r}px)`
  })

  return (
    <>
      <group ref={globe} visible={false}>
        <mesh material={objects.halo} position-z={-1} renderOrder={-1}>
          <planeGeometry args={[2.6, 2.6]} />
        </mesh>
        <group ref={surface}>
          <mesh material={objects.ocean} scale={0.997}>
            <sphereGeometry args={[1, 96, 64]} />
          </mesh>
          <lineSegments geometry={objects.grid} material={objects.gridMaterial} />
          <lineSegments geometry={objects.coast} material={objects.coastMaterial} />
          <points geometry={objects.dots} material={objects.dotMaterial} />
          {flights.map(({ to, geometry, trail }) => (
            <mesh key={to} geometry={geometry} material={trail} />
          ))}
          <mesh ref={plane} geometry={dart} visible={false}>
            <meshBasicMaterial color="#fff" side={DoubleSide} />
          </mesh>
          {Object.entries(PLACES).map(([name, { lng, lat }]) => (
            <mesh key={name} position={toVector(lng, lat, 1.004)} quaternion={new Quaternion().setFromUnitVectors(Z, toVector(lng, lat))} material={pinMaterial}>
              <ringGeometry args={[0.014, 0.022, 32]} />
            </mesh>
          ))}
        </group>
      </group>
      <mesh ref={beam} material={objects.beam} visible={false}>
        <planeGeometry />
      </mesh>
    </>
  )
}

const X = new Vector3(1, 0, 0)
const Z = new Vector3(0, 0, 1)

const iowaTime = () =>
  new Date().toLocaleTimeString('en-US', { timeZone: 'America/Chicago', hour: 'numeric', minute: '2-digit' })

/**
 * The one globe, on a fixed layer behind every page. Sections mark where it
 * should rest with `data-globe`; see stages.ts.
 */
export default function Globe() {
  const [land, setLand] = useState<Land | null>(null)
  const [time, setTime] = useState(iowaTime)
  const marker = useRef<HTMLDivElement>(null)

  useEffect(() => {
    loadLand().then(setLand, (error) => {
      console.warn('Globe unavailable:', error)
      document.documentElement.dataset.globe = 'none'
    })
    const clock = window.setInterval(() => setTime(iowaTime()), 15_000)
    return () => window.clearInterval(clock)
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[5] h-lvh w-full">
      {land && (
        <Canvas
          orthographic
          flat
          linear
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 3000], near: 1, far: 6000, zoom: 1 }}
          style={{ pointerEvents: 'none' }}
        >
          <Scene land={land} marker={marker} />
        </Canvas>
      )}
      <div ref={marker} className="absolute left-0 top-0 opacity-0">
        <div className="absolute bottom-3 left-0 flex -translate-x-7 items-center gap-2 whitespace-nowrap">
          <img src={portrait} alt="" className="h-11 w-11 rounded-full lg:h-14 lg:w-14 border-2 border-accent bg-card object-cover" />
          <span className="rounded bg-ink/80 px-2 py-1 text-xs leading-snug text-fg">
            Iowa
            <br />
            {time}
          </span>
        </div>
      </div>
    </div>
  )
}
