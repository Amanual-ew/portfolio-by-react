import { useEffect } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import Background from './components/Background.jsx'
import Contact from './components/Contact.jsx'
import AmbientBackground from './components/AmbientBackground.jsx'
import { useActive } from './hooks.js'

export default function App() {
  const active = useActive(['work', 'skills', 'about', 'contact'])

  // Jump to #section (or ?section=) after React has rendered
  useEffect(() => {
    const id = window.location.hash.slice(1) || new URLSearchParams(window.location.search).get('section')
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [])

  return (
    <>
      <AmbientBackground />
      <Nav active={active} />
      <main>
        <Hero />
        <Projects />
        <Background />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} Amanual Ewunetu</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  )
}
