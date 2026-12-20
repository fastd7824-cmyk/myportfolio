import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'
import { GithubIcon } from './icons'
import TiltCard from './TiltCard'

export default function ProjectCard({ project, index }) {
  const [imageError, setImageError] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const showFallback = !project.image || imageError

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="group"
      style={{ transformPerspective: 1000 }}
    >
      <TiltCard className="glass-3d flex h-full flex-col overflow-hidden rounded-2xl" intensity={6}>

        {/* Thumbnail */}
        <div className="relative aspect-[16/9] overflow-hidden bg-ink-200 dark:bg-ink-800">
          {project.featured && (
            <span className="absolute left-3 top-3 z-10 rounded-full bg-accent px-2.5 py-0.5 font-body text-[10px] font-semibold uppercase tracking-widest text-white">
              Featured
            </span>
          )}
          {showFallback ? (
            <div
              role="img"
              aria-label={project.title}
              className="flex h-full w-full items-end bg-gradient-to-br from-tide via-ink-800 to-accent p-5"
            >
              <span className="font-display text-xl font-semibold text-white drop-shadow-sm">
                {project.title}
              </span>
            </div>
          ) : (
            <img
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
              onError={() => setImageError(true)}
            />
          )}
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-xl font-semibold text-ink-950 dark:text-ink-50">
            {project.title}
          </h3>

          <p className="mt-2 font-body text-sm leading-relaxed text-ink-600 dark:text-ink-300">
            {project.description}
          </p>

          {/* Expandable detail */}
          {(project.problem || project.solution) && (
            <>
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="mt-3 inline-flex items-center gap-1 font-body text-xs font-semibold text-tide transition hover:text-accent dark:text-tide-soft dark:hover:text-accent-soft"
                aria-expanded={expanded}
              >
                {expanded ? <><ChevronUp size={13} />Less detail</> : <><ChevronDown size={13} />More detail</>}
              </button>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-3 space-y-2 overflow-hidden"
                >
                  {project.problem && (
                    <p className="font-body text-xs leading-relaxed text-ink-500 dark:text-ink-400">
                      <span className="font-semibold text-ink-700 dark:text-ink-200">Problem: </span>
                      {project.problem}
                    </p>
                  )}
                  {project.solution && (
                    <p className="font-body text-xs leading-relaxed text-ink-500 dark:text-ink-400">
                      <span className="font-semibold text-ink-700 dark:text-ink-200">Solution: </span>
                      {project.solution}
                    </p>
                  )}
                </motion.div>
              )}
            </>
          )}

          {/* Tags */}
          {project.tags?.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-ink-200 px-2.5 py-0.5 font-body text-[11px] font-medium text-ink-600 dark:border-ink-700 dark:text-ink-300"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          {/* Links */}
          <div className="mt-5 flex items-center gap-4 border-t border-ink-200/60 pt-4 dark:border-ink-800/60">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-body text-sm font-semibold text-ink-950 transition hover:text-accent dark:text-ink-50 dark:hover:text-accent-soft"
              >
                Live demo <ExternalLink size={13} />
              </a>
            ) : (
              <span className="font-body text-xs text-ink-400 dark:text-ink-600">No live demo</span>
            )}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="ml-auto inline-flex items-center gap-1.5 font-body text-sm font-semibold text-ink-500 transition hover:text-accent dark:text-ink-400 dark:hover:text-accent-soft"
              >
                <GithubIcon size={14} />
                Code
              </a>
            ) : (
              <span className="ml-auto font-body text-xs text-ink-400 dark:text-ink-600">Repo private</span>
            )}
          </div>
        </div>
      </TiltCard>
    </motion.article>
  )
}

