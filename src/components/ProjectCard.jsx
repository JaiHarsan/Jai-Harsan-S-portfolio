import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { GitHubIcon } from './BrandIcons'
import { TiltCard } from './TiltCard'

export function ProjectCard({ project, onSelect }) {
  return (
    <TiltCard maxTilt={4} className="flex h-full flex-col">
      <div className="flex h-full flex-col">
        {/* Project Preview Image */}
        <div
          onClick={() => onSelect(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              onSelect(project)
            }
          }}
          aria-label={`View details for ${project.title}`}
          className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-[#26364D] bg-[#111C30]"
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/80 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40" />

          {/* Status Pill */}
          <span className="absolute right-3 top-3 rounded-full border border-[#26364D] bg-[#0B1120]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-[#38BDF8] backdrop-blur-md">
            {project.status}
          </span>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-6">
          <div className="mb-2 flex flex-wrap gap-2">
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#38BDF8]"
              >
                {cat}
              </span>
            ))}
          </div>

          <h3 className="text-xl font-bold text-[#F8FAFC] transition-colors group-hover:text-[#38BDF8]">
            {project.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-[#64748B]">
            {project.subtitle}
          </p>

          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#94A3B8]">
            {project.description}
          </p>

          {/* Tech Stack Badges */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.length > 0 ? (
              project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#26364D] bg-[#0B1120]/70 px-2.5 py-1 font-mono text-[11px] text-[#94A3B8] transition-colors hover:border-[#3B82F6]/50 hover:text-[#F8FAFC]"
                >
                  {tech}
                </span>
              ))
            ) : (
              <span className="rounded-md border border-[#26364D]/70 bg-[#0B1120]/40 px-2.5 py-1 font-mono text-[11px] text-[#64748B]">
                Tech stack details pending verification
              </span>
            )}
          </div>

          {/* Card Footer Actions */}
          <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#26364D]/70 pt-4 mt-6">
            <button
              type="button"
              onClick={() => onSelect(project)}
              data-cursor="button"
              className="group/btn inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] transition-colors hover:text-[#F8FAFC]"
            >
              <span>View Details</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </button>

            <div className="flex items-center gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  data-cursor="link"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#26364D] bg-[#0B1120]/80 text-[#94A3B8] transition-colors hover:border-[#3B82F6] hover:text-[#F8FAFC]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
              )}
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live demo`}
                  data-cursor="link"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#26364D] bg-[#0B1120]/80 text-[#94A3B8] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </TiltCard>
  )
}
