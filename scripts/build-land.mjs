// Bakes Natural Earth's 110m land (public domain) into src/globe/land.bin.
// Int16: [dots, segments, ...dots(lng*100, lat*100, glow 0-1000), ...segments(lng,lat,lng,lat)*100]
// Run: node scripts/build-land.mjs
import { writeFileSync } from 'node:fs'

const SOURCE =
  'https://raw.githubusercontent.com/martynafford/natural-earth-geojson/refs/heads/master/110m/physical/ne_110m_land.json'
const SAMPLES = 42_000
const DEG = Math.PI / 180

// Metro areas that light up at night: [lat, lng, brightness].
const CITIES = [
  [40.7, -74, 1], [42.4, -71.1, 0.8], [39.9, -75.2, 0.8], [38.9, -77, 0.9], [33.7, -84.4, 0.8], [25.8, -80.2, 0.8],
  [41.9, -87.6, 1], [42.3, -83, 0.8], [44.98, -93.3, 0.7], [41.6, -93.6, 0.8], [38.6, -90.2, 0.6], [39.1, -94.6, 0.6],
  [37.7, -97.3, 0.7], [32.8, -96.8, 0.9], [29.8, -95.4, 0.9], [39.7, -105, 0.7], [33.4, -112, 0.8], [36.2, -115.1, 0.7],
  [34, -118.2, 1], [37.8, -122.4, 0.9], [47.6, -122.3, 0.8], [49.3, -123.1, 0.6], [51, -114.1, 0.5], [43.7, -79.4, 0.9],
  [45.5, -73.6, 0.8], [19.4, -99.1, 1], [20.7, -103.3, 0.7], [25.7, -100.3, 0.7], [14.6, -90.5, 0.5], [23.1, -82.4, 0.5],
  [4.7, -74.1, 0.8], [10.5, -66.9, 0.7], [-12, -77, 0.8], [-0.2, -78.5, 0.5], [-33.4, -70.7, 0.8], [-34.6, -58.4, 1],
  [-23.5, -46.6, 1], [-22.9, -43.2, 0.9], [-19.9, -43.9, 0.7], [-15.8, -47.9, 0.6], [-12.9, -38.5, 0.6], [-8, -34.9, 0.6],
  [51.5, -0.1, 1], [53.5, -2.2, 0.8], [53.3, -6.3, 0.6], [48.9, 2.4, 1], [45.8, 4.8, 0.6], [40.4, -3.7, 0.9], [41.4, 2.2, 0.8],
  [38.7, -9.1, 0.7], [52.4, 4.9, 0.9], [50.8, 4.4, 0.8], [51.5, 7.2, 0.9], [52.5, 13.4, 0.9], [53.6, 10, 0.7], [48.1, 11.6, 0.8],
  [45.5, 9.2, 0.9], [41.9, 12.5, 0.8], [48.2, 16.4, 0.7], [47.5, 19, 0.7], [52.2, 21, 0.8], [44.4, 26.1, 0.6], [38, 23.7, 0.7],
  [55.7, 12.6, 0.6], [59.3, 18.1, 0.6], [59.9, 10.8, 0.5], [60.2, 24.9, 0.5], [59.9, 30.3, 0.8], [55.8, 37.6, 1], [50.5, 30.5, 0.7],
  [56.8, 60.6, 0.5], [55, 82.9, 0.5], [41, 29, 1], [39.9, 32.9, 0.7], [30, 31.2, 1], [33.6, -7.6, 0.7], [36.8, 3.1, 0.6],
  [32, 34.9, 0.8], [33.3, 44.4, 0.8], [35.7, 51.4, 0.9], [24.7, 46.7, 0.8], [25.2, 55.3, 0.9], [6.5, 3.4, 0.9], [5.6, -0.2, 0.6],
  [14.7, -17.4, 0.5], [9, 38.7, 0.5], [-1.3, 36.8, 0.6], [-4.3, 15.3, 0.6], [-26.2, 28, 0.9], [-33.9, 18.5, 0.6], [-29.9, 31, 0.6],
  [24.9, 67, 0.9], [31.5, 74.3, 0.9], [28.6, 77.2, 1], [19.1, 72.9, 1], [12.97, 77.6, 0.9], [13.1, 80.3, 0.8], [17.4, 78.5, 0.8],
  [22.6, 88.4, 0.9], [23.8, 90.4, 1], [6.9, 79.9, 0.5], [16.8, 96.2, 0.5], [13.8, 100.5, 1], [5.4, 100.3, 0.9], [3.1, 101.7, 0.9],
  [1.35, 103.8, 0.9], [-6.2, 106.8, 1], [-7.3, 112.7, 0.8], [10.8, 106.7, 0.9], [21, 105.8, 0.8], [14.6, 121, 1], [22.3, 114.2, 1],
  [23.1, 113.3, 1], [25, 121.5, 0.9], [31.2, 121.5, 1], [30.6, 114.3, 0.8], [29.6, 106.5, 0.8], [30.7, 104.1, 0.8], [34.3, 108.9, 0.7],
  [39.9, 116.4, 1], [41.8, 123.4, 0.7], [37.6, 127, 1], [35.2, 129.1, 0.8], [35.7, 139.7, 1], [34.7, 135.5, 1], [33.6, 130.4, 0.7],
  [43.1, 141.3, 0.6], [-33.9, 151.2, 0.9], [-37.8, 145, 0.9], [-27.5, 153, 0.7], [-32, 115.9, 0.6], [-36.8, 174.8, 0.6],
]

