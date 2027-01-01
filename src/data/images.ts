/** Every photo under src/assets, by file name, e.g. `image('penang.webp')`. */
const files = import.meta.glob<string>('../assets/{about,food,projects}/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

const byName = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop()!, url]))

export function image(name: string) {
  if (!byName[name]) throw new Error(`No image called ${name} in src/assets`)
  return byName[name]
}
