import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, Star } from 'lucide-react'
import { CodeChefIcon, GitHubIcon, LeetCodeIcon } from '../components/BrandIcons'
import { SectionHeading } from '../components/SectionHeading'
import { TiltCard } from '../components/TiltCard'
import { CODING_PROFILES } from '../data/profiles'
import { useReducedMotion } from '../hooks/useReducedMotion'

const PROFILE_ICONS = {
  leetcode: LeetCodeIcon,
  github: GitHubIcon,
  codechef: CodeChefIcon,
  skillrack: Code2,
}

export function CodingProfiles() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="profiles" className="border-t border-[#26364D]/60 bg-[#111C30]/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Problem Solving"
          title="Coding Profiles"
          subtitle="Consistency, problem-solving, and continuous improvement."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CODING_PROFILES.map((profile, index) => {
            const Icon = PROFILE_ICONS[profile.id] || Code2
            const isPrimary = Boolean(profile.primary)

            return (
              <motion.div
                key={profile.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className={isPrimary ? 'sm:col-span-2 lg:col-span-1' : ''}
              >
                <TiltCard
                  maxTilt={4}
                  className={`flex h-full flex-col p-6 ${
                    isPrimary
                      ? 'border-[#3B82F6]/70 bg-gradient-to-br from-[#162238] via-[#162238] to-[#111C30] ring-1 ring-[#38BDF8]/20'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                        isPrimary
                          ? 'border-[#3B82F6]/60 bg-[#3B82F6]/15 text-[#38BDF8]'
                          : 'border-[#26364D] bg-[#0B1120]/80 text-[#38BDF8]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    {isPrimary ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent-gradient px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F8FAFC]">
                        <Star className="h-3 w-3 fill-current" />
                        Primary
                      </span>
                    ) : (
                      <span className="font-mono text-xs text-[#64748B]">
                        {profile.handle}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#F8FAFC]">
                      {profile.name}
                    </h3>
                    {isPrimary && (
                      <span className="font-mono text-xs text-[#38BDF8]">
                        {profile.handle}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#94A3B8]">
                    {profile.description}
                  </p>

                  <div className="mt-5 border-t border-[#26364D]/70 pt-4">
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${profile.name} profile (${profile.handle})`}
                      data-cursor="link"
                      className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] transition-colors hover:text-[#F8FAFC]"
                    >
                      <span>Visit Profile</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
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
