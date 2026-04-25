import { Link } from 'react-router-dom'
import styles from './About.module.css'

const skills = [
  { area: 'Custom furniture & cabinetry',   detail: 'Tables, desks, built-ins, kitchen & bathroom cabinets' },
  { area: 'Framing & structural work',       detail: 'Basement suites, additions, partition walls, headers' },
  { area: 'Full renovations',                detail: 'Kitchen, bathroom, basement, home office, mudrooms' },
  { area: 'Decks & outdoor structures',      detail: 'Pressure-treated framing, composite & wood decking' },
  { area: 'Trim & finishing',                detail: 'Crown moulding, baseboards, casing, wainscotting' },
  { area: 'Flooring',                        detail: 'LVP, hardwood, tile — supply & install' },
]

export default function About() {
  return (
    <div className={styles.page}>
      <div className="container">

        <div className={styles.layout}>

          <div className={`${styles.main} fade-up`}>
            <p className={styles.eye}>About me</p>
            <h1 className={styles.title}>The guy behind the work</h1>

            <div className={styles.bio}>
              <p>
                I'm a hands-on craftsman based in Ottawa with over 20 years of experience
                building and renovating everything from custom furniture to full basement suites.
                Every project I take on is owner-operated — you deal directly with me,
                and I do the work myself.
              </p>
              <p>
                By day I work in software development, which means I bring the same attention
                to detail and problem-solving mindset to every build. I'm not guessing — I plan
                the project carefully, communicate clearly, and deliver what I said I would.
              </p>
              <p>
                Whether it's a custom desk for your home office or a full kitchen renovation,
                I treat every job the same: measure twice, cut once, and don't cut corners.
              </p>
            </div>

            <div className={styles.skillsSection}>
              <h2 className={styles.skillsTitle}>What I can do for you</h2>
              <div className={styles.skillsGrid}>
                {skills.map(s => (
                  <div key={s.area} className={styles.skillCard}>
                    <p className={styles.skillArea}>{s.area}</p>
                    <p className={styles.skillDetail}>{s.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className={`${styles.sidebar} fade-up delay-2`}>
            <div className={styles.profileCard}>
              <div className={styles.avatar}>
                {/* Replace with <img src="/src/assets/you.jpg" alt="Craig McHugh" /> */}
                <span>👷</span>
              </div>
              <p className={styles.profileName}>Craig McHugh</p>
              <p className={styles.profileRole}>Owner & Your Handy Craftsman</p>
              <p className={styles.profileLocation}>📍 Ottawa, ON</p>
            </div>

            <div className={styles.factCard}>
              <h3 className={styles.factTitle}>By the numbers</h3>
              <div className={styles.facts}>
                <div className={styles.fact}>
                  <span className={styles.factNum}>20+</span>
                  <span className={styles.factLabel}>Years experience</span>
                </div>
                <div className={styles.fact}>
                  <span className={styles.factNum}>40+</span>
                  <span className={styles.factLabel}>Projects completed</span>
                </div>
                <div className={styles.fact}>
                  <span className={styles.factNum}>1</span>
                  <span className={styles.factLabel}>Person doing the work</span>
                </div>
              </div>
            </div>

            <Link to="/quote" className={styles.quoteCta}>
              <strong>Ready to get started?</strong>
              <span>Request a free quote →</span>
            </Link>
          </aside>

        </div>
      </div>
    </div>
  )
}
