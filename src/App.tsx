import { MotionConfig } from 'framer-motion'
import { useI18n } from './i18n'

import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { OpenSource } from './components/OpenSource'
import { Projects } from './components/Projects'
import { Research } from './components/Research'
import { Stack } from './components/Stack'

export default function App() {
  const { t } = useI18n()
  return (
    // reducedMotion="user" drops transform animation for anyone who asked the OS
    // for less motion, while still fading content in so nothing stays invisible.
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <OpenSource />
        <Research />
        <Stack />
        <div className="mx-auto w-full max-w-[1180px] px-6 pb-8 sm:px-10 lg:px-16">
          <a
            href="/resume"
            className="inline-flex min-h-11 items-center gap-4 rounded-full border border-accent/30 bg-accent-soft px-6 py-3 text-base text-accent transition-colors hover:border-accent hover:bg-accent hover:text-bg"
          >
            {t.ui.resumeLink}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </main>
      <Contact />
    </MotionConfig>
  )
}
