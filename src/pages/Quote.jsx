import { useState, useRef } from 'react'
import styles from './Quote.module.css'

const SERVICES = [
  'Custom furniture / desk',
  'Kitchen cabinets',
  'Basement framing',
  'Full renovation',
  'Deck / outdoor',
  'Built-ins & storage',
  'Trim & finishing',
  'Flooring',
  'Other',
]

export default function Quote() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', service: '', description: '', timeline: '',
  })
  const [files, setFiles]   = useState([])
  const [sent, setSent]     = useState(false)
  const [errors, setErrors] = useState({})
  const fileRef = useRef()

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (!form.name.trim())        e.name        = 'Name is required'
    if (!form.email.trim())       e.email       = 'Email is required'
    if (!form.service)            e.service     = 'Please select a service'
    if (!form.description.trim()) e.description = 'Please describe your project'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleFiles = e => {
    const newFiles = Array.from(e.target.files)
    setFiles(f => [...f, ...newFiles].slice(0, 10))
  }

  const removeFile = i => setFiles(f => f.filter((_, idx) => idx !== i))

  const handleSubmit = e => {
    e.preventDefault()
    if (!validate()) return
    // In production: POST to your backend / email service here
    console.log('Quote request:', form, files)
    setSent(true)
  }

  if (sent) {
    return (
      <div className={styles.page}>
        <div className={`container ${styles.successWrap}`}>
          <div className={`${styles.success} fade-up`}>
            <div className={styles.successIcon}>✓</div>
            <h1 className={styles.successTitle}>Quote request sent!</h1>
            <p className={styles.successSub}>
              Thanks {form.name.split(' ')[0]}! I'll review your project and get back to you
              within 1–2 business days.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className="container">

        <header className={`${styles.header} fade-up`}>
          <p className={styles.eye}>Let's talk</p>
          <h1 className={styles.title}>Request a quote</h1>
          <p className={styles.sub}>
            Tell me about your project and I'll get back to you with a rough estimate.
            Photos and measurements help a lot — upload them below.
          </p>
        </header>

        <form className={`${styles.form} fade-up delay-1`} onSubmit={handleSubmit} noValidate>

          {/* Contact row */}
          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label}>Your name *</label>
              <input
                type="text"
                className={errors.name ? styles.inputErr : styles.input}
                placeholder="Jane Smith"
                value={form.name}
                onChange={e => set('name', e.target.value)}
              />
              {errors.name && <span className={styles.err}>{errors.name}</span>}
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Email *</label>
              <input
                type="email"
                className={errors.email ? styles.inputErr : styles.input}
                placeholder="jane@example.com"
                value={form.email}
                onChange={e => set('email', e.target.value)}
              />
              {errors.email && <span className={styles.err}>{errors.email}</span>}
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Phone <span className={styles.optional}>(optional)</span></label>
              <input
                type="tel"
                className={styles.input}
                placeholder="613-555-0100"
                value={form.phone}
                onChange={e => set('phone', e.target.value)}
              />
            </div>
          </div>

          {/* Service */}
          <div className={styles.field}>
            <label className={styles.label}>Type of work *</label>
            <select
              className={errors.service ? styles.inputErr : styles.input}
              value={form.service}
              onChange={e => set('service', e.target.value)}
            >
              <option value="">Select a service…</option>
              {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            {errors.service && <span className={styles.err}>{errors.service}</span>}
          </div>

          {/* Description */}
          <div className={styles.field}>
            <label className={styles.label}>Project description *</label>
            <textarea
              className={errors.description ? `${styles.textarea} ${styles.inputErr}` : styles.textarea}
              placeholder="Describe what you're looking for — dimensions, materials, style preferences, anything that helps me understand the scope…"
              rows={5}
              value={form.description}
              onChange={e => set('description', e.target.value)}
            />
            {errors.description && <span className={styles.err}>{errors.description}</span>}
          </div>

          {/* Timeline */}
          <div className={styles.field}>
            <label className={styles.label}>Ideal timeline <span className={styles.optional}>(optional)</span></label>
            <input
              type="text"
              className={styles.input}
              placeholder="e.g. Before the holidays, flexible, ASAP…"
              value={form.timeline}
              onChange={e => set('timeline', e.target.value)}
            />
          </div>

          {/* File upload */}
          <div className={styles.field}>
            <label className={styles.label}>Photos or files <span className={styles.optional}>(optional, up to 10)</span></label>
            <div
              className={styles.dropzone}
              onClick={() => fileRef.current.click()}
              onDragOver={e => e.preventDefault()}
              onDrop={e => { e.preventDefault(); setFiles(f => [...f, ...Array.from(e.dataTransfer.files)].slice(0, 10)) }}
            >
              <input
                ref={fileRef}
                type="file"
                multiple
                accept="image/*,.pdf,.heic"
                style={{ display: 'none' }}
                onChange={handleFiles}
              />
              <span className={styles.dropIcon}>📎</span>
              <span className={styles.dropText}>Click to attach or drag & drop</span>
              <span className={styles.dropSub}>Images, PDFs — up to 10 files</span>
            </div>

            {files.length > 0 && (
              <ul className={styles.fileList}>
                {files.map((f, i) => (
                  <li key={i} className={styles.fileItem}>
                    <span className={styles.fileName}>{f.name}</span>
                    <span className={styles.fileSize}>{(f.size / 1024).toFixed(0)} KB</span>
                    <button type="button" className={styles.fileRemove} onClick={() => removeFile(i)}>✕</button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button type="submit" className={styles.submit}>
            Send quote request →
          </button>

        </form>
      </div>
    </div>
  )
}
