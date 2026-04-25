import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import styles from './Nav.module.css'

export default function Nav() {
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/',              label: 'Home'         },
    { to: '/projects',      label: 'Projects'     },
    { to: '/testimonials',  label: 'Testimonials' },
    { to: '/about',         label: 'About'        },
  ]

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoMark}>C</span>
          <span className={styles.logoText}>Craftworks Ottawa</span>
        </Link>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ''}`}>
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
          <Link to="/quote" className={styles.cta} onClick={() => setOpen(false)}>
            Get a quote
          </Link>
        </nav>

        <button
          className={styles.burger}
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span className={open ? styles.barTop    + ' ' + styles.barTopOpen    : styles.barTop} />
          <span className={open ? styles.barMid    + ' ' + styles.barMidOpen    : styles.barMid} />
          <span className={open ? styles.barBottom + ' ' + styles.barBottomOpen : styles.barBottom} />
        </button>
      </div>
    </header>
  )
}
