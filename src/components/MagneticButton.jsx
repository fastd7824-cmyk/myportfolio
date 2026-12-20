import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function MagneticButton({ children, className = '', as: Tag = 'button', ...props }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 240, damping: 16, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 240, damping: 16, mass: 0.4 })

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = el.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) * 0.35)
    y.set((e.clientY - rect.top - rect.height / 2) * 0.35)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div style={{ x: sx, y: sy }} className="inline-flex">
      <Tag
        ref={ref}
        className={className}
        onMouseMove={onMove}
        onMouseLeave={reset}
        {...props}
      >
        {children}
      </Tag>
    </motion.div>
  )
}
