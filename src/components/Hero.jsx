import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDownRight, Download, Mail } from 'lucide-react'
import MagneticButton from './MagneticButton'
import { GithubIcon, LinkedinIcon } from './icons'

export default function Hero() {
  const navigate = useNavigate()

  return (
    <section
      id="home"
      className="relative min-h-[100svh] overflow-hidden scroll-mt-20"
      aria-labelledby="hero-heading"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(43,110,106,0.22),transparent_55%),radial-gradient(ellipse_at_80%_10%,rgba(196,92,38,0.18),transparent_50%),radial-gradient(ellipse_at_70%_80%,rgba(43,110,106,0.12),transparent_45%)] dark:bg-[radial-gradient(ellipse_at_20%_20%,rgba(75,168,159,0.16),transparent_55%),radial-gradient(ellipse_at_80%_10%,rgba(224,122,61,0.14),transparent_50%),radial-gradient(ellipse_at_70%_80%,rgba(75,168,159,0.1),transparent_45%)]" />
        <div className="absolute inset-0 bg-grain opacity-70 mix-blend-multiply dark:mix-blend-soft-light" />
        <div className="absolute -right-24 top-24 h-[55vh] w-[55vh] rounded-full border border-ink-300/40 dark:border-ink-700/50" />
        <div className="absolute -right-8 top-40 h-[40vh] w-[40vh] rounded-full border border-accent/25" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:justify-center md:px-8 md:pb-20 md:pt-24">

        {/* Portrait + role row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-5 flex items-center gap-4"
        >
          <img
            src="/images/photo_2026-12-07_11-01-11.jpg"
            alt="Portrait of Dejamach Adamu"
            className="h-16 w-16 rounded-full border-2 border-accent/40 object-cover shadow-lg md:h-20 md:w-20"
            onError={(e) => { e.currentTarget.style.display = 'none' }}
          />
          <p className="font-body text-sm font-semibold uppercase tracking-[0.22em] text-tide dark:text-tide-soft">
            Software Engineering Student · Aspiring Full-Stack Developer
          </p>
        </motion.div>

        {/* Name */}
        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08 }}
          className="max-w-4xl font-display text-[clamp(3.2rem,12vw,7.5rem)] font-bold leading-[0.92] tracking-tight text-ink-950 dark:text-ink-50"
        >
          Dejamach
          <br />
          Adamu<span className="text-accent">.</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-xl font-body text-lg leading-relaxed text-ink-600 dark:text-ink-300 md:text-xl"
        >
          I build full-stack web applications, IoT systems, and machine-learning tools — turning ideas into working software.
        </motion.p>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <MagneticButton type="button" onClick={() => navigate('/projects')} className="btn-primary">
            View Projects
            <ArrowDownRight size={18} />
          </MagneticButton>

          <MagneticButton as="a" href="/cv/Dejamach-Adamu-CV.pdf" download className="btn-secondary">
            <Download size={18} />
            Download CV
          </MagneticButton>

          <MagneticButton type="button" onClick={() => navigate('/contact')} className="btn-secondary">
            <Mail size={16} />
            Contact Me
          </MagneticButton>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.44 }}
          className="mt-8 flex items-center gap-4"
        >
          <a
            href="https://github.com/fastd7824-cmyk"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="inline-flex items-center gap-2 font-body text-sm font-medium text-ink-500 transition hover:text-accent dark:text-ink-400 dark:hover:text-accent-soft"
          >
            <GithubIcon size={18} />
            GitHub
          </a>
          <span className="text-ink-300 dark:text-ink-700" aria-hidden="true">·</span>
          <a
            href="https://linkedin.com/in/dejamachadamu"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex items-center gap-2 font-body text-sm font-medium text-ink-500 transition hover:text-accent dark:text-ink-400 dark:hover:text-accent-soft"
          >
            <LinkedinIcon size={18} />
            LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  )
}
