import { useEffect } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './sections/hero/Hero'
import TechStrip from './sections/hero/TechStrip'
import About from './sections/About'
import Skills from './sections/Skills'
import Education from './sections/Education'
import Experience from './sections/Experience'
import Projects from './sections/projects/Projects'
import Achievements from './sections/Achievements'
import Contact from './sections/Contact'

function App() {
  useEffect(() => {
    // A bookmarked section may not exist until React has mounted the page.
    const hash = window.location.hash
    if (!hash) return
    let cancelled = false
    document.fonts.ready.then(() => {
      if (cancelled || window.location.hash !== hash) return
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    })
    return () => { cancelled = true }
  }, [])
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <TechStrip />
        <About />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
