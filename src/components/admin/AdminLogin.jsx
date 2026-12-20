import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Lock, LogIn, Shield } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'

export default function AdminLogin() {
  const { login, isAdmin } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/admin'

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (isAdmin) {
    return <Navigate to="/admin" replace />
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const ok = login(username, password)
    if (!ok) {
      setError('Invalid admin credentials.')
      return
    }
    navigate(from, { replace: true })
  }

  return (
    <section className="relative flex min-h-[calc(100svh-8rem)] items-center justify-center px-5 py-16 md:px-8">

      <motion.div
        initial={{ opacity: 0, y: 24, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto w-full max-w-md"
        style={{ transformPerspective: 1000 }}
      >
        <div className="glass-3d card-3d overflow-hidden rounded-3xl p-8">
          <div className="mb-6 flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/15 text-accent">
              <Shield size={20} />
            </span>
            <div>
              <p className="section-eyebrow mb-0">Admin</p>
              <h1 className="font-display text-2xl font-bold text-ink-950 dark:text-ink-50">
                Dashboard access
              </h1>
            </div>
          </div>

          <p className="mb-6 font-body text-sm text-ink-600 dark:text-ink-300">
            Adding and editing projects is limited to the admin role.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-user" className="field-label">Username</label>
              <input
                id="admin-user"
                autoComplete="username"
                value={username}
                onChange={(e) => { setUsername(e.target.value); setError('') }}
                className="field-input"
              />
            </div>
            <div>
              <label htmlFor="admin-pass" className="field-label">Password</label>
              <input
                id="admin-pass"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError('') }}
                className="field-input"
              />
            </div>
            {error && (
              <p role="alert" className="font-body text-sm text-red-500">{error}</p>
            )}
            <button type="submit" className="btn-primary w-full justify-center">
              <LogIn size={16} />
              Sign in
            </button>
          </form>

          <p className="mt-5 inline-flex items-center gap-2 font-body text-xs text-ink-400">
            <Lock size={12} />
            Session lasts until you close this tab.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
