import { Link } from 'react-router-dom'
import TestimonialCard from '../components/TestimonialCard.jsx'
import { testimonials } from '../data/testimonials.js'
import styles from './Testimonials.module.css'

export default function Testimonials() {
  return (
    <div className={styles.page}>
      <div className="container">

        <header className={`${styles.header} fade-up`}>
          <p className={styles.eye}>Social proof</p>
          <h1 className={styles.title}>What clients say</h1>
          <p className={styles.sub}>
            Every testimonial here is from a real client and a real project.
            The goal is simple — do work so good they tell their neighbours.
          </p>
        </header>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div key={t.id} className={`fade-up delay-${Math.min(i + 1, 5)}`}>
              <TestimonialCard testimonial={t} />
            </div>
          ))}
        </div>

        {/* Google reviews nudge */}
        <div className={`${styles.googleBand} fade-up`}>
          <div className={styles.googleInner}>
            <div>
              <p className={styles.googleTitle}>See all reviews on Google</p>
              <p className={styles.googleSub}>
                Verified public reviews from homeowners across Ottawa
              </p>
            </div>
            <a
              href="https://business.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.googleBtn}
            >
              View on Google ↗
            </a>
          </div>
        </div>

        {/* CTA */}
        <div className={`${styles.cta} fade-up`}>
          <p className={styles.ctaText}>Ready to be the next happy client?</p>
          <Link to="/quote" className={styles.ctaBtn}>Request a quote →</Link>
        </div>

      </div>
    </div>
  )
}
