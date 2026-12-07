import { Mail } from 'lucide-react'
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {

  return (
    <footer className="border-t border-zinc-900 bg-zinc-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-medium text-zinc-200">{PERSONAL_INFO.name}</p>
          <p className="mt-1 text-xs text-zinc-500">
            {PERSONAL_INFO.role} &middot; {CURRENT_YEAR}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs text-zinc-400 transition-colors hover:text-zinc-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Send email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/70 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PERSONAL_INFO.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/70 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
          >
            <GitHubIcon className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PERSONAL_INFO.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/70 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
          >
            <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
