import { motion } from 'framer-motion'
import { SectionHeading } from '../components/SectionHeading'
import { TiltCard } from '../components/TiltCard'
import { useReducedMotion } from '../hooks/useReducedMotion'

const PILLARS = [
  {
    number: '01',
    title: 'Problem Solver',
    description: 'Focused on Data Structures, Algorithms, and logical thinking.',
  },
  {
    number: '02',
    title: 'Developer',
    description: 'Interested in building practical software applications.',
  },
  {
    number: '03',
    title: 'Open-Source Contributor',
    description: 'Participating in collaborative development.',
  },
  {
    number: '04',
    title: 'Continuous Learner',
    description: 'Exploring MERN Stack and AI Engineering.',
  },
]

export function About() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="about" className="border-t border-[#26364D]/60 bg-[#111C30]/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="About Me"
          subtitle="A little about my journey."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="space-y-5 text-base leading-relaxed text-[#94A3B8] lg:col-span-5"
          >
            <p>
              I&apos;m a Computer Science and Business Systems student with a strong interest in
              software engineering, backend development, and problem-solving.
            </p>
            <p>
              My development journey is driven by curiosity and a desire to understand how software
              systems work. I enjoy solving Data Structures and Algorithms problems, building
              applications, exploring full-stack technologies, and contributing to open-source
              projects.
            </p>
            <p>
              I&apos;m continuously improving my technical foundations while exploring modern
              development practices and AI engineering.
            </p>
          </motion.div>

          {/* Four Information Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map((pillar, index) => (
              <motion.div
                key={pillar.number}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <TiltCard maxTilt={4} className="h-full p-6">
                  <span className="font-mono text-xs font-semibold tracking-widest text-[#38BDF8]">
                    {pillar.number}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#F8FAFC]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {pillar.description}
                  </p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
