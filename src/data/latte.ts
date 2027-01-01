/** Every photo in assets/latte_art. Drop a new pour in the folder and it shows up. */
const files = import.meta.glob<string>('../assets/latte_art/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

/** "Image (2)" has to sort before "Image (10)". */
const { compare } = new Intl.Collator(undefined, { numeric: true })

export const pours = Object.keys(files)
  .sort(compare)
  .map((path) => files[path])
