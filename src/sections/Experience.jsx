import { motion } from 'framer-motion'
import { Calendar, GitPullRequest } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { TiltCard } from '../components/TiltCard'
import { EXPERIENCE_ITEMS } from '../data/achievements'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Experience() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="experience" className="border-t border-[#26364D]/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Open Source"
          title="Experience & Contributions"
          subtitle="Collaborative open-source contributions and community engineering programs."
        />

        <div className="relative ml-3 border-l border-[#26364D] pl-8 sm:ml-4 sm:pl-10">
          {EXPERIENCE_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={reducedMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="relative mb-10 last:mb-0"
            >
              {/* Timeline indicator */}
              <span
                aria-hidden="true"
                className="absolute -left-[41px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#38BDF8] bg-[#0B1120] sm:-left-[49px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
              </span>

              <TiltCard maxTilt={3} className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center rounded-md bg-[#3B82F6]/15 px-2.5 py-1 font-mono text-xs font-medium text-[#38BDF8]">
                      {item.type}
                    </span>
                    <h3 className="mt-2.5 text-xl font-bold text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#94A3B8]">
                      {item.role} · <span className="text-[#F8FAFC]/90">{item.organization}</span>
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-xl border border-[#26364D] bg-[#0B1120]/80 px-3.5 py-2 font-mono text-xs text-[#38BDF8]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>
                      {item.start} – {item.end}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                  {item.description}
                </p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-5 space-y-2 border-t border-[#26364D]/70 pt-4">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-[#94A3B8]"
                      >
                        <GitPullRequest className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                        <span className="font-medium text-[#F8FAFC]">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