const inRing = (x, y, ring) => {
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]
    const [xj, yj] = ring[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

const unit = (lng, lat) => {
  const c = Math.cos(lat * DEG)
  return [c * Math.sin(lng * DEG), Math.sin(lat * DEG), c * Math.cos(lng * DEG)]
}
const cities = CITIES.map(([lat, lng, w]) => [...unit(lng, lat), w])
const glowAt = (lng, lat) => {
  const [x, y, z] = unit(lng, lat)
  let glow = 0
  for (const [cx, cy, cz, w] of cities) {
    const apart = Math.acos(Math.min(1, x * cx + y * cy + z * cz)) / DEG
    glow = Math.max(glow, w * Math.exp(-((apart / 1.6) ** 2)))
  }
  return glow
}

const land = await (await fetch(SOURCE)).json()
const polygons = land.features.flatMap(({ geometry: g }) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates))

// Fibonacci sphere: even spacing everywhere, so the poles do not clot the way a lat/lng grid does.
const dots = []
for (let i = 0; i < SAMPLES; i++) {
  const lat = Math.asin(1 - (2 * (i + 0.5)) / SAMPLES) / DEG
  const lng = ((i * 137.50776405) % 360) - 180
  if (polygons.some(([outer, ...holes]) => inRing(lng, lat, outer) && !holes.some((h) => inRing(lng, lat, h))))
    dots.push(lng * 100, lat * 100, glowAt(lng, lat) * 1000)
}

const segments = []
for (const ring of polygons.flat())
  for (let i = 1; i < ring.length; i++) {
    const [[x1, y1], [x2, y2]] = [ring[i - 1], ring[i]]
    // Skip the map's own seams: the antimeridian and the south edge.
    if ((Math.abs(x1) > 179.9 && Math.abs(x2) > 179.9) || (y1 < -89.9 && y2 < -89.9)) continue
    segments.push(x1 * 100, y1 * 100, x2 * 100, y2 * 100)
  }

const out = Int16Array.from([dots.length / 3, segments.length / 4, ...dots, ...segments].map(Math.round))
console.assert(out[0] > 9000 && out[0] < 15000, 'land should be about 29% of samples', out[0])
writeFileSync(new URL('../src/globe/land.bin', import.meta.url), new Uint8Array(out.buffer))
console.log(`${out[0]} dots, ${out[1]} segments, ${out.byteLength} bytes`)
