import { Link } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard.jsx'
import TestimonialCard from '../components/TestimonialCard.jsx'
import { projects, services } from '../data/projects.js'
import { testimonials } from '../data/testimonials.js'
import styles from './Home.module.css'

export default function Home() {
  const featured = projects.slice(0, 4)

  return (
    <div className={styles.page}>

      {/* ── Hero ──────────────────────────────── */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <p className={`${styles.eyebrow} fade-in`}>Custom Carpentry & Renovations — Ottawa, ON</p>
            <h1 className={`${styles.headline} fade-up delay-1`}>
              Built <em>Right</em>.<br />Built to Last.
            </h1>
            <p className={`${styles.sub} fade-up delay-2`}>
              From custom desks and kitchen cabinets to basement suites and full renovations —
              every project gets my full attention and a craftsman's standard.
            </p>
            <div className={`${styles.heroCtas} fade-up delay-3`}>
              <Link to="/projects" className={styles.btnPrimary}>See my work</Link>
              <Link to="/quote"    className={styles.btnSecondary}>Get a quote</Link>
            </div>
          </div>
          <div className={`${styles.heroStats} fade-in delay-2`}>
            <div className={styles.stat}>
              <span className={styles.statNum}>20+</span>
              <span className={styles.statLabel}>Years experience</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>40+</span>
              <span className={styles.statLabel}>Projects completed</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>100%</span>
              <span className={styles.statLabel}>Owner-operated</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured projects ─────────────────── */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.sectionEye}>Portfolio</p>
              <h2 className={styles.sectionTitle}>Recent work</h2>
            </div>
            <Link to="/projects" className={styles.seeAll}>All projects →</Link>
          </div>
          <div className={styles.grid}>
            {featured.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ──────────────────────────── */}
      <section className={`${styles.section} ${styles.servicesSec}`}>
        <div className="container">
          <p className={styles.sectionEye}>What I do</p>
          <h2 className={styles.sectionTitle}>Services</h2>
          <div className={styles.servicesGrid}>
            {services.map(s => (
              <div key={s.label} className={styles.serviceChip}>
                <span className={styles.serviceIcon}>{s.icon}</span>
                <span className={styles.serviceLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────── */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.sectionEye}>Kind words</p>
              <h2 className={styles.sectionTitle}>What clients say</h2>
            </div>
            <Link to="/testimonials" className={styles.seeAll}>All testimonials →</Link>
          </div>
          <div className={styles.grid}>
            {testimonials.slice(0, 3).map(t => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
          <div className={styles.googleCta}>
            <p>Verified reviews on</p>
            <a
              href="https://business.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.googleLink}
            >
              Google Business ↗
            </a>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────── */}
      <section className={styles.ctaBand}>
        <div className={`container ${styles.ctaInner}`}>
          <div>
            <h2 className={styles.ctaTitle}>Got a project in mind?</h2>
            <p className={styles.ctaSub}>Describe what you're after and I'll get back to you quickly.</p>
          </div>
          <Link to="/quote" className={styles.ctaBtn}>Request a quote →</Link>
        </div>
      </section>

    </div>
  )
}
