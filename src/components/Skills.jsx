import { motion } from 'framer-motion'
import { skillCategories } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="section section-alt scroll-mt-20" aria-labelledby="skills-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="section-eyebrow">Skills</p>
          <h2 id="skills-title" className="section-title">Tools I reach for.</h2>
          <p className="section-copy">
            A practical stack built through academic projects and self-directed learning — focused on what I can genuinely demonstrate.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: catIndex * 0.07 }}
            >
              <h3 className="mb-5 font-display text-lg font-semibold text-ink-950 dark:text-ink-50">
                {category.title}
              </h3>
              <ul className="space-y-4">
                {category.skills.map((skill) => (
                  <li key={skill.name}>
                    <div className="mb-1.5 flex items-baseline justify-between gap-2">
                      <span className="font-body text-sm font-medium text-ink-700 dark:text-ink-200">
                        {skill.name}
                      </span>
                      <span className="shrink-0 font-body text-xs text-ink-400">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-ink-200 dark:bg-ink-800">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-tide to-accent"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
