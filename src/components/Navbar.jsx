import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Menu, Shield, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { useAuth } from '../hooks/useAuth'

const NAV_LINKS = [
  { to: '/about',      label: 'About' },
  { to: '/skills',     label: 'Skills' },
  { to: '/services',   label: 'Services' },
  { to: '/projects',   label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/education',  label: 'Education' },
  { to: '/contact',    label: 'Contact' },
]

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()
  const { isAdmin } = useAuth()

  /* Close mobile menu on route change */
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  /* Close on Escape */
  useEffect(() => {
    if (!open) return
    const handler = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open])

  /* Focus trap for mobile menu */
  useFocusTrap(menuRef, open)

  const linkClass = (isActive) =>
    `font-body text-sm font-medium transition-colors duration-200 ${
      isActive
        ? 'text-accent dark:text-accent-soft'
        : 'text-ink-600 hover:text-accent dark:text-ink-300 dark:hover:text-accent-soft'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-ink-200/70 bg-[var(--bg)]/55 backdrop-blur-xl dark:border-ink-800/80">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() => navigate('/')}
          aria-label="Go to home"
          className="group flex items-center gap-2 font-display text-lg font-bold tracking-tight text-ink-950 transition-colors hover:text-accent dark:text-ink-50 dark:hover:text-accent-soft"
        >
          <img
            src="/images/photo_2026-12-07_11-01-11.jpg"
            alt=""
            className="h-10 w-10 rounded-full object-cover transition duration-500 group-hover:rotate-6 group-hover:scale-110"
            onError={(e) => { e.currentTarget.style.display = 'none' }}
          />
          <span>DA<span className="text-accent">.</span></span>
        </button>

        {/* Desktop links */}
        <ul className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to} className="relative">
              <NavLink
                to={link.to}
                className={({ isActive }) => linkClass(isActive)}
              >
                {link.label}
              </NavLink>
              <span
                className={`pointer-events-none absolute -bottom-1 left-0 h-px bg-accent transition-all duration-300 dark:bg-accent-soft ${
                  location.pathname === link.to ? 'w-full' : 'w-0'
                }`}
              />
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {isAdmin && (
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="hidden items-center gap-1.5 rounded-full border border-accent/30 px-3 py-1.5 font-body text-xs font-semibold text-accent transition hover:bg-accent hover:text-white md:inline-flex"
            >
              <Shield size={13} />
              Admin
            </button>
          )}
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-800 transition hover:border-accent/40 hover:text-accent md:hidden dark:border-ink-700 dark:text-ink-100 dark:hover:text-accent-soft"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="border-t border-ink-200 bg-[var(--bg)] px-5 py-6 md:hidden dark:border-ink-800"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `block w-full py-2 text-left font-display text-2xl font-semibold transition-colors ${
                      isActive
                        ? 'text-accent dark:text-accent-soft'
                        : 'text-ink-950 dark:text-ink-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            {isAdmin && (
              <li>
                <NavLink
                  to="/admin"
                  className="block w-full py-2 text-left font-display text-2xl font-semibold text-accent"
                >
                  Admin
                </NavLink>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  )
}
