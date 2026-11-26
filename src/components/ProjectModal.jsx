import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ExternalLink, X } from 'lucide-react'
import { GitHubIcon } from './BrandIcons'

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1120]/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#26364D] bg-[#111C30] shadow-2xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              data-cursor="button"
              className="sticky float-right right-4 top-4 z-20 m-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#26364D] bg-[#0B1120]/90 text-[#94A3B8] transition-colors hover:border-[#3B82F6] hover:text-[#F8FAFC]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Screenshot */}
            <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#26364D] bg-[#0B1120]">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* Body */}
            <div className="space-y-6 p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="mb-2 flex flex-wrap gap-2">
                    {project.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-md bg-[#3B82F6]/15 px-2.5 py-1 font-mono text-xs font-medium text-[#38BDF8]"
                      >
                        {cat}
                      </span>
                    ))}
                    <span className="rounded-md border border-[#26364D] bg-[#162238] px-2.5 py-1 font-mono text-xs text-[#94A3B8]">
                      {project.status}
                    </span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#94A3B8]">{project.subtitle}</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="link"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#26364D] bg-[#162238] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#3B82F6] hover:text-[#38BDF8]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>View on GitHub</span>
                    </a>
                  )}
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="link"
                      className="inline-flex items-center gap-2 rounded-xl bg-accent-gradient px-4 py-2.5 text-sm font-semibold text-[#F8FAFC]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#38BDF8]">
                  Overview
                </h4>
                <p className="mt-2 leading-relaxed text-[#94A3B8]">
                  {project.description}
                </p>
              </div>

              <div className="rounded-xl border border-[#26364D] bg-[#162238]/60 p-4">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#F8FAFC]">
                  Problem Statement
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                  {project.problem}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#38BDF8]">
                  Key Features
                </h4>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[#94A3B8]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-4 border-t border-[#26364D] pt-5 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Technology Stack
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {project.stack.length > 0 ? (
                      project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#26364D] bg-[#0B1120] px-2.5 py-1 font-mono text-xs text-[#F8FAFC]"
                        >
                          {tech}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-[#64748B]">
                        Pending verification
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Individual Contribution
                  </h4>
                  <p className="mt-2 text-sm text-[#94A3B8]">
                    {project.contribution}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
