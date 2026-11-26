import { motion } from 'framer-motion'
import { Award, Building2, Calendar, Medal, Trophy } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { TiltCard } from '../components/TiltCard'
import { ACHIEVEMENTS } from '../data/achievements'
import { useReducedMotion } from '../hooks/useReducedMotion'

const CATEGORY_ICON = {
  'Competitive Programming': Trophy,
  Hackathon: Trophy,
  Competition: Medal,
  Academic: Award,
}

export function Achievements() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="achievements" className="border-t border-[#26364D]/60 bg-[#111C30]/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Milestones"
          title="Achievements & Recognition"
          subtitle="Competitive programming awards, hackathon placements, and academic honors."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, index) => {
            const Icon = CATEGORY_ICON[item.category] || Award
            const isFeatured = Boolean(item.featured)

            return (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className={isFeatured ? 'sm:col-span-2 lg:col-span-3' : ''}
              >
                <TiltCard
                  maxTilt={isFeatured ? 2.5 : 4}
                  className={`flex h-full flex-col p-6 ${
                    isFeatured
                      ? 'border-[#3B82F6]/60 bg-gradient-to-br from-[#162238] via-[#162238] to-[#111C30] sm:p-7'
                      : ''
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                          isFeatured
                            ? 'border-[#3B82F6]/50 bg-[#3B82F6]/15 text-[#38BDF8]'
                            : 'border-[#26364D] bg-[#0B1120]/80 text-[#38BDF8]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      {isFeatured && (
                        <span className="rounded-full bg-accent-gradient px-3 py-1 font-mono text-xs font-semibold text-[#F8FAFC]">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <span className="rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#38BDF8]">
                      {item.category}
                    </span>
                  </div>

                  <h3 className={`mt-4 font-bold text-[#F8FAFC] ${isFeatured ? 'text-xl sm:text-2xl' : 'text-lg'}`}>
                    {item.title}
                  </h3>

                  {!isFeatured && (
                    <p className="mt-1.5 font-mono text-xs font-semibold text-[#3B82F6]">
                      {item.badge}
                    </p>
                  )}

                  {(item.issuedBy || item.date) && (
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#94A3B8]">
                      {item.issuedBy && (
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 className="h-3.5 w-3.5 text-[#38BDF8]" />
                          <span>Issued by {item.issuedBy}</span>
                        </span>
                      )}
                      {item.date && (
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" />
                          <span>{item.date}</span>
                        </span>
                      )}
                    </div>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                    {item.description}
                  </p>
                </TiltCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
