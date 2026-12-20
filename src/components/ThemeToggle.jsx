import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle({ theme, toggleTheme }) {
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 bg-white/70 text-ink-800 transition hover:rotate-12 hover:border-accent/40 hover:text-accent dark:border-ink-700 dark:bg-ink-900/70 dark:text-ink-100 dark:hover:border-accent-soft/50 dark:hover:text-accent-soft"
    >
      {isDark ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />}
    </button>
  )
}
