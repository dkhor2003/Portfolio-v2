import { Link } from 'react-router-dom'
import resumeUrl from '../assets/Dylan_Resume.pdf'
import ThemeToggle from './ThemeToggle'

const item = 'inline-flex min-h-11 items-center px-2 transition-colors hover:text-accent sm:px-3'

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur-sm">
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-[90rem] items-center justify-between px-4 sm:px-8">
        <Link to="/" aria-label="Dylan Khor, home" className="inline-flex min-h-11 min-w-11 items-center font-display text-2xl font-bold">
          <span className="sm:hidden">DK</span>
          <span className="hidden sm:inline">Dylan Khor</span>
        </Link>
        <div className="flex items-center text-sm">
          <Link to="/#projects" className={item}>Work</Link>
          <Link to="/#skills" className={`${item} max-sm:hidden`}>Skills</Link>
          <Link to="/latte-art" className={`${item} max-sm:hidden`}>Latte art</Link>
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className={item}>Resume</a>
          <Link to="/#contact" className={item}>Contact</Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
