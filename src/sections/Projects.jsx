import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectModal } from '../components/ProjectModal'
import { SectionHeading } from '../components/SectionHeading'
import { PROJECT_FILTERS, PROJECTS } from '../data/projects'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const reducedMotion = useReducedMotion()

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS
    return PROJECTS.filter((project) => project.categories.includes(activeFilter))
  }, [activeFilter])

  return (
    <section id="projects" className="border-t border-[#26364D]/60 bg-[#111C30]/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Portfolio"
            title="Featured Projects"
            subtitle="Some of the applications and solutions I've worked on."
          />

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-12 inline-flex flex-wrap gap-2 rounded-2xl border border-[#26364D] bg-[#0B1120]/80 p-1.5"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  data-cursor="button"
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isSelected
                      ? 'text-[#F8FAFC]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-accent-gradient"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout={!reducedMotion}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <ProjectCard project={project} onSelect={setSelectedProject} />
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
