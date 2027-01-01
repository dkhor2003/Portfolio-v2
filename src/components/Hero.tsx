import resumeUrl from '../assets/Dylan_Resume.pdf'
import { dragHandlers } from '../globe/drag'
import LatteCup from './LatteCup'

const name = 'relative block text-[length:min(39vw,45svh)] leading-[0.8] wide:text-[length:min(28vw,45svh,60svh-6rem)]'

/** The globe's layer sits between the two words: behind KHOR, in front of DYLAN. */
export default function Hero() {
  return (
    <section data-stage className="relative flex min-h-[calc(100svh-3.5rem)] flex-col px-4 pb-8 pt-6 sm:px-8">
      <h1 className="mx-auto w-full max-w-[86rem] select-none font-display font-bold uppercase tracking-tight">
        <span className={`${name} z-0`}>Dylan </span>
        <span className={`${name} pointer-events-none z-10 mt-[11svh] text-right wide:mt-[3svh]`}>Khor</span>
      </h1>

      <div
        data-globe="home"
        {...dragHandlers}
        className="absolute left-1/2 top-[16svh] z-[8] aspect-square w-[min(64vw,40svh)] -translate-x-1/2 cursor-grab touch-pan-y rounded-full active:cursor-grabbing wide:left-[62%] wide:top-[61%] wide:w-[min(42vw,64svh)] wide:-translate-y-1/2"
      >
        <LatteCup />
      </div>

      <div className="z-10 mx-auto mt-auto w-full max-w-[86rem] pt-6 wide:absolute wide:inset-x-8 wide:bottom-6 lg:bottom-10 wide:w-auto wide:pt-0">
        <p className="font-display text-4xl font-semibold leading-none md:text-5xl wide:max-lg:text-3xl">Software Developer</p>
        <p className="mt-3 max-w-[24rem] leading-relaxed text-muted wide:max-lg:mt-2 wide:max-lg:max-w-[20rem] wide:max-lg:text-sm">
          Working across full stack, cloud, and edge devices. At Musco Lighting, and happy to talk.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary">See my work</a>
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-quiet">Open resume</a>
        </div>
      </div>
      <p className="absolute bottom-10 right-8 z-10 text-xs text-muted max-lg:hidden">Drag the globe to turn it</p>
    </section>
  )
}
