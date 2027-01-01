import { Vector3 } from 'three'
import landUrl from './land.bin?url'

const RAD = Math.PI / 180

/** Unit-sphere position. Longitude 0 faces the camera, north is up. */
export function toVector(lng: number, lat: number, radius = 1, out = new Vector3()) {
  const c = Math.cos(lat * RAD) * radius
  return out.set(c * Math.sin(lng * RAD), Math.sin(lat * RAD) * radius, c * Math.cos(lng * RAD))
}

/** Direction of the sun right now, in the globe's own coordinates. Good to a degree or two. */
export function sunDirection(now = new Date(), out = new Vector3()) {
  const day = (now.getTime() - Date.UTC(now.getUTCFullYear(), 0, 0)) / 864e5
  const hours = now.getUTCHours() + now.getUTCMinutes() / 60
  const declination = -23.44 * Math.cos(((2 * Math.PI) / 365) * (day + 10))
  return toVector(180 - hours * 15, declination, 1, out)
}

export interface Land {
  dots: Float32Array
  /** City light per dot, 0 to 1. */
  glow: Float32Array
  coast: Float32Array
}

/** Format written by scripts/build-land.mjs. */
export async function loadLand(): Promise<Land> {
  const response = await fetch(landUrl)
  if (!response.ok) throw new Error(`Land data: ${response.status}`)
  const raw = new Int16Array(await response.arrayBuffer())
  const [dotCount, segmentCount] = raw
  const dots = new Float32Array(dotCount * 3)
  const glow = new Float32Array(dotCount)
  const coast = new Float32Array(segmentCount * 6)
  const v = new Vector3()

  for (let i = 0; i < dotCount; i++) {
    const at = 2 + i * 3
    toVector(raw[at] / 100, raw[at + 1] / 100, 1, v).toArray(dots, i * 3)
    glow[i] = raw[at + 2] / 1000
  }
  for (let i = 0; i < segmentCount * 2; i++) {
    const at = 2 + dotCount * 3 + i * 2
    toVector(raw[at] / 100, raw[at + 1] / 100, 1, v).toArray(coast, i * 3)
  }
  return { dots, glow, coast }
}

/** Meridians and parallels every 15 degrees, as line segments. */
export function graticule() {
  const points: number[] = []
  const push = (lng: number, lat: number) => points.push(...toVector(lng, lat))
  for (let lng = 0; lng < 360; lng += 15)
    for (let lat = -75; lat < 75; lat += 3) push(lng, lat), push(lng, lat + 3)
  for (let lat = -75; lat <= 75; lat += 15)
    for (let lng = 0; lng < 360; lng += 3) push(lng, lat), push(lng + 3, lat)
  return new Float32Array(points)
}
