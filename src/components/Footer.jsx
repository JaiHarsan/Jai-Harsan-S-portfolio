import { ArrowUp, Mail } from 'lucide-react'
import { MagneticButton } from './MagneticButton'
import { SocialLinks } from './SocialLinks'

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-[#26364D] bg-[#0B1120] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              data-cursor="link"
              className="font-display text-xl font-bold tracking-tight text-[#F8FAFC]"
            >
              Jai Harsan S<span className="text-[#3B82F6]">.</span>
            </a>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Building software. Solving problems. Creating impact.
            </p>
            <a
              href="mailto:jaiharsan.s2008@gmail.com"
              data-cursor="link"
              className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#38BDF8] transition-colors hover:text-[#F8FAFC]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>jaiharsan.s2008@gmail.com</span>
            </a>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-cursor="link"
                className="text-sm text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <SocialLinks size="sm" />
            <MagneticButton maxOffset={6}>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                data-cursor="button"
                className="group inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#26364D] bg-[#162238] text-[#94A3B8] transition-all duration-200 hover:border-[#3B82F6] hover:text-[#38BDF8]"
              >
                <ArrowUp className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
              </button>
            </MagneticButton>
          </div>
        </div>

        <div className="mt-8 border-t border-[#26364D]/70 pt-6 text-center text-xs text-[#64748B] sm:text-left">
          © 2026 Jai Harsan S. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
