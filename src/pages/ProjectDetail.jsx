import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { projects } from '../data/projects.js'
import styles from './ProjectDetail.module.css'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find(p => p.id === id)
  const [lightbox, setLightbox] = useState(null)

  if (!project) return <Navigate to="/projects" replace />

  const hasImages = project.images && project.images.length > 0

  return (
    <div className={styles.page}>
      <div className="container">

        {/* Back link */}
        <Link to="/projects" className={`${styles.back} fade-in`}>← All projects</Link>

        {/* Cover */}
        <div className={`${styles.cover} fade-up`}>
          {project.image
            ? <img src={project.image} alt={project.title} className={styles.coverImg} />
            : <div className={styles.coverPlaceholder} style={{ background: project.color }} />
          }
          <span className={styles.coverTag}>{project.category}</span>
        </div>

        <div className={styles.layout}>

          {/* Main content */}
          <div className={`${styles.main} fade-up delay-1`}>
            <p className={styles.year}>{project.year}</p>
            <h1 className={styles.title}>{project.title}</h1>
            <p className={styles.subtitle}>{project.subtitle}</p>

            <div className={styles.tags}>
              {project.tags.map(t => (
                <span key={t} className={styles.tag}>{t}</span>
              ))}
            </div>

            <p className={styles.desc}>{project.description}</p>

            {/* Gallery */}
            {hasImages && (
              <div className={styles.gallery}>
                <h2 className={styles.galleryTitle}>Photos</h2>
                <div className={styles.galleryGrid}>
                  {project.images.map((img, i) => (
                    <button
                      key={i}
                      className={styles.galleryThumb}
                      onClick={() => setLightbox(i)}
                    >
                      <img src={img} alt={`${project.title} photo ${i + 1}`} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {!hasImages && (
              <div className={styles.noPhotos}>
                <p>📷 Photos coming soon</p>
                <p className={styles.noPhotosSub}>
                  Add image paths to <code>projects.js</code> to populate this gallery.
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className={`${styles.sidebar} fade-up delay-2`}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Project highlights</h3>
              <ul className={styles.highlights}>
                {project.highlights.map(h => (
                  <li key={h} className={styles.highlight}>
                    <span className={styles.check}>✓</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <Link to="/quote" className={styles.quoteCta}>
              <strong>Want something similar?</strong>
              <span>Request a quote →</span>
            </Link>
          </aside>

        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className={styles.lightbox} onClick={() => setLightbox(null)}>
          <button className={styles.lightboxClose} onClick={() => setLightbox(null)}>✕</button>
          <img
            src={project.images[lightbox]}
            alt="Full size"
            className={styles.lightboxImg}
            onClick={e => e.stopPropagation()}
          />
          {project.images.length > 1 && (
            <div className={styles.lightboxNav} onClick={e => e.stopPropagation()}>
              <button onClick={() => setLightbox(i => (i - 1 + project.images.length) % project.images.length)}>‹</button>
              <span>{lightbox + 1} / {project.images.length}</span>
              <button onClick={() => setLightbox(i => (i + 1) % project.images.length)}>›</button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
