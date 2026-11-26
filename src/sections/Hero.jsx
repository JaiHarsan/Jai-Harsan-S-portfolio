import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Code2, Cpu, Download, Terminal } from 'lucide-react'
import { MagneticButton } from '../components/MagneticButton'
import { SocialLinks } from '../components/SocialLinks'
import { TiltCard } from '../components/TiltCard'
import { useReducedMotion } from '../hooks/useReducedMotion'

const ROLES = [
  'Software Engineer',
  'Full-Stack Developer',
  'Problem Solver',
  'Open-Source Contributor',
]

const HERO_TECH = ['C++', 'Java', 'Python', 'JavaScript', 'React', 'Spring Boot']

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [reducedMotion])

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-[#3B82F6]/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* LEFT COLUMN */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          {/* Availability Indicator */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#26364D] bg-[#111C30]/90 px-3.5 py-1.5 text-xs font-medium text-[#94A3B8]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Open to Software Engineering Internship Opportunities</span>
          </div>

          <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#38BDF8]">
            HELLO, I&apos;M
          </p>

          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-6xl lg:text-[4rem] lg:leading-[1.08]">
            Jai Harsan S
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xl font-semibold text-[#94A3B8] sm:text-2xl">
            <span>Aspiring Software Engineer</span>
            <span className="hidden text-[#26364D] sm:inline">|</span>
            <span className="relative inline-flex h-8 min-w-[230px] items-center overflow-hidden text-[#38BDF8]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIndex]}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="inline-block"
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          <p className="mt-5 font-display text-base font-semibold tracking-wide text-[#F8FAFC]/90 sm:text-lg">
            &ldquo;Building software. Solving problems. Creating impact.&rdquo;
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#94A3B8]">
            I&apos;m Jai Harsan, an aspiring Software Engineer passionate about building practical
            applications, solving complex problems, and exploring modern software technologies.
          </p>

          {/* Technology Badges */}
          <div className="mt-6 flex flex-wrap gap-2">
            {HERO_TECH.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[#26364D] bg-[#111C30]/90 px-3 py-1.5 font-mono text-xs font-medium text-[#94A3B8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6]/60 hover:text-[#38BDF8]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton maxOffset={7}>
              <a
                href="#projects"
                data-cursor="button"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-accent-gradient px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] shadow-lg shadow-[#3B82F6]/20 transition-all duration-200 hover:brightness-110"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </MagneticButton>

            <MagneticButton maxOffset={7}>
              <a
                href="/resume/Jai_Harsan_Resume.pdf"
                download="Jai_Harsan_Resume.pdf"
                data-cursor="button"
                className="group inline-flex items-center gap-2.5 rounded-xl border border-[#26364D] bg-[#162238]/90 px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-all duration-200 hover:border-[#3B82F6]/70 hover:bg-[#162238] hover:text-[#38BDF8]"
              >
                <Download className="h-4 w-4 text-[#38BDF8] transition-transform duration-200 group-hover:translate-y-0.5" />
                <span>Download Resume</span>
              </a>
            </MagneticButton>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-wider text-[#64748B]">
              Connect
            </span>
            <span className="h-px w-8 bg-[#26364D]" />
            <SocialLinks />
          </div>
        </motion.div>

        {/* RIGHT COLUMN — Abstract Engineering System Visual */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <TiltCard maxTilt={5} className="p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-[#26364D] pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#64748B]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]/80" />
              </div>
              <span className="font-mono text-xs text-[#64748B]">engineer.profile.js</span>
            </div>

            <div className="mt-5 space-y-3 font-mono text-xs leading-relaxed sm:text-[13px]">
              <div className="text-[#64748B]">// Core engineering focus</div>
              <div>
                <span className="text-[#3B82F6]">const</span>{' '}
                <span className="text-[#F8FAFC]">engineer</span>{' '}
                <span className="text-[#94A3B8]">=</span>{' '}
                <span className="text-[#38BDF8]">{'{'}</span>
              </div>
              <div className="pl-4">
                <span className="text-[#94A3B8]">name:</span>{' '}
                <span className="text-emerald-300">&quot;Jai Harsan S&quot;</span>,
              </div>
              <div className="pl-4">
                <span className="text-[#94A3B8]">degree:</span>{' '}
                <span className="text-emerald-300">&quot;B.Tech CSBS &apos;29&quot;</span>,
              </div>
              <div className="pl-4">
                <span className="text-[#94A3B8]">focus:</span>{' '}
                <span className="text-[#F8FAFC]">[</span>
                <span className="text-sky-300">&quot;Full-Stack&quot;</span>,{' '}
                <span className="text-sky-300">&quot;Backend&quot;</span>,{' '}
                <span className="text-sky-300">&quot;DSA&quot;</span>
                <span className="text-[#F8FAFC]">]</span>,
              </div>
              <div className="pl-4">
                <span className="text-[#94A3B8]">openSource:</span>{' '}
                <span className="text-[#38BDF8]">[&quot;GSSoC&apos;26&quot;, &quot;SSOC S5&quot;]</span>,
              </div>
              <div className="pl-4">
                <span className="text-[#94A3B8]">mindset:</span>{' '}
                <span className="text-emerald-300">&quot;Continuous Learner&quot;</span>
              </div>
              <div className="text-[#38BDF8]">{'}'}</div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[#26364D] pt-5">
              <div className="rounded-xl border border-[#26364D] bg-[#0B1120]/70 p-3 text-center">
                <Terminal className="mx-auto h-4 w-4 text-[#38BDF8]" />
                <p className="mt-1.5 font-mono text-[11px] text-[#94A3B8]">Backend</p>
              </div>
              <div className="rounded-xl border border-[#26364D] bg-[#0B1120]/70 p-3 text-center">
                <Code2 className="mx-auto h-4 w-4 text-[#3B82F6]" />
                <p className="mt-1.5 font-mono text-[11px] text-[#94A3B8]">DSA</p>
              </div>
              <div className="rounded-xl border border-[#26364D] bg-[#0B1120]/70 p-3 text-center">
                <Cpu className="mx-auto h-4 w-4 text-[#38BDF8]" />
                <p className="mt-1.5 font-mono text-[11px] text-[#94A3B8]">Systems</p>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  )
}
