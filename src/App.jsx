import { useEffect, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import ProjectDetail from './components/ProjectDetail.jsx'
import Experience from './components/Experience.jsx'
import Contact from './components/Contact.jsx'
import { CAPROCES_PROJECT } from './data/caproces.js'
import { LEGREENZ_PROJECT } from './data/legreenz.js'

const SECTIONS = [
  { id: 'about', label: 'about', kind: 'doc', count: '1 doc' },
  { id: 'skills', label: 'skills', kind: 'row', count: '5 rows' },
  { id: 'projects', label: 'projects', kind: 'doc', count: '4 items' },
  { id: 'experience', label: 'experience', kind: 'row', count: '5 rows' },
  { id: 'contact', label: 'contact', kind: 'doc', count: '1 doc' },
]

const PROJECT_DETAILS = {
  [CAPROCES_PROJECT.slug]: CAPROCES_PROJECT,
  [LEGREENZ_PROJECT.slug]: LEGREENZ_PROJECT,
}

function getSlugFromHash() {
  const match = window.location.hash.match(/^#\/projects\/([a-z0-9-]+)$/i)
  return match ? match[1].toLowerCase() : null
}

export default function App() {
  const [active, setActive] = useState('about')
  const [projectSlug, setProjectSlug] = useState(getSlugFromHash)

  const activeProject = projectSlug ? PROJECT_DETAILS[projectSlug] ?? null : null

  useEffect(() => {
    const onHashChange = () => setProjectSlug(getSlugFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (activeProject) {
      setActive('projects')
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [activeProject])

  const openProject = (slug) => {
    window.location.hash = `/projects/${slug}`
    setProjectSlug(slug)
  }

  const closeProject = (targetSection = 'projects') => {
    if (window.location.hash.startsWith('#/projects/')) {
      window.history.pushState(null, '', `#${targetSection}`)
    }
    setProjectSlug(null)
    requestAnimationFrame(() => {
      document.getElementById(targetSection)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const navigate = (id) => {
    if (activeProject) {
      closeProject(id)
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="layout">
      <Sidebar sections={SECTIONS} active={active} onNavigate={navigate} />
      <div className="main">
        {activeProject ? (
          <ProjectDetail project={activeProject} onBack={() => closeProject('projects')} />
        ) : (
          <>
            <Hero onNavigate={navigate} />
            <div className="wrap">
              <About />
              <Skills />
              <Projects onOpenDetails={openProject} />
              <Experience />
              <Contact />
            </div>
          </>
        )}
        <footer>
          <p>// portfolio.db — queried with React + Vite, hosted for free</p>
        </footer>
      </div>
    </div>
  )
}
