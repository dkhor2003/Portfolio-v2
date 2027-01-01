import { Link } from 'react-router-dom'
import { socialLinks } from './SocialIcons'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-ink/80 text-sm text-muted">
      <div className="mx-auto flex max-w-[90rem] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-5 sm:px-8">
        <span>© {new Date().getFullYear()} Dylan Khor. Built with too much coffee.</span>
        <div className="-mx-3 flex items-center">
          <Link to="/latte-art" className="inline-flex min-h-11 items-center px-3 transition-colors hover:text-accent">
            Latte art
          </Link>
          {socialLinks.map(({ name, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="grid h-11 w-11 place-items-center transition-colors hover:text-accent"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
