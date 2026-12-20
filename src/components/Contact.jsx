import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'
import TiltCard from './TiltCard'
import { EMAIL } from '../data/contact'

/*
 * Contact form endpoint. Set VITE_FORMSPREE_URL in .env to your own
 * Formspree endpoint (free at https://formspree.io). Never put secrets
 * here — the Formspree endpoint ID is public by design.
 * Until configured, the form shows a graceful error with the email fallback.
 */
const FORM_ENDPOINT = import.meta.env.VITE_FORMSPREE_URL || ''

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateFields({ name, email, message }) {
  const errors = {}
  if (!name.trim())               errors.name    = 'Name is required.'
  if (!email.trim())              errors.email   = 'Email is required.'
  else if (!EMAIL_RE.test(email)) errors.email   = 'Please enter a valid email address.'
  if (!message.trim())            errors.message = 'Message is required.'
  return errors
}

const profiles = [
  {
    href: 'https://github.com/dejamachadamu',
    label: 'GitHub — dejamachadamu',
    icon: GithubIcon,
    text: 'github.com/dejamachadamu',
  },
  {
    href: 'https://linkedin.com/in/dejamachadamu',
    label: 'LinkedIn — dejamachadamu',
    icon: LinkedinIcon,
    text: 'linkedin.com/in/dejamachadamu',
  },
]

export default function Contact() {
  const [status, setStatus]           = useState('idle') // idle | loading | sent | error
  const [fieldErrors, setFieldErrors] = useState({})
  const [fields, setFields]           = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFields((prev) => ({ ...prev, [name]: value }))
    if (fieldErrors[name]) setFieldErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errors = validateFields(fields)
    if (Object.keys(errors).length) { setFieldErrors(errors); return }

    if (!FORM_ENDPOINT) {
      setStatus('error')
      return
    }

    setStatus('loading')
    setFieldErrors({})

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(fields),
      })
      if (!res.ok) throw new Error('Network error')
      setStatus('sent')
      setFields({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const isLoading = status === 'loading'
  const isSent    = status === 'sent'

  return (
    <section id="contact" className="section section-alt scroll-mt-20" aria-labelledby="contact-title">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[1fr_1.1fr] md:gap-16 md:px-8">

        {/* Channels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-eyebrow">Contact</p>
          <h2 id="contact-title" className="section-title">Let&apos;s connect.</h2>
          <p className="section-copy">
            Open to internships, junior developer roles, and collaborations on interesting projects. Any of these channels work.
          </p>

          <a
            href={`mailto:${EMAIL}`}
            className="mt-8 inline-flex items-center gap-2 font-body text-base font-semibold text-ink-950 transition hover:text-accent dark:text-ink-50 dark:hover:text-accent-soft"
          >
            <Mail size={18} />
            {EMAIL}
          </a>

          <ul className="mt-6 space-y-3">
            {profiles.map(({ href, label, icon: Icon, text }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex items-center gap-2 font-body text-sm font-medium text-ink-600 transition hover:text-accent dark:text-ink-300 dark:hover:text-accent-soft"
                >
                  <Icon size={16} />
                  {text}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          style={{ transformPerspective: 1000 }}
          aria-label="Contact form"
        >
          <TiltCard className="glass-3d space-y-5 rounded-3xl p-6 md:p-8" intensity={8}>
            <div>
              <label htmlFor="contact-name" className="field-label">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={fields.name}
                onChange={handleChange}
                disabled={isLoading || isSent}
                aria-describedby={fieldErrors.name ? 'name-error' : undefined}
                className="field-input"
              />
              {fieldErrors.name && (
                <p id="name-error" role="alert" className="mt-1 font-body text-xs text-red-500">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="field-label">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={fields.email}
                onChange={handleChange}
                disabled={isLoading || isSent}
                aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                className="field-input"
              />
              {fieldErrors.email && (
                <p id="email-error" role="alert" className="mt-1 font-body text-xs text-red-500">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="field-label">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={fields.message}
                onChange={handleChange}
                disabled={isLoading || isSent}
                aria-describedby={fieldErrors.message ? 'message-error' : undefined}
                className="field-input resize-y"
              />
              {fieldErrors.message && (
                <p id="message-error" role="alert" className="mt-1 font-body text-xs text-red-500">
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {status === 'error' && (
              <p role="alert" className="font-body text-sm text-red-500">
                <span className="inline-flex items-center gap-2">
                  <AlertCircle size={16} />
                  Something went wrong. Please email {EMAIL} directly.
                </span>
              </p>
            )}

            <button type="submit" className="btn-primary" disabled={isLoading || isSent}>
              {isLoading ? (
                <><Loader2 size={16} className="animate-spin" />Sending…</>
              ) : (
                <><Send size={16} />Send message</>
              )}
            </button>

            {isSent && (
              <p className="inline-flex items-center gap-2 font-body text-sm text-tide dark:text-tide-soft">
                <CheckCircle size={16} />
                Message received — I&apos;ll be in touch soon!
              </p>
            )}
          </TiltCard>
        </motion.form>
      </div>
    </section>
  )
}

