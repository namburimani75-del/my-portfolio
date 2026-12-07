import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, Terminal, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio'
import { ResumeButton } from './ResumeButton'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const closeMobileMenu = () => setMobileOpen(false)

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? 'border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md'
          : 'border-b border-transparent bg-zinc-950/60 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-indigo-400 transition-colors group-hover:border-indigo-500/50 group-hover:text-indigo-300">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">{PERSONAL_INFO.name}</span>
          <span className="sm:hidden">{PERSONAL_INFO.initials}</span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-zinc-900/70 hover:text-zinc-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ResumeButton variant="compact" showHelperText={false} />
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-200 transition-colors hover:bg-zinc-800 md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-b border-zinc-800 bg-zinc-950/95 px-4 pb-6 pt-3 backdrop-blur-lg md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 border-t border-zinc-800/80 pt-4">
              <ResumeButton variant="secondary" className="w-full" />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

