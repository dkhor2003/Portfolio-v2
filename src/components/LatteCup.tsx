/** Fills up where the globe is about to be. Hidden by CSS once `data-globe` is set on <html>. */
export default function LatteCup() {
  return (
    <div aria-hidden className="latte-cup absolute inset-0 grid place-items-center">
      <div className="relative h-16 w-16">
        {[14, 29, 44].map((left, i) => (
          <span
            key={left}
            className="absolute -top-5 h-4 w-1.5 animate-steamRise rounded-full bg-muted"
            style={{ left, animationDelay: `${i * 0.4}s` }}
          />
        ))}
        <div className="h-full overflow-hidden rounded-b-3xl border-[3px] border-t-0 border-fg">
          <div className="mt-[30%] h-[70%] origin-bottom animate-fillCup bg-accent" />
        </div>
        <div className="absolute -right-4 top-3 h-7 w-4 rounded-r-xl border-[3px] border-l-0 border-fg" />
      </div>
    </div>
  )
}
