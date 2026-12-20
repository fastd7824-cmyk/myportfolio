import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import TiltCard from './TiltCard'

export default function About() {
  const [imageError, setImageError] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="about"
      className="section scroll-mt-20"
      aria-labelledby="about-title"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-16 md:px-8">

        {/* Bio */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="section-eyebrow">About Me</p>

          <h2 id="about-title" className="section-title">
            Engineering software with clarity and purpose.
          </h2>

          <div className="mt-6 space-y-4 font-body text-base leading-relaxed text-ink-600 dark:text-ink-300 md:text-lg">
            <p>
              I&apos;m <strong className="font-semibold text-ink-950 dark:text-ink-50">Dejamach Adamu</strong>, a Software Engineering student at Debre Markos University in Ethiopia. My goal is to become a highly skilled, recognised software engineer who ships products that genuinely help people.
            </p>
            <p>
              My work spans full-stack web development, backend engineering, database design, IoT systems, and applied machine learning. I care about writing clean, maintainable code, designing clear interfaces, and building reliable APIs that hold up under real-world conditions.
            </p>
            <p>
              I approach every problem by understanding it deeply before writing a line of code — then I iterate, test, and refine. I&apos;m comfortable working from low-level data models all the way to polished user interfaces.
            </p>
          </div>

          {/* Quick facts */}
          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              { label: 'Focus', value: 'Full-Stack & ML' },
              { label: 'Location', value: 'Debre Markos, ET' },
              { label: 'Status', value: 'Open to opportunities' },
            ].map(({ label, value }) => (
              <div key={label}>
                <dt className="font-body text-xs font-semibold uppercase tracking-widest text-tide dark:text-tide-soft">
                  {label}
                </dt>
                <dd className="mt-1 font-body text-sm font-medium text-ink-950 dark:text-ink-50">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* Portrait */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.1, ease: 'easeOut' }}
          className="relative"
          style={{ transformPerspective: 1000 }}
        >
          <TiltCard intensity={14} className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-tide/20 via-transparent to-accent/20 blur-sm"
            />
            <div className="overflow-hidden rounded-3xl shadow-2xl">
              {!imageError ? (
                <img
                  src="/images/photo_2026-12-07_11-01-11.jpg"
                  alt="Portrait of Dejamach Adamu"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="flex aspect-[4/5] w-full flex-col justify-end bg-gradient-to-br from-tide to-ink-800 p-8">
                  <p className="font-display text-3xl font-bold text-white">
                    Dejamach<br />Adamu
                  </p>
                </div>
              )}
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  )
}
