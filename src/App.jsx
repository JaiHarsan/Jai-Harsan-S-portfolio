import { CursorSpotlight } from './components/CursorSpotlight'
import { CustomCursor } from './components/CustomCursor'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { ScrollProgress } from './components/ScrollProgress'
import { About } from './sections/About'
import { Achievements } from './sections/Achievements'
import { Certifications } from './sections/Certifications'
import { CodingProfiles } from './sections/CodingProfiles'
import { Contact } from './sections/Contact'
import { Education } from './sections/Education'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0B1120] text-[#F8FAFC]">
      <ScrollProgress />
      <CustomCursor />
      <CursorSpotlight />

      <Navbar />

      <main className="relative z-20">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Certifications />
        <CodingProfiles />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
