import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'
import { useNavigate } from 'react-router-dom'

const CURRENT_YEAR = new Date().getFullYear()

const socials = [
  {
    href: 'https://github.com/dejamachadamu',
    label: 'GitHub — dejamachadamu',
    icon: GithubIcon,
  },
  {
    href: 'https://linkedin.com/in/dejamachadamu',
    label: 'LinkedIn — dejamachadamu',
    icon: LinkedinIcon,
  },
  {
    href: 'mailto:dejamachadamu@gmail.com',
    label: 'Email — dejamachadamu@gmail.com',
    icon: Mail,
  },
]

export default function Footer() {
  const navigate = useNavigate()

  return (
    <footer className="relative z-10 border-t border-ink-200/70 bg-[var(--bg)]/55 py-10 backdrop-blur-md dark:border-ink-800/80">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center md:px-8">
        <div>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="font-display text-lg font-bold text-ink-950 transition-colors hover:text-accent dark:text-ink-50 dark:hover:text-accent-soft"
          >
            Dejamach Adamu<span className="text-accent">.</span>
          </button>
          <p className="mt-1 font-body text-sm text-ink-500 dark:text-ink-400">
            {`© ${CURRENT_YEAR} · Software Engineering Student`}
            {' · '}
            <button
              type="button"
              onClick={() => navigate('/admin/login')}
              className="text-ink-400 transition hover:text-accent dark:hover:text-accent-soft"
            >
              Admin
            </button>
          </p>
        </div>

        <ul className="flex items-center gap-3">
          {socials.map(({ href, label, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent dark:border-ink-700 dark:text-ink-200 dark:hover:text-accent-soft"
              >
                <Icon size={18} strokeWidth={1.75} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

