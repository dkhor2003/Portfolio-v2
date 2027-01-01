import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'

/** Night is the default; index.html applies a stored choice before first paint. */
export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const next = dark ? 'day' : 'night'

  const toggle = () => {
    const root = document.documentElement
    root.classList.toggle('dark', !dark)
    root.style.colorScheme = dark ? 'light' : 'dark'
    try {
      localStorage.setItem('theme', dark ? 'light' : 'dark')
    } catch {
      /* private mode: the choice just will not persist */
    }
    // The globe is drawn in WebGL and has to re-read its colours.
    window.dispatchEvent(new Event('themechange'))
    setDark(!dark)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className="grid h-11 w-11 place-items-center rounded-md text-muted transition-colors hover:text-accent"
    >
      {dark ? <Moon className="h-[18px] w-[18px]" /> : <Sun className="h-[18px] w-[18px]" />}
    </button>
  )
}
