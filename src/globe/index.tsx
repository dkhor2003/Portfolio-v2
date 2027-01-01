import { lazy, Suspense, type ComponentType } from 'react'

const giveUp = (): { default: ComponentType } => {
  document.documentElement.dataset.globe = 'none'
  return { default: () => null }
}

const hasWebGL = () => !!document.createElement('canvas').getContext('webgl2')

// Three.js arrives after the text has painted. Without WebGL, or if the chunk fails, the page carries on without it.
const Globe = lazy<ComponentType>(() => (hasWebGL() ? import('./Globe').catch(giveUp) : Promise.resolve(giveUp())))

export default function GlobeLayer() {
  return (
    <Suspense fallback={null}>
      <Globe />
    </Suspense>
  )
}
