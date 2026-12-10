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
        <Projects />
        <About />
        <Experience />
        <OpenSource />
        <Research />
        <Stack />
        <div className="mx-auto w-full max-w-[1180px] px-6 pb-8 sm:px-10 lg:px-16">
          <span className="inspect-target">
            <a href="/resume" className="inspect-control">
              {t.ui.resumeLink}
              <span aria-hidden="true">↗</span>
            </a>
          </span>
        </div>
      </main>
      <Contact />
    </MotionConfig>
  )
}
