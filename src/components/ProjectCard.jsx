import { Link } from 'react-router-dom'
import styles from './ProjectCard.module.css'

export default function ProjectCard({ project, index = 0 }) {
  return (
    <Link
      to={`/projects/${project.id}`}
      className={`${styles.card} fade-up delay-${Math.min(index + 1, 5)}`}
    >
      <div className={styles.thumb}>
        {project.image
          ? <img src={project.image} alt={project.title} />
          : <div className={styles.placeholder} style={{ background: project.color || '#C4922A' }} />
        }
        <span className={styles.tag}>{project.category}</span>
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.sub}>{project.subtitle}</p>
        <span className={styles.arrow}>View project →</span>
      </div>
    </Link>
  )
}
