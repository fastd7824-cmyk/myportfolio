import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Tag } from 'lucide-react'
import { useFocusTrap } from '../hooks/useFocusTrap'

const INITIAL_FORM = {
  title: '',
  description: '',
  image: '',
  liveUrl: '',
  githubUrl: '',
  featured: false,
}

export default function AddProjectModal({ onClose, onAdd, triggerRef, initialProject = null }) {
  const modalRef = useRef(null)
  const isEdit = Boolean(initialProject)
  const [form, setForm]       = useState(initialProject
    ? {
        title: initialProject.title || '',
        description: initialProject.description || '',
        image: initialProject.image || '',
        liveUrl: initialProject.liveUrl || '',
        githubUrl: initialProject.githubUrl || '',
        featured: Boolean(initialProject.featured),
      }
    : INITIAL_FORM)
  const [tags, setTags]       = useState(initialProject?.tags || [])
  const [tagInput, setTagInput] = useState('')
  const [errors, setErrors]   = useState({})

  /* Trap focus inside modal */
  useFocusTrap(modalRef, true)

  const close = () => {
    triggerRef?.current?.focus()
    onClose()
  }

  /* Close on Escape */
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') close()
  }

  /* ── Form field change ── */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  /* ── Tag helpers ── */
  const commitTag = () => {
    const t = tagInput.trim().replace(/,$/, '')
    if (t && !tags.includes(t)) setTags((prev) => [...prev, t])
    setTagInput('')
  }

  const handleTagKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      commitTag()
    }
    if (e.key === 'Backspace' && tagInput === '' && tags.length > 0) {
      setTags((prev) => prev.slice(0, -1))
    }
  }

  const removeTag = (tag) => setTags((prev) => prev.filter((t) => t !== tag))

  /* ── Validation ── */
  const validate = () => {
    const errs = {}
    if (!form.title.trim())       errs.title       = 'Title is required.'
    if (!form.description.trim()) errs.description = 'Description is required.'
    return errs
  }

  /* ── Submit ── */
  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    onAdd({ ...form, tags })
    close()
  }

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 px-4 backdrop-blur-sm"
        onClick={close}
        aria-hidden="true"
      >
        {/* Panel */}
        <motion.div
          key="panel"
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="glass-3d relative w-full max-w-xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
          onKeyDown={handleKeyDown}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-ink-200 px-6 py-4 dark:border-ink-800">
            <div>
              <p className="font-body text-xs font-semibold uppercase tracking-widest text-tide dark:text-tide-soft">
                Portfolio
              </p>
              <h2 id="modal-title" className="font-display text-xl font-bold text-ink-950 dark:text-ink-50">
                {isEdit ? 'Edit Project' : 'Add New Project'}
              </h2>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close dialog"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 text-ink-500 transition hover:border-accent/40 hover:text-accent dark:border-ink-700 dark:text-ink-400 dark:hover:text-accent-soft"
            >
              <X size={16} />
            </button>
          </div>

          {/* Scrollable body */}
          <form
            onSubmit={handleSubmit}
            className="max-h-[70vh] overflow-y-auto px-6 py-5 space-y-4"
          >
            {/* Title */}
            <div>
              <label htmlFor="modal-proj-title" className="field-label">
                Project Title <span className="text-accent">*</span>
              </label>
              <input
                id="modal-proj-title"
                name="title"
                type="text"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. My Awesome App"
                aria-describedby={errors.title ? 'title-error' : undefined}
                className="field-input"
              />
              {errors.title && (
                <p id="title-error" role="alert" className="mt-1 font-body text-xs text-red-500">
                  {errors.title}
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <label htmlFor="modal-proj-desc" className="field-label">
                Description <span className="text-accent">*</span>
              </label>
              <textarea
                id="modal-proj-desc"
                name="description"
                rows={3}
                value={form.description}
                onChange={handleChange}
                placeholder="Brief summary of what the project does…"
                aria-describedby={errors.description ? 'desc-error' : undefined}
                className="field-input resize-none"
              />
              {errors.description && (
                <p id="desc-error" role="alert" className="mt-1 font-body text-xs text-red-500">
                  {errors.description}
                </p>
              )}
            </div>

            {/* Image URL or local file */}
            <div>
              <label htmlFor="modal-proj-image" className="field-label">
                Image URL <span className="text-ink-400 font-normal">(optional)</span>
              </label>
              <input
                id="modal-proj-image"
                name="image"
                type="url"
                value={form.image.startsWith('data:') ? '' : form.image}
                onChange={handleChange}
                placeholder="https://…"
                className="field-input"
              />
              <label className="mt-2 block font-body text-xs text-ink-500">
                Or upload a file
                <input
                  type="file"
                  accept="image/*"
                  className="mt-1 block w-full text-xs file:mr-3 file:rounded-full file:border-0 file:bg-accent/15 file:px-3 file:py-1 file:font-semibold file:text-accent"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (!file) return
                    const reader = new FileReader()
                    reader.onload = () => {
                      setForm((prev) => ({ ...prev, image: String(reader.result || '') }))
                    }
                    reader.readAsDataURL(file)
                  }}
                />
              </label>
              {form.image && (
                <img
                  src={form.image}
                  alt=""
                  className="mt-3 h-24 w-full rounded-lg object-cover"
                />
              )}
            </div>

            {/* Tags */}
            <div>
              <label className="field-label">
                Tech Tags <span className="text-ink-400 font-normal">(press Enter or comma to add)</span>
              </label>
              <div className="flex min-h-[46px] flex-wrap items-center gap-2 border border-ink-200 bg-white/80 px-3 py-2 transition focus-within:border-tide dark:border-ink-700 dark:bg-ink-950/60 dark:focus-within:border-tide-soft">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-full bg-tide/10 px-2.5 py-0.5 font-body text-xs font-medium text-tide dark:bg-tide/20 dark:text-tide-soft"
                  >
                    <Tag size={10} />
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="ml-0.5 text-tide/60 hover:text-accent dark:text-tide-soft/60"
                      aria-label={`Remove ${tag}`}
                    >
                      <X size={10} />
                    </button>
                  </span>
                ))}
                <input
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagKeyDown}
                  onBlur={commitTag}
                  placeholder={tags.length === 0 ? 'React, Node.js, …' : ''}
                  aria-label="Add a technology tag"
                  className="min-w-[100px] flex-1 bg-transparent font-body text-sm text-ink-950 outline-none placeholder:text-ink-400 dark:text-ink-50"
                />
              </div>
            </div>

            {/* URLs row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="modal-proj-live" className="field-label">Live URL</label>
                <input
                  id="modal-proj-live"
                  name="liveUrl"
                  type="url"
                  value={form.liveUrl}
                  onChange={handleChange}
                  placeholder="https://…"
                  className="field-input"
                />
              </div>
              <div>
                <label htmlFor="modal-proj-github" className="field-label">GitHub URL</label>
                <input
                  id="modal-proj-github"
                  name="githubUrl"
                  type="url"
                  value={form.githubUrl}
                  onChange={handleChange}
                  placeholder="https://github.com/…"
                  className="field-input"
                />
              </div>
            </div>

            {/* Featured toggle */}
            <label className="flex cursor-pointer items-center gap-3">
              <div className="relative">
                <input
                  type="checkbox"
                  name="featured"
                  checked={form.featured}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div
                  className={`h-5 w-9 rounded-full transition-colors duration-200 ${
                    form.featured ? 'bg-accent' : 'bg-ink-300 dark:bg-ink-700'
                  }`}
                />
                <div
                  className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-200 ${
                    form.featured ? 'translate-x-4' : 'translate-x-0.5'
                  }`}
                />
              </div>
              <span className="font-body text-sm text-ink-700 dark:text-ink-200">
                Mark as featured project
              </span>
            </label>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 border-t border-ink-200 pt-4 dark:border-ink-800">
              <button type="button" onClick={close} className="btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                <Plus size={16} />
                {isEdit ? 'Save changes' : 'Add Project'}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
