import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FileText, Menu, X } from 'lucide-react'
import { useActiveSection } from '../hooks/useActiveSection'
import { MagneticButton } from './MagneticButton'

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

const SECTION_IDS = NAV_LINKS.map((item) => item.id)

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeSection = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#26364D]/80 bg-[#0B1120]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(11,17,32,0.5)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Left: Personal Logo */}
        <a
          href="#home"
          data-cursor="link"
          className="group inline-flex items-center gap-1 font-display text-xl font-extrabold tracking-tight text-[#F8FAFC]"
        >
          <span>JH</span>
          <span className="text-[#3B82F6] transition-transform duration-200 group-hover:scale-125">
            .
          </span>
        </a>

        {/* Center: Desktop Navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  data-cursor="link"
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#F8FAFC]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-accent-gradient"
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right: Resume CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <MagneticButton className="hidden sm:inline-block" maxOffset={6}>
            <a
              href="/resume/Jai_Harsan_Resume.pdf"
              download="Jai_Harsan_Resume.pdf"
              data-cursor="button"
              className="group inline-flex items-center gap-2 rounded-xl border border-[#26364D] bg-[#162238]/90 px-4 py-2 text-sm font-medium text-[#F8FAFC] transition-all duration-200 hover:border-[#3B82F6]/70 hover:bg-[#162238] hover:text-[#38BDF8]"
            >
              <FileText className="h-4 w-4 text-[#38BDF8] transition-transform duration-200 group-hover:-translate-y-0.5" />
              <span>Resume</span>
            </a>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#26364D] bg-[#162238]/80 text-[#F8FAFC] transition-colors hover:border-[#3B82F6] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-b border-[#26364D] bg-[#0B1120]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={handleLinkClick}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#162238] text-[#38BDF8]'
                        : 'text-[#94A3B8] hover:bg-[#111C30] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}
              <a
                href="/resume/Jai_Harsan_Resume.pdf"
                download="Jai_Harsan_Resume.pdf"
                onClick={handleLinkClick}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-[#26364D] bg-[#162238] px-4 py-2.5 text-sm font-medium text-[#F8FAFC]"
              >
                <FileText className="h-4 w-4 text-[#38BDF8]" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
