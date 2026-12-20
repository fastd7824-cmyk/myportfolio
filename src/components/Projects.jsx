import { motion, AnimatePresence } from 'framer-motion'
import { useProjects } from '../hooks/useProjects'
import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'
import { Shield } from 'lucide-react'
import ProjectCard from './ProjectCard'

export default function Projects() {
  const { allProjects } = useProjects()
  const { isAdmin } = useAuth()
  const navigate = useNavigate()

  return (
    <section id="projects" className="section scroll-mt-20" aria-labelledby="projects-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">

        <div className="flex flex-wrap items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <p className="section-eyebrow">Projects</p>
            <h2 id="projects-title" className="section-title">Selected work.</h2>
            <p className="section-copy">
              Academic and personal projects that show how I approach real problems with code.
            </p>
          </motion.div>

          {isAdmin && (
            <motion.button
              type="button"
              onClick={() => navigate('/admin')}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              className="btn-secondary shrink-0"
            >
              <Shield size={16} />
              Manage in dashboard
            </motion.button>
          )}
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {allProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </AnimatePresence>
        </div>

        {allProjects.length === 0 && (
          <div className="mt-16 flex flex-col items-center gap-3 text-center">
            <p className="font-display text-2xl font-semibold text-ink-300 dark:text-ink-700">
              No projects yet.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
