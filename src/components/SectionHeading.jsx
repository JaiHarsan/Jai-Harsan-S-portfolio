import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const reducedMotion = useReducedMotion()

  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`mb-12 max-w-2xl ${alignment}`}
    >
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#38BDF8]">
          <span className="h-px w-6 bg-[#3B82F6]" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
