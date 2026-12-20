import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { services } from '../data/services'
import TiltCard from './TiltCard'
import MagneticButton from './MagneticButton'

export default function Services() {
  const navigate = useNavigate()

  return (
    <section id="services" className="section scroll-mt-20" aria-labelledby="services-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="section-eyebrow">Services</p>
          <h2 id="services-title" className="section-title">How I can help.</h2>
          <p className="section-copy">
            Freelance and product work — from a first landing page to a full web app you can keep growing.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              style={{ transformPerspective: 900 }}
            >
              <TiltCard className="glass-3d flex h-full flex-col p-6" intensity={9}>
                <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-tide dark:text-tide-soft">
                  0{index + 1}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-ink-950 dark:text-ink-50">
                  {service.title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  {service.summary}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Includes">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-ink-200 px-2.5 py-0.5 font-body text-xs font-medium text-ink-600 dark:border-ink-700 dark:text-ink-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14 flex flex-wrap items-center gap-4"
        >
          <MagneticButton
            type="button"
            onClick={() => navigate('/contact')}
            className="btn-primary"
          >
            Contact me
            <ArrowRight size={16} />
          </MagneticButton>
          <p className="font-body text-sm text-ink-500 dark:text-ink-400">
            Telegram, WhatsApp, or email — pick what is easiest.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
