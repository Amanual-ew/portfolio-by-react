import { useState } from 'react'
import Modal from './Modal.jsx'
import Media from './Media.jsx'
import { PROJECTS } from '../data.js'

// Built from the data, so every project always belongs to a filter
const CATEGORIES = ['All', ...new Set(PROJECTS.map((p) => p.category))]

function Project({ p, onOpen }) {
  return (
    <article className={p.featured ? 'project featured' : 'project'}>
      <button type="button" className="shot" onClick={onOpen} aria-label={`View details about ${p.name}`}>
        <Media p={p} />
      </button>
      <div className="project-body">
        <p className="kind">{p.kind}</p>
        <h3>{p.name}</h3>
        <p className="summary">{p.summary}</p>
        <p className="stack">{p.chips.slice(0, 5).join(', ')}</p>
        <div className="text-links">
          <button type="button" onClick={onOpen}>Details</button>
          {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live demo</a>}
          {p.src && <a href={p.src} target="_blank" rel="noreferrer">Source code</a>}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [open, setOpen] = useState(null)
  const [category, setCategory] = useState('All')
  const shown = category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category)

  return (
    <section id="work" className="wrap">
      <div className="sec-head">
        <h2>Selected projects</h2>
        <div className="filters" role="group" aria-label="Filter projects by category">
          {CATEGORIES.map((c) => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
      </div>

      <div className="projects">
        {shown.map((p) => <Project key={p.name} p={p} onOpen={() => setOpen(p)} />)}
      </div>

      {open && <Modal p={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
