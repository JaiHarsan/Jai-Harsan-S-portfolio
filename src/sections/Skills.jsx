import { motion } from 'framer-motion'
import { SectionHeading } from '../components/SectionHeading'
import { SkillCard } from '../components/SkillCard'
import { SKILL_CATEGORIES } from '../data/skills'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Skills() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="skills" className="border-t border-[#26364D]/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="Technical Skills"
          subtitle="Technologies and tools I work with."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={category.highlight ? 'sm:col-span-2 lg:col-span-1' : ''}
            >
              <SkillCard category={category} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
