import { motion } from 'framer-motion'
import { BadgeCheck } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { TiltCard } from '../components/TiltCard'
import { CERTIFICATIONS } from '../data/achievements'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Certifications() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="certifications" className="border-t border-[#26364D]/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          subtitle="Verified coursework and technical certifications across programming and web development."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <TiltCard maxTilt={3.5} className="flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#26364D] bg-[#0B1120]/80 text-[#38BDF8]">
                    <BadgeCheck className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-[#26364D] bg-[#0B1120]/80 px-3 py-1 font-mono text-[11px] font-medium text-[#94A3B8]">
                    {cert.issuer}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold leading-snug text-[#F8FAFC] sm:text-lg">
                  {cert.title}
                </h3>

                <p className="mt-auto pt-4 font-mono text-xs text-[#38BDF8]">
                  Issued by {cert.issuer}
                </p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
