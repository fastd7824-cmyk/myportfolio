import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar         from './components/Navbar'
import Hero           from './components/Hero'
import About          from './components/About'
import Skills         from './components/Skills'
import Services       from './components/Services'
import Projects       from './components/Projects'
import Experience     from './components/Experience'
import Education      from './components/Education'
import Contact        from './components/Contact'
import Footer         from './components/Footer'
import ScrollToTop    from './components/ScrollToTop'
import CustomCursor   from './components/CustomCursor'
import PageTransition from './components/PageTransition'
import ProtectedRoute from './components/ProtectedRoute'
import AdminLogin     from './components/admin/AdminLogin'
import AdminDashboard from './components/admin/AdminDashboard'
import { AuthProvider }     from './hooks/useAuth'
import { ProjectsProvider } from './hooks/useProjects'
import { useTheme }   from './hooks/useTheme'
import './App.css'

function Page({ children }) {
  return (
    <div className="flex min-h-[calc(100svh-8rem)] flex-col">
      {children}
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <PageTransition key={location.pathname}>
        <Routes location={location}>
          <Route path="/"           element={<Hero />} />
          <Route path="/about"      element={<Page><About /></Page>} />
          <Route path="/skills"     element={<Page><Skills /></Page>} />
          <Route path="/services"   element={<Page><Services /></Page>} />
          <Route path="/projects"   element={<Page><Projects /></Page>} />
          <Route path="/experience" element={<Page><Experience /></Page>} />
          <Route path="/education"  element={<Page><Education /></Page>} />
          <Route path="/contact"    element={<Page><Contact /></Page>} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <Page><AdminDashboard /></Page>
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PageTransition>
    </AnimatePresence>
  )
}

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <AuthProvider>
      <ProjectsProvider>
        <BrowserRouter>
          <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[var(--bg)]/70 text-[var(--text)]">
            <a href="#main-content" className="skip-link">
              Skip to content
            </a>

            <CustomCursor />
            <Navbar theme={theme} toggleTheme={toggleTheme} />

            <main id="main-content" className="relative z-10 flex-1">
              <AnimatedRoutes />
            </main>

            <Footer />
            <ScrollToTop />
          </div>
        </BrowserRouter>
      </ProjectsProvider>
    </AuthProvider>
  )
}

