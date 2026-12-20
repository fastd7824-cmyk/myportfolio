import { motion } from 'framer-motion'
import { experience } from '../data/experience'
import TiltCard from './TiltCard'

export default function Experience() {
  return (
    <section id="experience" className="section section-alt scroll-mt-20" aria-labelledby="experience-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="section-eyebrow">Project Experience</p>
          <h2 id="experience-title" className="section-title">What I&apos;ve been building.</h2>
          <p className="section-copy">
            Hands-on academic and personal projects that reflect how I work across the full stack.
          </p>
        </motion.div>

        <ol className="mt-12 space-y-0">
          {experience.map((job, index) => (
            <motion.li
              key={job.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="border-t border-ink-200/80 py-4 dark:border-ink-800"
              style={{ transformPerspective: 900 }}
            >
              <TiltCard className="grid gap-3 py-4 md:grid-cols-[200px_1fr] md:gap-10" intensity={5}>
                <div>
                  <p className="font-body text-sm font-semibold text-accent dark:text-accent-soft">
                    {job.period}
                  </p>
                  <p className="mt-1 font-body text-sm text-ink-500 dark:text-ink-400">
                    {job.location}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink-950 dark:text-ink-50">
                    {job.role}
                  </h3>
                  <p className="mt-1 font-body text-sm text-tide dark:text-tide-soft">{job.company}</p>
                  <ul className="mt-4 space-y-2">
                    {job.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2 font-body text-sm leading-relaxed text-ink-600 dark:text-ink-300 md:text-base"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/60" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
