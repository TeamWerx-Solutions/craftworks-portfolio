import { useState } from 'react'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/projects.js'
import styles from './Projects.module.css'

const ALL = 'All'

export default function Projects() {
  const categories = [ALL, ...new Set(projects.map(p => p.category))]
  const [active, setActive] = useState(ALL)

  const filtered = active === ALL ? projects : projects.filter(p => p.category === active)

  return (
    <div className={styles.page}>
      <div className="container">

        <header className={`${styles.header} fade-up`}>
          <p className={styles.eye}>Portfolio</p>
          <h1 className={styles.title}>All projects</h1>
          <p className={styles.sub}>
            A selection of custom builds, renovations, and carpentry work.
            Every project is owner-operated — no subcontracting.
          </p>
        </header>

        <div className={`${styles.filters} fade-in delay-2`}>
          {categories.map(cat => (
            <button
              key={cat}
              className={`${styles.filter} ${active === cat ? styles.filterActive : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>

      </div>
    </div>
  )
}
