import { motion } from 'framer-motion'
import { ArrowUpRight, Calendar, GraduationCap, MapPin, School } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { TiltCard } from '../components/TiltCard'
import { useReducedMotion } from '../hooks/useReducedMotion'

const EDUCATION_ITEMS = [
  {
    id: 'sece',
    icon: GraduationCap,
    level: 'Bachelor of Technology (B.Tech)',
    institution: 'Sri Eshwar College of Engineering',
    program: 'Computer Science and Business Systems (CSBS)',
    location: 'Coimbatore, Tamil Nadu, India',
    periodLabel: 'Expected Graduation',
    periodValue: '2029',
    gradeLabel: 'Current CGPA',
    gradeValue: '9.23',
    referenceUrl: null,
  },
  {
    id: 'st-josephs',
    icon: School,
    level: 'Higher Secondary Certificate (12th Grade)',
    institution: "St. Joseph's Higher Secondary School",
    program: 'Higher Secondary Education',
    location: null,
    periodLabel: 'Study Period',
    periodValue: 'June 2023 – March 2025',
    gradeLabel: 'Grade',
    gradeValue: '93.33%',
    referenceUrl: 'https://www.linkedin.com/in/jai-harsan-s/details/education/edit/forms/1180594101/',
  },
]

export function Education() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="education" className="border-t border-[#26364D]/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education"
          subtitle="Building strong computer science and engineering foundations."
        />

        <div className="relative ml-3 border-l border-[#26364D] pl-8 sm:ml-4 sm:pl-10">
          {EDUCATION_ITEMS.map((edu, index) => {
            const Icon = edu.icon
            return (
              <motion.div
                key={edu.id}
                initial={reducedMotion ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="relative mb-8 last:mb-0"
              >
                {/* Timeline indicator */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[41px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#38BDF8] bg-[#0B1120] sm:-left-[49px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                </span>

                <TiltCard maxTilt={2.5} className="p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#26364D] bg-[#0B1120] text-[#38BDF8]">
                        <Icon className="h-6 w-6" />
                      </div>

                      <div>
                        <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#38BDF8]">
                          {edu.level}
                        </span>
                        <h3 className="mt-1 text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                          {edu.institution}
                        </h3>
                        <p className="mt-1 text-sm text-[#94A3B8] sm:text-base">
                          {edu.program}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#94A3B8]">
                          {edu.location && (
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                              <span>{edu.location}</span>
                            </span>
                          )}
                          {edu.referenceUrl && (
                            <a
                              href={edu.referenceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View LinkedIn education reference for ${edu.institution}`}
                              data-cursor="link"
                              className="inline-flex items-center gap-1 font-medium text-[#38BDF8] transition-colors hover:text-[#F8FAFC]"
                            >
                              <span>LinkedIn Education Reference</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 border-t border-[#26364D]/70 pt-4 lg:border-t-0 lg:pt-0">
                      <div className="rounded-xl border border-[#26364D] bg-[#0B1120]/80 px-4 py-3">
                        <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                          <Calendar className="h-3 w-3 text-[#38BDF8]" />
                          <span>{edu.periodLabel}</span>
                        </p>
                        <p className="mt-1 font-display text-base font-bold text-[#F8FAFC] sm:text-lg">
                          {edu.periodValue}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#3B82F6]/40 bg-[#0B1120]/80 px-4 py-3">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                          {edu.gradeLabel}
                        </p>
                        <p className="mt-1 font-display text-base font-bold text-[#38BDF8] sm:text-lg">
                          {edu.gradeValue}
                        </p>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
