import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { ContactForm } from '../components/ContactForm'
import { SectionHeading } from '../components/SectionHeading'
import { TiltCard } from '../components/TiltCard'
import { useReducedMotion } from '../hooks/useReducedMotion'

const CONTACT_EMAIL = 'jaiharsan.s2008@gmail.com'

export function Contact() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="contact" className="border-t border-[#26364D]/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let's Connect"
          subtitle="Have an opportunity, project idea, or something interesting to discuss? Feel free to reach out."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            <TiltCard maxTilt={3.5} className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#26364D] bg-[#0B1120] text-[#38BDF8]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F8FAFC]">Email</h3>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    data-cursor="link"
                    className="mt-1 inline-block text-sm text-[#38BDF8] hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            </TiltCard>

            <a
              href="https://www.linkedin.com/in/jai-harsan-s/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              className="block"
            >
              <TiltCard maxTilt={3.5} className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#26364D] bg-[#0B1120] text-[#3B82F6]">
                    <LinkedInIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#F8FAFC]">LinkedIn</h3>
                    <p className="mt-1 text-sm text-[#94A3B8]">
                      linkedin.com/in/jai-harsan-s
                    </p>
                  </div>
                </div>
              </TiltCard>
            </a>

            <a
              href="https://github.com/JaiHarsan"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              className="block"
            >
              <TiltCard maxTilt={3.5} className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#26364D] bg-[#0B1120] text-[#38BDF8]">
                    <GitHubIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#F8FAFC]">GitHub</h3>
                    <p className="mt-1 text-sm text-[#94A3B8]">
                      github.com/JaiHarsan
                    </p>
                  </div>
                </div>
              </TiltCard>
            </a>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-[#26364D] bg-[#162238]/80 p-6 sm:p-8">
              <ContactForm />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
