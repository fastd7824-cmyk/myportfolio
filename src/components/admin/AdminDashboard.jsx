import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FolderKanban, LogOut, Plus, Sparkles, Trash2, Pencil, LayoutDashboard } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useProjects } from '../../hooks/useProjects'
import AddProjectModal from '../AddProjectModal'
import TiltCard from '../TiltCard'

export default function AdminDashboard() {
  const { logout } = useAuth()
  const { allProjects, userProjects, addProject, updateProject, removeProject } = useProjects()
  const navigate = useNavigate()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const addBtnRef = useRef(null)

  const featuredCount = allProjects.filter((p) => p.featured).length

  const openAdd = () => {
    setEditing(null)
    setModalOpen(true)
  }

  const openEdit = (project) => {
    setEditing(project)
    setModalOpen(true)
  }

  const handleSave = (data) => {
    if (editing) {
      updateProject(editing.id, data)
    } else {
      addProject(data)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <section className="section relative scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="section-eyebrow">Admin</p>
            <h1 className="section-title inline-flex items-center gap-3">
              <LayoutDashboard className="text-accent" />
              Project dashboard
            </h1>
            <p className="section-copy">
              Manage portfolio work. Only this role can add or edit projects.
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-3">
            <button ref={addBtnRef} type="button" onClick={openAdd} className="btn-primary">
              <Plus size={16} />
              Add project
            </button>
            <button type="button" onClick={handleLogout} className="btn-secondary">
              <LogOut size={16} />
              Log out
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { label: 'All projects', value: allProjects.length, icon: FolderKanban },
            { label: 'Featured', value: featuredCount, icon: Sparkles },
            { label: 'Added by admin', value: userProjects.length, icon: Plus },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18, rotateX: 10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6, rotateY: 6, rotateX: -4 }}
            >
              <TiltCard className="glass-3d p-5" intensity={12}>
                <stat.icon className="mb-3 text-accent" size={20} />
                <p className="font-display text-3xl font-bold text-ink-950 dark:text-ink-50">{stat.value}</p>
                <p className="mt-1 font-body text-sm text-ink-500">{stat.label}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <div className="glass-3d mt-12 overflow-hidden">
          <table className="w-full border-collapse text-left">
            <thead className="bg-[var(--bg-alt)] font-body text-xs uppercase tracking-wider text-ink-500">
              <tr>
                <th className="px-4 py-3 font-semibold">Project</th>
                <th className="hidden px-4 py-3 font-semibold md:table-cell">Tags</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {allProjects.map((project) => (
                <tr
                  key={project.id}
                  className="border-t border-ink-200 align-top transition hover:bg-accent/5 dark:border-ink-800"
                >
                  <td className="px-4 py-4">
                    <p className="font-display text-base font-semibold text-ink-950 dark:text-ink-50">
                      {project.title}
                    </p>
                    <p className="mt-1 max-w-md font-body text-sm text-ink-500 line-clamp-2">
                      {project.description}
                    </p>
                  </td>
                  <td className="hidden px-4 py-4 md:table-cell">
                    <div className="flex flex-wrap gap-1.5">
                      {(project.tags || []).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-tide/10 px-2 py-0.5 font-body text-[11px] text-tide dark:text-tide-soft"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-col gap-1">
                      {project.featured && (
                        <span className="font-body text-xs font-semibold text-accent">Featured</span>
                      )}
                      <span className="font-body text-xs text-ink-400">
                        {project.userAdded ? 'Admin added' : 'Built-in'}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    {project.userAdded ? (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(project)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition hover:border-accent hover:text-accent dark:border-ink-700"
                          aria-label={`Edit ${project.title}`}
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm(`Delete “${project.title}”?`)) {
                              removeProject(project.id)
                            }
                          }}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition hover:border-red-400 hover:text-red-500 dark:border-ink-700"
                          aria-label={`Delete ${project.title}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ) : (
                      <span className="font-body text-xs text-ink-400">View only</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <AddProjectModal
          onClose={() => { setModalOpen(false); setEditing(null) }}
          onAdd={handleSave}
          triggerRef={addBtnRef}
          initialProject={editing}
        />
      )}
    </section>
  )
}
