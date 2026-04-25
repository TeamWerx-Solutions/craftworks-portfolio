import styles from './TestimonialCard.module.css'

export default function TestimonialCard({ testimonial }) {
  const initials = testimonial.name
    .split(' ')
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className={styles.card}>
      <div className={styles.stars}>
        {'★'.repeat(testimonial.rating)}
      </div>
      <p className={styles.quote}>"{testimonial.quote}"</p>
      <div className={styles.footer}>
        <div className={styles.avatar}>{initials}</div>
        <div className={styles.meta}>
          <p className={styles.name}>{testimonial.name}</p>
          <p className={styles.detail}>{testimonial.project} · {testimonial.location}</p>
        </div>
      </div>
    </div>
  )
}
