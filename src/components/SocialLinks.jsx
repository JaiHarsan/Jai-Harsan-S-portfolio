import { Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { MagneticButton } from './MagneticButton'

const SOCIAL_ITEMS = [
  {
    name: 'GitHub',
    href: 'https://github.com/JaiHarsan',
    icon: GitHubIcon,
    external: true,
    ariaLabel: 'Visit GitHub profile',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/jai-harsan-s/',
    icon: LinkedInIcon,
    external: true,
    ariaLabel: 'Visit LinkedIn profile',
  },
  {
    name: 'Email',
    href: 'mailto:jaiharsan.s2008@gmail.com',
    icon: Mail,
    external: false,
    ariaLabel: 'Send email to jaiharsan.s2008@gmail.com',
  },
]

export function SocialLinks({ size = 'md', className = '' }) {
  const sizeClasses = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11'

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {SOCIAL_ITEMS.map(({ name, href, icon: Icon, external, ariaLabel }) => (
        <MagneticButton key={name} maxOffset={6}>
          <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            aria-label={ariaLabel}
            data-cursor="link"
            className={`${sizeClasses} group inline-flex items-center justify-center rounded-xl border border-[#26364D] bg-[#162238]/80 text-[#94A3B8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6]/70 hover:bg-[#162238] hover:text-[#38BDF8]`}
          >
            <Icon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
          </a>
        </MagneticButton>
      ))}
    </div>
  )
}
