'use client'

import { useState, useRef, FormEvent } from 'react'
import styles from './ContactSection.module.css'

const CONTACT_METHODS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
    ),
    label: 'WhatsApp',
    value: '+62 851-4809-9513',
    href: 'https://wa.me/6285148099513',
    color: '#25D366',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    label: 'Email',
    value: 'halo@nexorastudio.id',
    href: 'mailto:halo@nexorastudio.id',
    color: 'var(--color-primary-light)',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
    label: 'Instagram',
    value: '@nexorastudio',
    href: 'https://instagram.com/nexorastudio',
    color: '#E1306C',
  },
]

const BUDGET_OPTIONS = [
  'Di bawah Rp 5 juta',
  'Rp 5–10 juta',
  'Rp 10–20 juta',
  'Di atas Rp 20 juta',
  'Belum tahu / Diskusi dulu',
]

type FormState = {
  name: string
  email: string
  phone: string
  service: string
  budget: string
  message: string
}

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    message: '',
  })
  const [status, setStatus] = useState<Status>('idle')
  const formRef = useRef<HTMLFormElement>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    // Simulate async submit (replace with real API call)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setStatus('success')
    setForm({ name: '', email: '', phone: '', service: '', budget: '', message: '' })
  }

  return (
    <section className="section" id="kontak" aria-labelledby="contact-heading">
      <div className="container">
        <div className={styles.header}>
          <div className="section-label">Kontak</div>
          <h2 className={`display-lg ${styles.title}`} id="contact-heading">
            Mari mulai{' '}
            <span className="text-gradient">percakapan</span>
          </h2>
          <p className={`text-lg text-muted ${styles.desc}`}>
            Ceritakan kebutuhan Anda. Konsultasi pertama selalu gratis, dan kami akan membalas dalam 24 jam.
          </p>
        </div>

        <div className={styles.layout}>
          {/* Left — Info */}
          <aside className={styles.info} aria-label="Informasi kontak">
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>Hubungi Langsung</h3>
              <p className="text-sm text-muted">
                Lebih suka ngobrol? Kami siap menjawab pertanyaan Anda kapan saja.
              </p>
              <div className={styles.methods}>
                {CONTACT_METHODS.map((m) => (
                  <a
                    key={m.label}
                    href={m.href}
                    className={styles.method}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${m.label}: ${m.value}`}
                  >
                    <div className={styles.methodIcon} style={{ color: m.color, background: `${m.color}18`, borderColor: `${m.color}30` }}>
                      {m.icon}
                    </div>
                    <div>
                      <div className={styles.methodLabel}>{m.label}</div>
                      <div className={styles.methodValue}>{m.value}</div>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.methodArrow} aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <div className={styles.guaranteeCard}>
              <div className={styles.guaranteeIcon} aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </div>
              <div>
                <div className={styles.guaranteeTitle}>Garansi Kepuasan</div>
                <p className="text-xs text-muted" style={{ lineHeight: 1.6 }}>
                  Kami menjamin revisi hingga Anda benar-benar puas. Tidak ada biaya tambahan tersembunyi.
                </p>
              </div>
            </div>
          </aside>

          {/* Right — Form */}
          <div className={styles.formWrap}>
            {status === 'success' ? (
              <div className={styles.successState} role="alert">
                <div className={styles.successIcon} aria-hidden="true">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <h3 className={styles.successTitle}>Pesan Terkirim!</h3>
                <p className="text-muted">
                  Terima kasih! Kami akan menghubungi Anda dalam 24 jam. Cek WhatsApp atau email Anda.
                </p>
                <button className="btn btn-secondary" onClick={() => setStatus('idle')}>
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                className={styles.form}
                onSubmit={handleSubmit}
                noValidate
                aria-label="Form konsultasi proyek"
              >
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-name" className={styles.label}>Nama Lengkap *</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className={styles.input}
                      placeholder="John Doe"
                      value={form.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-email" className={styles.label}>Email *</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className={styles.input}
                      placeholder="john@company.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-phone" className={styles.label}>WhatsApp / Telepon</label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      className={styles.input}
                      placeholder="+62 812-xxxx-xxxx"
                      value={form.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-service" className={styles.label}>Jenis Layanan *</label>
                    <select
                      id="contact-service"
                      name="service"
                      className={styles.input}
                      value={form.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Pilih layanan...</option>
                      <option value="company-profile">Company Profile</option>
                      <option value="landing-page">Landing Page</option>
                      <option value="ecommerce">E-Commerce</option>
                      <option value="web-app">Web App Custom</option>
                      <option value="redesign">Redesign & Revamp</option>
                      <option value="maintenance">Maintenance & Support</option>
                    </select>
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Estimasi Budget</label>
                  <div className={styles.budgetGrid} role="group" aria-label="Pilihan budget">
                    {BUDGET_OPTIONS.map((opt) => (
                      <label key={opt} className={`${styles.budgetOption} ${form.budget === opt ? styles.budgetSelected : ''}`}>
                        <input
                          type="radio"
                          name="budget"
                          value={opt}
                          checked={form.budget === opt}
                          onChange={handleChange}
                          className={styles.srOnly}
                        />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="contact-message" className={styles.label}>Ceritakan Proyek Anda *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className={`${styles.input} ${styles.textarea}`}
                    placeholder="Deskripsikan kebutuhan, tujuan, referensi desain, atau pertanyaan Anda..."
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                  />
                </div>

                <button
                  type="submit"
                  className={`btn btn-primary btn-lg ${styles.submitBtn}`}
                  disabled={status === 'loading'}
                  id="contact-submit-btn"
                >
                  {status === 'loading' ? (
                    <>
                      <svg className={styles.spinner} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                      </svg>
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 2L11 13M22 2L15 22 11 13 2 9l20-7z" />
                      </svg>
                      Kirim Pesan
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
