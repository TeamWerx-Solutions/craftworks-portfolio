import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logoMark}>C</span>
          <div>
            <p className={styles.name}>Craftworks Ottawa</p>
            <p className={styles.tagline}>Custom carpentry & renovations</p>
          </div>
        </div>
        <nav className={styles.links}>
          <Link to="/projects">Projects</Link>
          <Link to="/testimonials">Testimonials</Link>
          <Link to="/about">About</Link>
          <Link to="/quote">Get a quote</Link>
        </nav>
        <p className={styles.copy}>© {new Date().getFullYear()} Craftworks Ottawa. Built with care.</p>
      </div>
    </footer>
  )
}
