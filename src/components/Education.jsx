import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education } from '../data/education'
import TiltCard from './TiltCard'

export default function Education() {
  return (
    <section id="education" className="section scroll-mt-20" aria-labelledby="education-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="section-eyebrow">Education</p>
          <h2 id="education-title" className="section-title">Academic background.</h2>
          <p className="section-copy">Formal study that underpins how I think about software.</p>
        </motion.div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {education.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              style={{ transformPerspective: 900 }}
            >
              <TiltCard className="glass-3d p-6" intensity={10}>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <GraduationCap size={20} />
                </div>
                <p className="font-body text-sm font-semibold text-accent dark:text-accent-soft">
                  {item.period}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink-950 dark:text-ink-50">
                  {item.degree}
                </h3>
                <p className="mt-1 font-body text-sm text-tide dark:text-tide-soft">
                  {item.school} · {item.location}
                </p>
                <p className="mt-3 font-body text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  {item.details}
                </p>
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
