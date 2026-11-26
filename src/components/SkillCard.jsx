import { Cpu, Database, Layout, Server, Sparkles, Terminal, Wrench } from 'lucide-react'
import { TiltCard } from './TiltCard'

const ICON_MAP = {
  Terminal,
  Layout,
  Server,
  Database,
  Wrench,
  Cpu,
  Sparkles,
}

export function SkillCard({ category }) {
  const Icon = ICON_MAP[category.iconName] || Terminal

  return (
    <TiltCard
      maxTilt={3.5}
      className={`p-6 ${
        category.highlight
          ? 'border-[#3B82F6]/40 bg-gradient-to-br from-[#162238] to-[#111C30]'
          : ''
      }`}
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#26364D] bg-[#111C30] text-[#38BDF8] transition-colors duration-200 group-hover:border-[#3B82F6]/50 group-hover:text-[#3B82F6]">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-base font-semibold text-[#F8FAFC]">
          {category.title}
        </h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {category.items.map((item) => (
          <span
            key={item}
            className="rounded-lg border border-[#26364D] bg-[#0B1120]/70 px-3 py-1.5 text-xs font-medium text-[#94A3B8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6]/60 hover:text-[#F8FAFC]"
          >
            {item}
          </span>
        ))}
      </div>
    </TiltCard>
  )
}
