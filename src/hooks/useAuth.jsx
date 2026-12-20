import { createContext, useContext, useMemo, useState } from 'react'

const AUTH_KEY = 'portfolio-admin-session'

const ADMIN_USER = 'admin'
const ADMIN_PASS = 'adamu2026'

const AuthContext = createContext(null)

function readSession() {
  try {
    return sessionStorage.getItem(AUTH_KEY) === '1'
  } catch {
    return false
  }
}

export function AuthProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(readSession)

  const login = (username, password) => {
    const ok =
      username.trim().toLowerCase() === ADMIN_USER &&
      password === ADMIN_PASS
    if (!ok) return false
    sessionStorage.setItem(AUTH_KEY, '1')
    setIsAdmin(true)
    return true
  }

  const logout = () => {
    sessionStorage.removeItem(AUTH_KEY)
    setIsAdmin(false)
  }

  const value = useMemo(() => ({ isAdmin, login, logout }), [isAdmin])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
