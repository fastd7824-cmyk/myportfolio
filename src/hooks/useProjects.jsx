import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { projects as defaultProjects } from '../data/projects'
import { useAuth } from './useAuth'

const STORAGE_KEY = 'portfolio-user-projects'

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

const ProjectsContext = createContext(null)

export function ProjectsProvider({ children }) {
  const { isAdmin } = useAuth()
  const [userProjects, setUserProjects] = useState(loadFromStorage)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userProjects))
  }, [userProjects])

  const addProject = (data) => {
    if (!isAdmin) return null
    const project = {
      ...data,
      id: Date.now(),
      userAdded: true,
    }
    setUserProjects((prev) => [project, ...prev])
    return project
  }

  const updateProject = (id, data) => {
    if (!isAdmin) return
    setUserProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...data, id, userAdded: true } : p)),
    )
  }

  const removeProject = (id) => {
    if (!isAdmin) return
    setUserProjects((prev) => prev.filter((p) => p.id !== id))
  }

  const allProjects = useMemo(
    () => [...userProjects, ...defaultProjects],
    [userProjects],
  )

  const value = useMemo(
    () => ({
      allProjects,
      userProjects,
      addProject,
      updateProject,
      removeProject,
      canManage: isAdmin,
    }),
    [allProjects, userProjects, isAdmin],
  )

  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>
}

export function useProjects() {
  const ctx = useContext(ProjectsContext)
  if (!ctx) throw new Error('useProjects must be used within ProjectsProvider')
  return ctx
}
